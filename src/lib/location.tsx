import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { PINS, pinById } from '../data';
import { distanceM, lerp, type LatLng } from './geo';
import { MAX_FIX_ACCURACY_M, MAX_WALK_SPEED_MS } from './rules';
import { useStore } from './store';

/** Pins visited by the demo walk, in order (straight lines between pins, not real streets). */
export const DEMO_ROUTE = [14, 2, 5, 11, 1, 20, 9, 21, 16, 7, 26, 12, 25, 6, 13, 8, 3, 10, 4, 22, 24, 27];
const DEMO_STEP_M = 6;
const DEMO_TICK_MS = 120;

export interface Toast {
  id: number;
  pinId: number;
}

/** A demo walk in progress (or just finished): the path, its length and how far along we are. */
export interface Walk {
  kind: 'route' | 'tour';
  path: LatLng[];
  total: number;
  done: number;
  finished: boolean;
  /** When the walk started (ms): pins collected before this were visited on an earlier walk. */
  startedAt: number;
}

interface LocationCtx {
  position: LatLng | null;
  /** Direction of travel in degrees from north, when known. */
  heading: number | null;
  walk: Walk | null;
  accuracy: number | null;
  source: 'gps' | 'demo' | null;
  error: string | null;
  demoWalking: boolean;
  toasts: Toast[];
  startGps: () => void;
  stopGps: () => void;
  teleport: (p: LatLng) => void;
  /** Walk the pretend position along `path` (default: the demo route through the pins). */
  startDemoWalk: (path?: LatLng[]) => void;
  stopDemoWalk: () => void;
  /** Stop the demo walk and remove its progress line. */
  clearWalk: () => void;
  dismissToast: (id: number) => void;
}

const Ctx = createContext<LocationCtx | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const { state, dispatch } = useStore();
  const [position, setPosition] = useState<LatLng | null>(null);
  const [heading, setHeading] = useState<number | null>(null);
  const [walk, setWalk] = useState<Walk | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [source, setSource] = useState<'gps' | 'demo' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [demoWalking, setDemoWalking] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const watchId = useRef<number | null>(null);
  const lastFix = useRef<{ p: LatLng; t: number } | null>(null);
  const collected = useRef(state.collected);
  collected.current = state.collected;
  const demoTimer = useRef<number | null>(null);

  const checkPins = useCallback(
    (p: LatLng) => {
      for (const pin of PINS) {
        if (collected.current[pin.id]) continue;
        if (distanceM(p, pin) <= pin.radius) {
          collected.current = { ...collected.current, [pin.id]: Date.now() };
          dispatch({ type: 'collect', pinId: pin.id });
          const id = Date.now() + pin.id;
          setToasts([{ id, pinId: pin.id }]);
          window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
        }
      }
    },
    [dispatch],
  );

  const stopDemoWalk = useCallback(() => {
    if (demoTimer.current !== null) window.clearInterval(demoTimer.current);
    demoTimer.current = null;
    setDemoWalking(false);
  }, []);

  const stopGps = useCallback(() => {
    if (watchId.current !== null) navigator.geolocation?.clearWatch(watchId.current);
    watchId.current = null;
    lastFix.current = null;
  }, []);

  const startGps = useCallback(() => {
    stopDemoWalk();
    if (!('geolocation' in navigator)) {
      setError('This browser cannot share your location. Try the demo walk instead.');
      return;
    }
    stopGps();
    setError(null);
    setWalk(null);
    setHeading(null);
    setSource('gps');
    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const p = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setPosition(p);
        setAccuracy(pos.coords.accuracy);
        if (pos.coords.accuracy > MAX_FIX_ACCURACY_M) return;
        const prev = lastFix.current;
        if (prev) {
          const d = distanceM(prev.p, p);
          if (d >= 3) setHeading(pos.coords.heading ?? bearing(prev.p, p));
          const dt = (pos.timestamp - prev.t) / 1000;
          if (d >= 3 && dt > 0 && d / dt <= MAX_WALK_SPEED_MS) dispatch({ type: 'walked', meters: d });
        }
        lastFix.current = { p, t: pos.timestamp };
        checkPins(p);
      },
      (err) => {
        setError(
          err.code === err.PERMISSION_DENIED
            ? 'Location is turned off for this page. You can still use the demo walk.'
            : 'Could not get your location yet.',
        );
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
    );
  }, [checkPins, dispatch, stopDemoWalk, stopGps]);

  const teleport = useCallback(
    (p: LatLng) => {
      stopGps();
      stopDemoWalk();
      setSource('demo');
      setAccuracy(null);
      setWalk(null);
      setHeading(null);
      setPosition(p);
      checkPins(p);
    },
    [checkPins, stopDemoWalk, stopGps],
  );

  const startDemoWalk = useCallback((custom?: LatLng[]) => {
    stopGps();
    stopDemoWalk();
    const isRoute = !!custom && custom.length > 1;
    const path = isRoute ? custom! : DEMO_ROUTE.map((id) => pinById(id)!).map((p) => ({ lat: p.lat, lng: p.lng }));
    let total = 0;
    for (let i = 1; i < path.length; i++) total += distanceM(path[i - 1], path[i]);
    let seg = 0;
    let along = 0;
    let done = 0;
    let here = path[0];
    setSource('demo');
    setAccuracy(null);
    setPosition(here);
    setHeading(path.length > 1 ? bearing(path[0], path[1]) : null);
    setWalk({ kind: isRoute ? 'route' : 'tour', path, total, done: 0, finished: false, startedAt: Date.now() });
    checkPins(here);
    setDemoWalking(true);
    demoTimer.current = window.setInterval(() => {
      if (seg >= path.length - 1) {
        stopDemoWalk();
        return;
      }
      along += DEMO_STEP_M;
      let len = distanceM(path[seg], path[seg + 1]);
      while (along >= len && seg < path.length - 2) {
        along -= len;
        seg += 1;
        len = distanceM(path[seg], path[seg + 1]);
      }
      const last = along >= len;
      if (last) {
        seg = path.length - 1;
        here = path[seg];
      } else {
        here = lerp(path[seg], path[seg + 1], len ? along / len : 1);
        if (len > 0.5) setHeading(bearing(path[seg], path[seg + 1]));
      }
      done = last ? total : Math.min(total, done + DEMO_STEP_M);
      setPosition(here);
      setWalk((w) => (w ? { ...w, done, finished: last } : w));
      dispatch({ type: 'walked', meters: DEMO_STEP_M });
      checkPins(here);
    }, DEMO_TICK_MS);
  }, [checkPins, dispatch, stopDemoWalk, stopGps]);

  const clearWalk = useCallback(() => {
    stopDemoWalk();
    setWalk(null);
  }, [stopDemoWalk]);

  useEffect(() => () => {
    stopGps();
    stopDemoWalk();
  }, [stopGps, stopDemoWalk]);

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  return (
    <Ctx.Provider
      value={{ position, heading, walk, clearWalk, accuracy, source, error, demoWalking, toasts, startGps, stopGps, teleport, startDemoWalk, stopDemoWalk, dismissToast }}
    >
      {children}
    </Ctx.Provider>
  );
}

