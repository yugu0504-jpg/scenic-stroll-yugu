import { LngLatBounds, Map as MLMap, Marker, setWorkerUrl, type GeoJSONSource } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { PINS, pinById } from '../data';
import { CENTRAL, distanceM, formatDistance } from '../lib/geo';
import { useLocation } from '../lib/location';
import { MAP_STYLE } from '../lib/mapStyle';
import { useNav } from '../lib/nav';
import { CENTRAL_STATION, searchPlaces, walkingRoute, type Place, type Route } from '../lib/routing';
import { stepsToday, useStore } from '../lib/store';

// MapLibre 6 loads its worker from a separate file; point it at the copy Vite bundles.
setWorkerUrl(workerUrl);

const CATEGORIES = ['All', ...Array.from(new Set(PINS.map((p) => p.category)))];
const EMPTY = { type: 'FeatureCollection' as const, features: [] };

type Panel =
  | { kind: 'none' }
  | { kind: 'place'; place: Place }
  | { kind: 'route'; from: Place; to: Place; route: Route | null; error: string | null; showSteps: boolean };

const placeOfPin = (id: number): Place => {
  const p = pinById(id)!;
  return { name: p.title, sub: `Knowledge pin · ${p.category}`, lat: p.lat, lng: p.lng, pinId: p.id };
};

