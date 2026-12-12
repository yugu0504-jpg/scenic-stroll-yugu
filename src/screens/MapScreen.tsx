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
import { stepsToday, useStore } from '../lib/store';

// MapLibre 6 loads its worker from a separate file; point it at the copy Vite bundles.
setWorkerUrl(workerUrl);

export function MapScreen() {
  const { state } = useStore();
  const loc = useLocation();
  const nav = useNav();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const markers = useRef<Map<number, { marker: Marker; el: HTMLButtonElement }>>(new Map());
  const me = useRef<Marker | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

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
      m.addSource('trail', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      m.addLayer({
        id: 'trail-line',
        type: 'line',
        source: 'trail',
        paint: { 'line-color': '#1D4ED8', 'line-width': 4, 'line-dasharray': [2, 1.5], 'line-opacity': 0.85 },
      });
      setReady(true);
    });
    for (const pin of PINS) {
      const el = document.createElement('button');
      el.className = 'pin-marker';
      el.type = 'button';
      el.setAttribute('aria-label', pin.title);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelected(pin.id);
      });
      const marker = new Marker({ element: el }).setLngLat([pin.lng, pin.lat]).addTo(m);
      markers.current.set(pin.id, { marker, el });
    }
    m.on('click', () => setSelected(null));
    return () => {
      m.remove();
      map.current = null;
      markers.current.clear();
      me.current = null;
    };
  }, []);

  const trailIndex = useMemo(() => {
    const idx = new Map<number, number>();
    nav.activeTrail?.pinIds.forEach((id, i) => idx.set(id, i + 1));
    return idx;
  }, [nav.activeTrail]);

  // Marker look follows progress, selection and the active trail.
  useEffect(() => {
    for (const [id, { el }] of markers.current) {
      const finished = !!state.finished[id];
      const collected = !!state.collected[id];
      const order = trailIndex.get(id);
      el.className = [
        'pin-marker',
        finished ? 'finished' : collected ? 'collected' : '',
        selected === id ? 'selected' : '',
        order ? 'trail' : '',
      ].join(' ');
      el.textContent = order ? String(order) : finished ? '✓' : '';
      el.style.opacity = nav.activeTrail && !order ? '0.45' : '1';
    }
  }, [state.finished, state.collected, selected, trailIndex, nav.activeTrail]);

  // Trail line.
  useEffect(() => {
    if (!ready || !map.current) return;
    const src = map.current.getSource('trail') as GeoJSONSource | undefined;
    const coords = (nav.activeTrail?.pinIds ?? []).map((id) => pinById(id)).filter(Boolean).map((p) => [p!.lng, p!.lat]);
    src?.setData({
      type: 'FeatureCollection',
      features: coords.length > 1 ? [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords } }] : [],
    });
    if (coords.length > 1) {
      const b = new LngLatBounds(coords[0] as [number, number], coords[0] as [number, number]);
      coords.forEach((c) => b.extend(c as [number, number]));
      map.current.fitBounds(b, { padding: 70, maxZoom: 17 });
    }
  }, [ready, nav.activeTrail]);

  // A pin chosen elsewhere (collection, trail list).
  useEffect(() => {
    if (nav.focusPin === null || !map.current) return;
    const p = pinById(nav.focusPin);
    if (p) {
      setSelected(p.id);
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

  const pin = selected ? pinById(selected) : undefined;
  const dist = pin && loc.position ? distanceM(loc.position, pin) : null;
  const collectedCount = Object.keys(state.collected).length;

  const locateMe = () => {
    loc.startGps();
    if (loc.position && map.current) map.current.flyTo({ center: [loc.position.lng, loc.position.lat], zoom: 17 });
  };

  return (
    <>
      <div ref={box} className="map" role="region" aria-label="Map of Central" />
      <div className="map-top">
        <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
          {loc.demoWalking ? (
            <button className="pill pill-green" onClick={loc.stopDemoWalk}>
              <Icon name="stop" size={16} /> Stop demo walk
            </button>
          ) : (
            <button className="pill" onClick={loc.startDemoWalk}>
              <Icon name="walk" size={16} /> Demo walk
            </button>
          )}
          <button className="pill" onClick={locateMe}>
            <Icon name="locate" size={16} /> {loc.source === 'gps' ? 'GPS on' : 'Use my location'}
          </button>
          <span className="pill" style={{ cursor: 'default' }}>
            {collectedCount}/{PINS.length} pins · ≈ {stepsToday(state).toLocaleString()} steps
          </span>
        </div>
        {nav.activeTrail ? (
          <div className="row">
            <span className="pill" style={{ background: 'var(--blue-soft)', color: 'var(--blue)' }}>
              <Icon name="route" size={16} /> {nav.activeTrail.name} · {nav.activeTrail.pinIds.length} stops
            </span>
            <button className="pill" onClick={() => nav.showTrail(null)} aria-label="Hide trail">
              <Icon name="close" size={16} />
            </button>
          </div>
        ) : null}
        {loc.error ? <div className="notice notice-amber">{loc.error}</div> : null}
        {loc.source === 'demo' ? (
          <span className="tiny" style={{ background: 'rgba(255,255,255,.85)', borderRadius: 8, padding: '2px 8px', alignSelf: 'flex-start' }}>
            Demo position (purple dot) — not your real location
          </span>
        ) : null}
      </div>

      {!pin ? (
        <div className="map-fabs">
          <button className="fab" onClick={locateMe} aria-label="Show my location">
            <Icon name="locate" />
          </button>
        </div>
      ) : (
        <div className="sheet" role="dialog" aria-label={pin.title}>
          <div className="row spread" style={{ alignItems: 'flex-start' }}>
            <div className="col" style={{ gap: 4 }}>
              <span className="tiny muted">
                {pin.category}
                {dist !== null ? ` · ${formatDistance(dist)} away` : ''}
              </span>
              <strong style={{ fontSize: 16 }}>{pin.title}</strong>
            </div>
            <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={() => setSelected(null)} aria-label="Close">
              <Icon name="close" size={18} />
            </button>
          </div>
          {state.finished[pin.id] ? (
            <span className="chip chip-green" style={{ alignSelf: 'flex-start' }}>
              <Icon name="check" size={14} /> Finished · badge earned
            </span>
          ) : state.collected[pin.id] ? (
            <span className="chip chip-blue" style={{ alignSelf: 'flex-start' }}>Collected — read it when you have stopped walking</span>
          ) : (
            <span className="small muted">Walk within {pin.radius} m to collect this pin.</span>
          )}
          <div className="row">
            {state.collected[pin.id] ? (
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => nav.push({ name: 'story', pinId: pin.id })}>
                {state.finished[pin.id] ? 'Read again' : 'Read the story'}
              </button>
            ) : (
              <button className="btn btn-soft btn-sm" style={{ flex: 1 }} onClick={() => loc.teleport({ lat: pin.lat, lng: pin.lng })}>
                <Icon name="walk" size={16} /> Demo: I'm here
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