/** Compass bearing from a to b, in degrees. */
export function bearing(a: LatLng, b: LatLng): number {
  const r = Math.PI / 180;
  const y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r);
  const x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
  return ((Math.atan2(y, x) / r) + 360) % 360;
}

/** Split a walked path at `done` metres: the part behind the walker and the part ahead. */
export function splitPath(path: LatLng[], done: number): { behind: LatLng[]; ahead: LatLng[] } {
  let acc = 0;
  for (let i = 1; i < path.length; i++) {
    const len = distanceM(path[i - 1], path[i]);
    if (acc + len >= done) {
      const here = lerp(path[i - 1], path[i], len ? (done - acc) / len : 1);
      return { behind: [...path.slice(0, i), here], ahead: [here, ...path.slice(i)] };
    }
    acc += len;
  }
  return { behind: path, ahead: [] };
}

/** How far along `path` (in metres) the point nearest to `p` lies. */
export function distanceAlong(path: LatLng[], p: LatLng): number {
  const kx = 111320 * Math.cos((p.lat * Math.PI) / 180);
  const ky = 110540;
  let acc = 0;
  let best = Infinity;
  let bestAlong = 0;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    const bx = (b.lng - a.lng) * kx;
    const by = (b.lat - a.lat) * ky;
    const px = (p.lng - a.lng) * kx;
    const py = (p.lat - a.lat) * ky;
    const len2 = bx * bx + by * by;
    const t = len2 ? Math.max(0, Math.min(1, (px * bx + py * by) / len2)) : 0;
    const d = Math.hypot(px - t * bx, py - t * by);
    const len = Math.sqrt(len2);
    if (d < best) {
      best = d;
      bestAlong = acc + t * len;
    }
    acc += len;
  }
  return bestAlong;
}

export function useLocation() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useLocation outside LocationProvider');
  return c;
}