export function MapScreen() {
  const { state } = useStore();
  const loc = useLocation();
  const nav = useNav();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const markers = useRef<Map<number, { marker: Marker; el: HTMLButtonElement }>>(new Map());
  const me = useRef<Marker | null>(null);
  const dest = useRef<Marker | null>(null);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>({ kind: 'none' });
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [searchFor, setSearchFor] = useState<'to' | 'from'>('to');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<Place[] | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Create the map once.
  useEffect(() => {
    if (!box.current) return;
    const m = new MLMap({
      container: box.current,
      style: MAP_STYLE,
      center: [CENTRAL.lng, CENTRAL.lat],
      zoom: 15.3,
      minZoom: 11,
      maxZoom: 19,
      attributionControl: { compact: true },
    });
    map.current = m;
    m.on('load', () => {
      m.addSource('route', { type: 'geojson', data: EMPTY });
      m.addLayer({ id: 'route-casing', type: 'line', source: 'route', paint: { 'line-color': '#ffffff', 'line-width': 9 }, layout: { 'line-cap': 'round', 'line-join': 'round' } });
      m.addLayer({ id: 'route-line', type: 'line', source: 'route', paint: { 'line-color': '#1D4ED8', 'line-width': 5 }, layout: { 'line-cap': 'round', 'line-join': 'round' } });
      m.addSource('trail', { type: 'geojson', data: EMPTY });
      m.addLayer({ id: 'trail-line', type: 'line', source: 'trail', paint: { 'line-color': '#7C3AED', 'line-width': 4, 'line-dasharray': [2, 1.5], 'line-opacity': 0.85 } });
      setReady(true);
    });
    for (const pin of PINS) {
      const el = document.createElement('button');
      el.className = 'pin-marker';
      el.type = 'button';
      el.setAttribute('aria-label', pin.title);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSearchOpen(false);
        setPanel({ kind: 'place', place: placeOfPin(pin.id) });
      });
      const marker = new Marker({ element: el }).setLngLat([pin.lng, pin.lat]).addTo(m);
      markers.current.set(pin.id, { marker, el });
    }
    m.on('click', () => {
      setSearchOpen(false);
      setPanel((p) => (p.kind === 'place' ? { kind: 'none' } : p));
    });
    return () => {
      m.remove();
      map.current = null;
      markers.current.clear();
      me.current = null;
      dest.current = null;
    };
  }, []);

  const trailIndex = useMemo(() => {
    const idx = new Map<number, number>();
    nav.activeTrail?.pinIds.forEach((id, i) => idx.set(id, i + 1));
    return idx;
  }, [nav.activeTrail]);

  const routePinsKey = panel.kind === 'route' && panel.route ? panel.route.pinsAlong.join(',') : '';
  const selectedPin = panel.kind === 'place' ? panel.place.pinId ?? null : null;

  // Marker look follows progress, selection, category filter, the active trail and the route.
  useEffect(() => {
    const routePins = routePinsKey ? new Set(routePinsKey.split(',').map(Number)) : null;
    for (const [id, { el }] of markers.current) {
      const pin = pinById(id)!;
      const finished = !!state.finished[id];
      const collected = !!state.collected[id];
      const order = trailIndex.get(id);
      el.className = ['pin-marker', finished ? 'finished' : collected ? 'collected' : '', selectedPin === id ? 'selected' : '', order ? 'trail' : ''].join(' ');
      el.textContent = order ? String(order) : finished ? '✓' : '';
      const dim = (category !== 'All' && pin.category !== category) || (!!nav.activeTrail && !order) || (!!routePins && !routePins.has(id));
      el.style.opacity = dim ? '0.35' : '1';
    }
  }, [state.finished, state.collected, selectedPin, trailIndex, nav.activeTrail, category, routePinsKey]);

  const fit = (coords: [number, number][]) => {
    if (!map.current || coords.length === 0) return;
    const b = new LngLatBounds(coords[0], coords[0]);
    coords.forEach((c) => b.extend(c));
    map.current.fitBounds(b, { padding: { top: 150, bottom: 300, left: 40, right: 40 }, maxZoom: 17 });
  };

  // Trail line.
  useEffect(() => {
    if (!ready || !map.current) return;
    const coords = (nav.activeTrail?.pinIds ?? []).map((id) => pinById(id)).filter(Boolean).map((p) => [p!.lng, p!.lat] as [number, number]);
    (map.current.getSource('trail') as GeoJSONSource | undefined)?.setData(
      coords.length > 1 ? { type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords } }] } : EMPTY,
    );
    if (coords.length > 1) fit(coords);
  }, [ready, nav.activeTrail]);

  // Route line.
  const routeCoords = panel.kind === 'route' ? panel.route?.coords ?? null : null;
  useEffect(() => {
    if (!ready || !map.current) return;
    (map.current.getSource('route') as GeoJSONSource | undefined)?.setData(
      routeCoords ? { type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: routeCoords } }] } : EMPTY,
    );
    if (routeCoords) fit(routeCoords);
  }, [ready, routeCoords]);

  // Destination marker for searched places that are not pins.
  const target = panel.kind === 'place' ? panel.place : panel.kind === 'route' ? panel.to : null;
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    if (!target || target.pinId) {
      dest.current?.remove();
      dest.current = null;
      return;
    }
    if (!dest.current) {
      const el = document.createElement('div');
      el.className = 'dest-marker';
      el.innerHTML =
        '<svg width="34" height="42" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 29s-9-8.4-9-16a9 9 0 0 1 18 0c0 7.6-9 16-9 16z" fill="#C2410C" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="#fff"/></svg>';
      dest.current = new Marker({ element: el, anchor: 'bottom' }).setLngLat([target.lng, target.lat]).addTo(m);
    }
    dest.current.setLngLat([target.lng, target.lat]);
  }, [target]);

  // A pin chosen elsewhere (collection, trail list).
  useEffect(() => {
    if (nav.focusPin === null || !map.current) return;
    const p = pinById(nav.focusPin);
    if (p) {
      setPanel({ kind: 'place', place: placeOfPin(p.id) });
      map.current.flyTo({ center: [p.lng, p.lat], zoom: 17 });
    }
    nav.showPinOnMap(null);
  }, [nav, nav.focusPin]);

  // "You are here".
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    if (!loc.position) {
      me.current?.remove();
      me.current = null;
      return;
    }
    let marker = me.current;
    if (!marker) {
      marker = new Marker({ element: document.createElement('div') }).setLngLat([loc.position.lng, loc.position.lat]).addTo(m);
      me.current = marker;
    }
    marker.getElement().className = `me-marker ${loc.source === 'demo' ? 'demo' : ''}`;
    marker.setLngLat([loc.position.lng, loc.position.lat]);
    if (loc.demoWalking) m.easeTo({ center: [loc.position.lng, loc.position.lat], duration: 100 });
  }, [loc.position, loc.source, loc.demoWalking]);

  // Search when the person stops typing.
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults(null);
      return;
    }
    let live = true;
    const t = window.setTimeout(async () => {
      setSearching(true);
      const center = map.current?.getCenter();
      const r = await searchPlaces(q, center ? { lat: center.lat, lng: center.lng } : CENTRAL);
      if (live) {
        setResults(r);
        setSearching(false);
      }
    }, 450);
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, [query]);

  const myPlace = (): Place | null =>
    loc.position ? { name: loc.source === 'demo' ? 'Demo position' : 'Your location', sub: '', lat: loc.position.lat, lng: loc.position.lng } : null;

  const planRoute = async (from: Place, to: Place) => {
    setPanel({ kind: 'route', from, to, route: null, error: null, showSteps: false });
    try {
      const route = await walkingRoute(from, to);
      setPanel({ kind: 'route', from, to, route, error: null, showSteps: false });
    } catch {
      setPanel({ kind: 'route', from, to, route: null, error: 'Could not get a walking route just now. Check the connection and try again.', showSteps: false });
    }
  };

  const choose = (p: Place) => {
    setSearchOpen(false);
    setQuery('');
    setResults(null);
    if (searchFor === 'from' && panel.kind === 'route') {
      void planRoute(p, panel.to);
    } else {
      setPanel({ kind: 'place', place: p });
      map.current?.flyTo({ center: [p.lng, p.lat], zoom: 17 });
    }
    setSearchFor('to');
  };

  const locateMe = () => {
    loc.startGps();
    if (loc.position && map.current) map.current.flyTo({ center: [loc.position.lng, loc.position.lat], zoom: 17 });
  };

  const fmtTime = (s: number) => `${Math.max(1, Math.round(s / 60))} min`;
  const collectedCount = Object.keys(state.collected).length;
  const here = myPlace();

  return (
    <>
      <div ref={box} className="map" role="region" aria-label="Map of Central" />

      <div className="map-top">
        <div className="searchbar" role="search">
          <Icon name="search" size={18} />
          <label className="sr-only" htmlFor="map-search">
            {searchFor === 'from' ? 'Search for a start point' : 'Search places and pins'}
          </label>
          <input
            id="map-search"
            type="search"
            placeholder={searchFor === 'from' ? 'Choose a start point' : 'Search places, pins, museums…'}
            value={query}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            autoComplete="off"
          />
          {query || searchOpen ? (
            <button
              className="icon-btn"
              style={{ width: 36, height: 36, background: 'transparent' }}
              aria-label="Close search"
              onClick={() => {
                setQuery('');
                setResults(null);
                setSearchOpen(false);
                setSearchFor('to');
              }}
            >
              <Icon name="close" size={18} />
            </button>
          ) : null}
        </div>

        {searchOpen ? (
          <div className="results" role="listbox" aria-label="Search results">
            {searchFor === 'from' && here ? (
              <button className="result" role="option" aria-selected={false} onClick={() => choose(here)}>
                <Icon name="locate" size={18} />
                <b className="small">{here.name}</b>
              </button>
            ) : null}
            {query.trim().length < 2 ? (
              <span className="tiny muted" style={{ padding: '10px 12px' }}>Type a place, street, museum or pin name.</span>
            ) : searching && !results ? (
              <span className="tiny muted" style={{ padding: '10px 12px' }}>Searching…</span>
            ) : results && results.length === 0 ? (
              <span className="tiny muted" style={{ padding: '10px 12px' }}>No places found in Hong Kong for “{query}”.</span>
            ) : (
              results?.map((r, i) => (
                <button key={`${r.name}-${i}`} className="result" role="option" aria-selected={false} onClick={() => choose(r)}>
                  <span
                    className="dot"
                    style={{ width: 32, height: 32, borderRadius: 10, background: r.pinId ? 'var(--green-soft)' : 'var(--soft)', color: r.pinId ? 'var(--green)' : 'var(--muted)' }}
                  >
                    <Icon name={r.pinId ? 'bookmark' : 'pin'} size={16} />
                  </span>
                  <span className="col" style={{ gap: 1, minWidth: 0 }}>
                    <b className="small">{r.name}</b>
                    {r.sub ? <span className="tiny muted">{r.sub}</span> : null}
                  </span>
                </button>
              ))
            )}
            <span className="tiny muted" style={{ padding: '6px 12px 8px' }}>Places from OpenStreetMap (Photon).</span>
          </div>
        ) : (
          <>
            <div className="chips" role="group" aria-label="Show pins">
              {CATEGORIES.map((c) => (
                <button key={c} className="pill" aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {c === 'All' ? `All pins · ${collectedCount}/${PINS.length}` : c}
                </button>
              ))}
            </div>
            {nav.activeTrail ? (
              <div className="row">
                <span className="pill" style={{ background: '#f1ecff', color: '#5b21b6' }}>
                  <Icon name="route" size={16} /> {nav.activeTrail.name} · {nav.activeTrail.pinIds.length} stops
                </span>
                <button className="pill" onClick={() => nav.showTrail(null)} aria-label="Hide trail">
                  <Icon name="close" size={16} />
                </button>
              </div>
            ) : null}
            {loc.error ? <div className="notice notice-amber">{loc.error}</div> : null}
            {loc.source === 'demo' ? <span className="demo-note tiny">Demo position (purple dot) — not your real location</span> : null}
          </>
        )}
      </div>

      {panel.kind === 'none' ? (
        <div className="map-fabs">
          {loc.demoWalking ? (
            <button className="fab fab-wide" onClick={loc.stopDemoWalk}>
              <Icon name="stop" size={18} /> Stop demo
            </button>
          ) : (
            <button className="fab fab-wide" onClick={() => loc.startDemoWalk()}>
              <Icon name="walk" size={18} /> Demo walk
            </button>
          )}
          <span className="fab-steps tiny">≈ {stepsToday(state).toLocaleString()} steps</span>
          <button className="fab" onClick={locateMe} aria-label="Show my location">
            <Icon name="locate" />
          </button>
        </div>
      ) : null}

      {panel.kind === 'place' ? (
        <PlaceSheet
          place={panel.place}
          distance={loc.position ? distanceM(loc.position, panel.place) : null}
          onClose={() => setPanel({ kind: 'none' })}
          onDirections={() => void planRoute(here ?? CENTRAL_STATION, panel.place)}
        />
      ) : null}

      {panel.kind === 'route' ? (
        <div className="sheet route-sheet" role="dialog" aria-label={`Walking route to ${panel.to.name}`}>
          <div className="row spread" style={{ alignItems: 'flex-start' }}>
            {panel.route ? (
              <strong style={{ fontSize: 20, fontFamily: 'Space Grotesk' }}>
                {fmtTime(panel.route.duration)}{' '}
                <span className="muted" style={{ fontSize: 14, fontFamily: 'Inter' }}>· {formatDistance(panel.route.distance)} walk</span>
              </strong>
            ) : (
              <strong>{panel.error ? 'No route' : 'Finding a walking route…'}</strong>
            )}
            <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={() => setPanel({ kind: 'none' })} aria-label="Close route">
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="fromto">
            <div className="row small">
              <span className="ft-dot" style={{ background: 'var(--blue)' }} />
              <span style={{ flex: 1, minWidth: 0 }}>{panel.from.name}</span>
              <button
                className="linkish small"
                onClick={() => {
                  setSearchFor('from');
                  setSearchOpen(true);
                  document.getElementById('map-search')?.focus();
                }}
              >
                Change
              </button>
            </div>
            <div className="row small">
              <span className="ft-dot" style={{ background: '#C2410C' }} />
              <span style={{ flex: 1, minWidth: 0 }}>{panel.to.name}</span>
            </div>
          </div>
          {panel.error ? <div className="notice notice-amber">{panel.error}</div> : null}
          {panel.route ? (
            <>
              {panel.route.pinsAlong.length ? (
                <div className="col" style={{ gap: 6 }}>
                  <span className="small">
                    <b>
                      {panel.route.pinsAlong.length} knowledge pin{panel.route.pinsAlong.length > 1 ? 's' : ''} on the way
                    </b>{' '}
                    — collect them as you walk
                  </span>
                  <div className="chips" style={{ padding: 0 }}>
                    {panel.route.pinsAlong.map((id) => (
                      <button
                        key={id}
                        className="pill"
                        style={{ boxShadow: 'none', background: 'var(--green-soft)', color: 'var(--green)' }}
                        onClick={() => setPanel({ kind: 'place', place: placeOfPin(id) })}
                      >
                        {pinById(id)?.title}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <span className="small muted">No knowledge pins on this route.</span>
              )}
              <div className="row">
                <button
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => {
                    loc.startGps();
                    setPanel({ ...panel, showSteps: true });
                  }}
                >
                  <Icon name="walk" size={16} /> Start
                </button>
                <button
                  className="btn btn-soft btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => loc.startDemoWalk(panel.route!.coords.map(([lng, lat]) => ({ lat, lng })))}
                >
                  Demo: walk it
                </button>
              </div>
              <button className="linkish small" style={{ alignSelf: 'flex-start' }} onClick={() => setPanel({ ...panel, showSteps: !panel.showSteps })}>
                {panel.showSteps ? 'Hide steps' : `Show ${panel.route.steps.length} steps`}
              </button>
              {panel.showSteps ? (
                <ol className="steps">
                  {panel.route.steps.map((s, i) => (
                    <li key={i}>
                      <span>{s.text}</span>
                      {s.distance > 0 ? <span className="muted"> · {formatDistance(s.distance)}</span> : null}
                    </li>
                  ))}
                </ol>
              ) : null}
              <span className="tiny muted">
                Standard walking route from OpenStreetMap (OSRM). Shaded, sheltered and step-free options need comfort data for Central — not in this demo yet.
              </span>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

function PlaceSheet({ place, distance, onClose, onDirections }: { place: Place; distance: number | null; onClose: () => void; onDirections: () => void }) {
  const { state } = useStore();
  const nav = useNav();
  const loc = useLocation();
  const pin = place.pinId ? pinById(place.pinId) : undefined;
  return (
    <div className="sheet" role="dialog" aria-label={place.name}>
      <div className="row spread" style={{ alignItems: 'flex-start' }}>
        <div className="col" style={{ gap: 3, minWidth: 0 }}>
          <span className="tiny muted">
            {place.sub || 'Place'}
            {distance !== null ? ` · ${formatDistance(distance)} away` : ''}
          </span>
          <strong style={{ fontSize: 17 }}>{place.name}</strong>
        </div>
        <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={onClose} aria-label="Close">
          <Icon name="close" size={18} />
        </button>
      </div>
      {pin ? (
        state.finished[pin.id] ? (
          <span className="chip chip-green" style={{ alignSelf: 'flex-start' }}>
            <Icon name="check" size={14} /> Finished · badge earned
          </span>
        ) : state.collected[pin.id] ? (
          <span className="chip chip-blue" style={{ alignSelf: 'flex-start' }}>Collected — read it when you have stopped walking</span>
        ) : (
          <span className="small muted">Walk within {pin.radius} m to collect this pin.</span>
        )
      ) : null}
      <div className="row" style={{ flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={onDirections}>
          <Icon name="route" size={16} /> Directions
        </button>
        {pin && state.collected[pin.id] ? (
          <button className="btn btn-soft btn-sm" style={{ flex: 1 }} onClick={() => nav.push({ name: 'story', pinId: pin.id })}>
            {state.finished[pin.id] ? 'Read again' : 'Read the story'}
          </button>
        ) : pin ? (
          <button className="btn btn-soft btn-sm" style={{ flex: 1 }} onClick={() => loc.teleport({ lat: pin.lat, lng: pin.lng })}>
            Demo: I'm here
          </button>
        ) : null}
      </div>
    </div>
  );
}
