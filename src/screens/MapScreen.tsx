import { LngLatBounds, Map as MLMap, Marker, setWorkerUrl, type GeoJSONSource } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { PINS, pinById } from '../data';
import { DEMO_ROUTE } from '../lib/location';
import { CENTRAL, distanceM, formatDistance, type LatLng } from '../lib/geo';
import { distanceAlong, splitPath, useLocation, type Walk } from '../lib/location';
import { MAP_STYLE } from '../lib/mapStyle';
import { useNav } from '../lib/nav';
import { CENTRAL_STATION, searchPlaces, walkingRoute, type Place, type Route, type RouteMode } from '../lib/routing';
import { stepsToday, useStore } from '../lib/store';

// MapLibre 6 loads its worker from a separate file; point it at the copy Vite bundles.
setWorkerUrl(workerUrl);

const CATEGORIES = ['All', ...Array.from(new Set(PINS.map((p) => p.category)))];
const EMPTY = { type: 'FeatureCollection' as const, features: [] };

type Panel =
  | { kind: 'none' }
  | { kind: 'place'; place: Place }
  | {
      kind: 'route';
      from: Place;
      to: Place;
      /** The route shown and walked: the fastest one or the one via nearby pins. */
      route: Route | null;
      fastest: Route | null;
      /** The route through the nearby (detour) pins, while loading, or if it failed. */
      viaPins: Route | 'loading' | 'error' | null;
      error: string | null;
      showSteps: boolean;
      mode: RouteMode;
    };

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
      m.addSource('walk', { type: 'geojson', data: EMPTY });
      m.addLayer({ id: 'walk-ahead', type: 'line', source: 'walk', filter: ['==', ['get', 'part'], 'ahead'], paint: { 'line-color': '#7C3AED', 'line-width': 4, 'line-dasharray': [1.5, 1.2], 'line-opacity': 0.8 }, layout: { 'line-cap': 'round' } });
      m.addLayer({ id: 'walk-behind', type: 'line', source: 'walk', filter: ['==', ['get', 'part'], 'behind'], paint: { 'line-color': '#9CA3AF', 'line-width': 6 }, layout: { 'line-cap': 'round', 'line-join': 'round' } });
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
      // Toggle our classes only: replacing className would drop MapLibre's own marker classes, which position the marker.
      el.classList.toggle('finished', finished);
      el.classList.toggle('collected', collected && !finished);
      el.classList.toggle('selected', selectedPin === id);
      el.classList.toggle('trail', !!order);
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

  // "You are here": a dot with a direction cone, like a phone map. Purple when it is the demo position.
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
      const el = document.createElement('div');
      el.className = 'me-marker';
      el.setAttribute('aria-label', 'My location');
      el.innerHTML = '<span class="me-cone"></span><span class="me-pulse"></span><span class="me-dot"></span>';
      marker = new Marker({ element: el, rotationAlignment: 'map', pitchAlignment: 'map' }).setLngLat([loc.position.lng, loc.position.lat]).addTo(m);
      me.current = marker;
    }
    const el = marker.getElement();
    el.classList.toggle('demo', loc.source === 'demo');
    el.classList.toggle('has-heading', loc.heading !== null);
    el.style.zIndex = '4';
    marker.setRotation(loc.heading ?? 0);
    marker.setLngLat([loc.position.lng, loc.position.lat]);
    if (loc.demoWalking) m.easeTo({ center: [loc.position.lng, loc.position.lat], duration: 100, offset: [0, -60] });
  }, [loc.position, loc.source, loc.demoWalking, loc.heading]);

  // Walked part (grey) and the part still ahead (dashed, for the pin tour; a planned route is already drawn in blue).
  useEffect(() => {
    if (!ready || !map.current) return;
    const w = loc.walk;
    const src = map.current.getSource('walk') as GeoJSONSource | undefined;
    if (!w) {
      src?.setData(EMPTY);
      return;
    }
    const { behind, ahead } = splitPath(w.path, w.done);
    const line = (part: string, pts: LatLng[]) => ({
      type: 'Feature' as const,
      properties: { part },
      geometry: { type: 'LineString' as const, coordinates: pts.map((p) => [p.lng, p.lat]) },
    });
    const features = [];
    if (behind.length > 1) features.push(line('behind', behind));
    if (w.kind === 'tour' && ahead.length > 1) features.push(line('ahead', ahead));
    src?.setData({ type: 'FeatureCollection', features });
  }, [ready, loc.walk]);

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

  const planRoute = async (from: Place, to: Place, mode: RouteMode = 'shortest') => {
    const base = { kind: 'route' as const, from, to, error: null, showSteps: false, mode };
    setPanel({ ...base, route: null, fastest: null, viaPins: null });
    let fastest: Route;
    try {
      fastest = await walkingRoute(from, to, [], mode);
    } catch {
      setPanel({ ...base, route: null, fastest: null, viaPins: null, error:
          mode === 'stepfree'
            ? 'Could not get a step-free route just now. Try the shortest route, or try again.'
            : 'Could not get a walking route just now. Check the connection and try again.',
      });
      return;
    }
    const detour = fastest.pinsDetour;
    setPanel({ ...base, route: fastest, fastest, viaPins: detour.length ? 'loading' : null });
    if (!detour.length) return;
    // Visit the nearby pins in the order they come along the fastest route.
    const path = fastest.coords.map(([lng, lat]) => ({ lat, lng }));
    const via = detour.map((id) => pinById(id)!).sort((a, b) => distanceAlong(path, a) - distanceAlong(path, b));
    let viaRoute: Route | 'error';
    try {
      viaRoute = await walkingRoute(from, to, via, mode);
    } catch {
      viaRoute = 'error';
    }
    // Only update if the person is still looking at this route.
    setPanel((p) => (p.kind === 'route' && p.fastest === fastest ? { ...p, viaPins: viaRoute } : p));
  };

  const choose = (p: Place) => {
    setSearchOpen(false);
    setQuery('');
    setResults(null);
    if (searchFor === 'from' && panel.kind === 'route') {
      void planRoute(p, panel.to, panel.mode);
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

  const w = loc.walk;
  const routeWalk = w?.kind === 'route' && panel.kind === 'route' && panel.route ? panel.route : null;
  const walkView = !!w && (w.kind === 'tour' ? panel.kind === 'none' : !!routeWalk);

  return (
    <>
      <div ref={box} className="map" role="region" aria-label="Map of Central" />

      {walkView && w ? (
        <div className="walk-top">
          <WalkBanner walk={w} route={routeWalk} position={loc.position} collected={state.collected} />
          {routeWalk ? <RoutePinsBanner walk={w} route={routeWalk} collected={state.collected} /> : null}
        </div>
      ) : null}

      <div className="map-top" style={walkView ? { display: 'none' } : undefined}>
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
            <span className="tiny muted" style={{ padding: '6px 12px 8px' }}>{results?.some((r) => r.source === 'osm') ? 'Places from OpenStreetMap (Photon) — the Lands Department search did not answer.' : 'Places from the Lands Department (Location Search API).'}</span>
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

      {walkView && w ? (
        <WalkBar
          walk={w}
          route={routeWalk}
          collected={state.collected}
          onClose={() => {
            loc.clearWalk();
            if (w.kind === 'route') setPanel({ kind: 'none' });
          }}
          onRecenter={() => loc.position && map.current?.flyTo({ center: [loc.position.lng, loc.position.lat], zoom: 17 })}
        />
      ) : null}

      {panel.kind === 'none' && !walkView ? (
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

      {panel.kind === 'route' && !walkView ? (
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
          <div className="chips" style={{ padding: 0 }} role="radiogroup" aria-label="Route type">
            {(
              [
                ['shortest', 'Shortest'],
                ['stepfree', 'Step-free'],
              ] as [RouteMode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                role="radio"
                aria-checked={panel.mode === m}
                aria-pressed={panel.mode === m}
                className="pill"
                style={{ boxShadow: 'none', border: '1px solid var(--soft)' }}
                onClick={() => panel.mode !== m && void planRoute(panel.from, panel.to, m)}
              >
                {label}
              </button>
            ))}
          </div>
          {panel.error ? <div className="notice notice-amber">{panel.error}</div> : null}
          {panel.route ? (
            <>
              {panel.viaPins && panel.fastest ? (
                <RouteChoice
                  fastest={panel.fastest}
                  viaPins={panel.viaPins}
                  chosen={panel.route === panel.fastest ? 'fastest' : 'via'}
                  onChoose={(r) => setPanel({ ...panel, route: r })}
                  fmtTime={fmtTime}
                />
              ) : null}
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
                <span className="small muted">No knowledge pins right on this route.</span>
              )}
              {panel.route.pinsDetour.length ? (
                <span className="tiny muted">
                  + {panel.route.pinsDetour.length} more within 60 m (a short detour):{' '}
                  {panel.route.pinsDetour.map((id) => pinById(id)?.title).join(' · ')}
                </span>
              ) : null}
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
                {panel.route.source === 'landsd'
                  ? `Route from the Lands Department 3D Pedestrian Network${panel.mode === 'stepfree' ? ' (barrier-free path)' : ''}. Shaded and sheltered options are not in this demo yet.`
                  : 'The Lands Department route service did not answer, so this is a standard OpenStreetMap route (OSRM).'}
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

const WALK_SPEED_MS = 1.3; // typical walking pace, about 4.7 km/h; used only for the demo pin tour

/** Pins this walk is meant to pass: the pins along a planned route, or the demo tour's pins. */
function walkPins(route: Route | null): number[] {
  return route ? route.pinsAlong : DEMO_ROUTE;
}

/** Top banner during a demo walk: the next turn (route) or the next pin to collect (tour). */
function WalkBanner({ walk, route, position, collected }: { walk: Walk; route: Route | null; position: LatLng | null; collected: Record<number, number> }) {
  let title = '';
  let sub = '';
  if (walk.finished) {
    title = route ? 'You have arrived' : 'Demo tour finished';
    sub = 'Read the pins you collected when you have stopped walking.';
  } else if (route) {
    // OSRM gives each step's length, starting at its turn; find the step we are on and show the next turn.
    let acc = 0;
    let i = 0;
    for (; i < route.steps.length; i++) {
      if (acc + route.steps[i].distance > walk.done) break;
      acc += route.steps[i].distance;
    }
    const next = route.steps[i + 1];
    const toNext = Math.max(0, acc + (route.steps[i]?.distance ?? 0) - walk.done);
    title = next ? next.text : 'Arrive at your destination';
    sub = toNext < 8 ? 'now' : `in ${formatDistance(toNext)}`;
  } else {
    const nextId = walkPins(null).find((id) => !collected[id]);
    const pin = nextId ? pinById(nextId) : undefined;
    title = pin ? `Next pin: ${pin.title}` : 'All tour pins collected';
    sub = pin && position ? `${formatDistance(distanceM(position, pin))} away · straight-line demo path` : '';
  }
  return (
    <div className="walk-banner" role="status" aria-live="polite">
      <Icon name={walk.finished ? 'check' : route ? 'route' : 'walk'} size={22} />
      <div className="col" style={{ gap: 1, minWidth: 0 }}>
        <b>{title}</b>
        {sub ? <span className="small">{sub}</span> : null}
      </div>
    </div>
  );
}

/** Bottom bar during a demo walk: progress, distance and time left, pins collected. */
function WalkBar({
  walk,
  route,
  collected,
  onClose,
  onRecenter,
}: {
  walk: Walk;
  route: Route | null;
  collected: Record<number, number>;
  onClose: () => void;
  onRecenter: () => void;
}) {
  const frac = walk.total > 0 ? Math.min(1, walk.done / walk.total) : 1;
  const left = Math.max(0, walk.total - walk.done);
  const secsLeft = route ? route.duration * (1 - frac) : left / WALK_SPEED_MS;
  const pins = walkPins(route);
  // Pins passed on this walk: collected now, or (on a route) passed again after an earlier visit.
  const got = route
    ? pins.filter((id) => (collected[id] && collected[id] >= walk.startedAt) || walk.done >= distanceAlong(walk.path, pinById(id)!) - pinById(id)!.radius).length
    : pins.filter((id) => collected[id]).length;
  return (
    <div className="sheet walk-bar" role="region" aria-label="Walk progress">
      <div className="row spread">
        <div className="col" style={{ gap: 2 }}>
          <strong style={{ fontSize: 20, fontFamily: 'Space Grotesk' }}>
            {walk.finished ? 'Arrived' : `${Math.max(1, Math.round(secsLeft / 60))} min`}{' '}
            <span className="muted" style={{ fontSize: 14, fontFamily: 'Inter' }}>
              · {walk.finished ? formatDistance(walk.total) + ' walked' : `${formatDistance(left)} left`}
            </span>
          </strong>
          <span className="tiny muted">
            {route ? 'Demo walk along the route' : 'Demo pin tour'} · {pins.length ? `${got} of ${pins.length} pins ${route ? 'passed' : 'collected'}` : 'no pins on this route'}
          </span>
        </div>
        <button className="icon-btn" style={{ width: 40, height: 40 }} onClick={onRecenter} aria-label="Centre on my location">
          <Icon name="locate" size={18} />
        </button>
      </div>
      <div
        className="walk-progress"
        role="progressbar"
        aria-label="Walk completed"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(frac * 100)}
      >
        <span style={{ width: `${frac * 100}%` }} />
      </div>
      <div className="row spread tiny muted">
        <span>
          {formatDistance(walk.done)} of {formatDistance(walk.total)} · {Math.round(frac * 100)}%
        </span>
        <span>Purple dot = demo position</span>
      </div>
      {walk.finished ? (
        <button className="btn btn-primary btn-sm" onClick={onClose}>
          Done
        </button>
      ) : (
        <button className="btn btn-soft btn-sm" onClick={onClose}>
          <Icon name="stop" size={16} /> End demo walk
        </button>
      )}
    </div>
  );
}

/** Second banner on a route walk: the next knowledge pin along the route and every pin on the way. */
function RoutePinsBanner({ walk, route, collected }: { walk: Walk; route: Route; collected: Record<number, number> }) {
  const nav = useNav();
  const pins = useMemo(
    () =>
      route.pinsAlong
        .map((id) => ({ id, pin: pinById(id)!, at: distanceAlong(walk.path, pinById(id)!) }))
        .sort((a, b) => a.at - b.at),
    [route, walk.path],
  );
  if (!pins.length) {
    return (
      <div className="pins-banner">
        <Icon name="bookmark" size={18} />
        <span className="small">No knowledge pins on this route</span>
      </div>
    );
  }
  // Each walk goes through its pins afresh, even ones collected on an earlier walk.
  const before = (id: number) => !!collected[id] && collected[id] < walk.startedAt;
  const reached = (p: (typeof pins)[number]) => walk.done >= p.at - p.pin.radius || (!!collected[p.id] && collected[p.id] >= walk.startedAt);
  const next = pins.find((p) => !reached(p));
  const ahead = next ? next.at - walk.done : 0;
  return (
    <div className="pins-banner" role="status" aria-label="Knowledge pins on this route">
      <div className="row" style={{ gap: 8 }}>
        <Icon name="bookmark" size={18} />
        <span className="small" style={{ minWidth: 0 }}>
          {next ? (
            <>
              <b>Next pin: {next.pin.title}</b>
              <span className="muted">
                {' '}
                · {ahead <= next.pin.radius ? 'here now' : `${formatDistance(ahead)} ahead`}
                {before(next.id) ? ' · you have been here before' : ''}
              </span>
            </>
          ) : (
            <b>{pins.length === 1 ? 'You passed the pin on this route' : `You passed all ${pins.length} pins on this route`}</b>
          )}
        </span>
      </div>
      <div className="pins-row">
        {pins.map((p, i) => {
          const r = reached(p);
          const b = before(p.id);
          const readable = !!collected[p.id];
          return (
            <button
              key={p.id}
              className={['pin-chip', r ? 'got' : '', r && b ? 'again' : '', next?.id === p.id ? 'next' : ''].join(' ')}
              onClick={() => (readable ? nav.push({ name: 'story', pinId: p.id }) : undefined)}
              aria-label={`${p.pin.title}${r ? (b ? ', passed again — visited before' : ', collected on this walk') : b ? ', visited before' : ', ahead'}`}
            >
              <span className="pin-num">{r ? '✓' : i + 1}</span>
              <span className="pin-name">{p.pin.title}</span>
            </button>
          );
        })}
      </div>
      {pins.some((p) => before(p.id)) ? (
        <span className="tiny muted pins-key">
          <span className="key-tick">✓</span> collected on this walk · <span className="key-tick solid">✓</span> visited before
        </span>
      ) : null}
    </div>
  );
}

/** Fastest route or the route through nearby pins, with the extra time it costs. */
function RouteChoice({
  fastest,
  viaPins,
  chosen,
  onChoose,
  fmtTime,
}: {
  fastest: Route;
  viaPins: Route | 'loading' | 'error';
  chosen: 'fastest' | 'via';
  onChoose: (r: Route) => void;
  fmtTime: (s: number) => string;
}) {
  const via = typeof viaPins === 'object' ? viaPins : null;
  const extraPins = via ? via.pinsAlong.filter((id) => !fastest.pinsAlong.includes(id)).length : fastest.pinsDetour.length;
  const extraMin = via ? Math.max(0, Math.round((via.duration - fastest.duration) / 60)) : null;
  return (
    <div className="route-choice" role="radiogroup" aria-label="Route options">
      <button role="radio" aria-checked={chosen === 'fastest'} className="route-opt" onClick={() => onChoose(fastest)}>
        <b>Direct</b>
        <span className="tiny">
          {fmtTime(fastest.duration)} · {fastest.pinsAlong.length} pin{fastest.pinsAlong.length === 1 ? '' : 's'}
        </span>
      </button>
      <button
        role="radio"
        aria-checked={chosen === 'via'}
        className="route-opt"
        disabled={!via}
        onClick={() => via && onChoose(via)}
      >
        <b>Via nearby pins</b>
        <span className="tiny">
          {viaPins === 'loading'
            ? 'Planning…'
            : viaPins === 'error'
              ? 'Not available right now'
              : `${fmtTime(via!.duration)} · ${via!.pinsAlong.length} pins · ${extraMin ? `+${extraMin} min` : 'no extra time'} for ${extraPins} more`}
        </span>
      </button>
    </div>
  );
}
