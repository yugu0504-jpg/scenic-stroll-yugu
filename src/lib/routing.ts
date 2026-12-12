// Place search and walking routes, called straight from the browser.
// Primary: Lands Department services on CSDI (Location Search API, 3D Pedestrian Route Search API).
// Fallback when those fail: public OpenStreetMap services (Photon search, OSRM foot routing).
// Fair use only: a search runs when the person stops typing, never on every keystroke.
import proj4 from 'proj4';
import { PINS, type Pin } from '../data';
import { distanceM, type LatLng } from './geo';

export interface Place extends LatLng {
  name: string;
  sub: string;
  pinId?: number;
  /** Where a searched place came from. */
  source?: 'landsd' | 'osm';
}

/** fetch with a time limit, so a slow service can hand over to the fallback. */
async function fetchWithin(url: string, ms: number): Promise<Response> {
  const ctl = new AbortController();
  const t = window.setTimeout(() => ctl.abort(), ms);
  try {
    return await fetch(url, { signal: ctl.signal });
  } finally {
    window.clearTimeout(t);
  }
}

const HK_BBOX = '113.82,22.15,114.45,22.56';

// Hong Kong 1980 Grid (EPSG:2326); the Location Search API answers in this grid. The datum-shift signs below were
// checked against the Lands Department's own output (the same route requested in 2326 and 4326 agrees to < 0.01 m);
// the opposite-sign form of the same parameters is about 55 m off.
const HK1980 =
  '+proj=tmerc +lat_0=22.3121333333333 +lon_0=114.178555555556 +k=1 +x_0=836694.05 +y_0=819069.8 +ellps=intl +towgs84=-162.619,-276.959,-161.764,0.067753,-2.243649,-1.158827,-1.094246 +units=m +no_defs';
export function hk1980ToWgs84(x: number, y: number): LatLng {
  const [lng, lat] = proj4(HK1980, 'EPSG:4326', [x, y]);
  return { lat, lng };
}

/** Places from the Lands Department Location Search API (addresses, buildings, places, facilities). */
async function landsdSearch(q: string, near: LatLng): Promise<Place[]> {
  const res = await fetchWithin(`https://www.map.gov.hk/gs/api/v1.0.0/locationSearch?q=${encodeURIComponent(q)}`, 6000);
  if (!res.ok) throw new Error(`Location search answered ${res.status}`);
  const j = (await res.json()) as { nameEN?: string; addressEN?: string; districtEN?: string; nameZH?: string; x: number; y: number }[];
  const needle = q.trim().toLowerCase();
  const places = j
    .map((r) => {
      const ll = hk1980ToWgs84(r.x, r.y);
      const raw = r.nameEN || r.addressEN || r.nameZH || 'Unnamed place';
      // Some entries are in capitals ("MAN MO TEMPLE"); show them in title case.
      const name = raw === raw.toUpperCase() && /[A-Z]{3}/.test(raw) ? raw.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : raw;
      return { name, sub: [r.addressEN && r.addressEN !== name ? r.addressEN : '', r.districtEN].filter(Boolean).join(', '), source: 'landsd' as const, ...ll };
    })
    // Order: the place itself, then its MTR exits (A, B, C, D1…), then other places, then utility points
    // (defibrillators, Wi-Fi spots, post boxes…), which the service lists for almost every search.
    .map((p) => {
      const n = p.name.toLowerCase();
      const exit = p.name.match(/^(.*?)-([A-Z]\d*) Access$/);
      const utility = /defibrillator|wi-?fi|posting box|recycling|access points|locker|hotspot/i.test(p.name);
      const rank = utility ? 4 : exit ? 2 : n === needle || n.startsWith(needle) || n.endsWith(needle) ? 0 : n.includes(needle) ? 1 : 3;
      const shown = exit ? { ...p, name: `${exit[1]} · Exit ${exit[2]}` } : p;
      return { p: shown, rank, key: exit ? exit[2][0] + exit[2].slice(1).padStart(2, '0') : '', len: p.name.length, d: distanceM(near, p) };
    })
    .sort((a, b) => a.rank - b.rank || (a.rank === 2 ? a.key.localeCompare(b.key) : a.len - b.len || a.d - b.d))
    .map((x) => x.p);
  // One result per name and spot.
  const out: Place[] = [];
  for (const p of places) if (!out.some((o) => o.name === p.name && distanceM(o, p) < 80)) out.push(p);
  return out.slice(0, 20);
}

/** Fallback search: Photon (komoot), limited to Hong Kong. */
async function photonSearch(q: string, near: LatLng): Promise<Place[]> {
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lang=en&bbox=${HK_BBOX}&lat=${near.lat}&lon=${near.lng}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Photon answered ${res.status}`);
  const j = (await res.json()) as {
    features: { geometry: { coordinates: [number, number] }; properties: Record<string, string | undefined> }[];
  };
  return j.features.map((f) => {
    const p = f.properties;
    const street = [p.housenumber, p.street].filter(Boolean).join(' ');
    return {
      name: p.name || street || 'Unnamed place',
      sub: [p.name ? street : '', p.district || p.locality || p.city].filter(Boolean).join(', '),
      lat: f.geometry.coordinates[1],
      lng: f.geometry.coordinates[0],
      source: 'osm' as const,
    };
  });
}

/** Pins whose title matches, then places from the Lands Department (or Photon if that fails). */
export async function searchPlaces(q: string, near: LatLng): Promise<Place[]> {
  const needle = q.trim().toLowerCase();
  const local: Place[] = PINS.filter((p) => p.title.toLowerCase().includes(needle))
    .slice(0, 4)
    .map((p) => ({ name: p.title, sub: `Knowledge pin · ${p.category}`, lat: p.lat, lng: p.lng, pinId: p.id }));
  let remote: Place[] = [];
  try {
    remote = await landsdSearch(q, near);
  } catch {
    try {
      remote = await photonSearch(q, near);
    } catch {
      /* offline or busy: pins still match */
    }
  }
  // Drop remote places sitting on top of a pin already listed.
  remote = remote.filter((r) => !local.some((l) => distanceM(l, r) < 40));
  return [...local, ...remote];
}

export interface RouteStep {
  text: string;
  distance: number;
}
export interface Route {
  distance: number;
  duration: number;
  coords: [number, number][];
  steps: RouteStep[];
  /** Pins the route passes within their collection radius: walking it collects them. */
  pinsAlong: number[];
  /** Pins within 60 m of the route but outside their radius: a short detour. */
  pinsDetour: number[];
  /** Pins the route was asked to pass through, in order (empty for the fastest route). */
  viaPins: number[];
  /** Where the route came from: the Lands Department 3D Pedestrian Network, or OpenStreetMap as a fallback. */
  source: 'landsd' | 'osm';
}

/** Route types of the Lands Department pedestrian route service (from its retrieveTravelModes list). */
export type RouteMode = 'shortest' | 'stepfree';
const TRAVEL_MODE: Record<RouteMode, number> = { shortest: 1, stepfree: 2 };

function stepText(s: { maneuver: { type: string; modifier?: string }; name: string }): string {
  const road = s.name ? ` onto ${s.name}` : '';
  const mod = s.maneuver.modifier ?? '';
  switch (s.maneuver.type) {
    case 'depart':
      return `Start${s.name ? ` on ${s.name}` : ''}`;
    case 'arrive':
      return 'Arrive at your destination';
    case 'turn':
    case 'end of road':
    case 'fork':
      return `${mod ? `Turn ${mod}` : 'Turn'}${road}`;
    case 'continue':
    case 'new name':
      return `Continue${road || ' straight'}`;
    case 'roundabout':
    case 'rotary':
      return `At the roundabout, take the exit${road}`;
    default:
      return `${mod ? mod.charAt(0).toUpperCase() + mod.slice(1) : 'Go'}${road}`;
  }
}

/** Shortest distance (m) from a point to a polyline, using a flat projection (fine at city scale). */
function distanceToLine(p: LatLng, coords: [number, number][]): number {
  const k = Math.cos((p.lat * Math.PI) / 180) * 111320;
  const toXY = (lng: number, lat: number) => [(lng - p.lng) * k, (lat - p.lat) * 110540];
  let best = Infinity;
  for (let i = 1; i < coords.length; i++) {
    const [x1, y1] = toXY(coords[i - 1][0], coords[i - 1][1]);
    const [x2, y2] = toXY(coords[i][0], coords[i][1]);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len2 = dx * dx + dy * dy;
    const t = len2 ? Math.max(0, Math.min(1, -(x1 * dx + y1 * dy) / len2)) : 0;
    best = Math.min(best, Math.hypot(x1 + t * dx, y1 + t * dy));
  }
  return best;
}

export function pinsNear(coords: [number, number][], pins: Pin[] = PINS): number[] {
  return pins.filter((p) => distanceToLine(p, coords) <= p.radius).map((p) => p.id);
}

export function pinsOffRoute(coords: [number, number][], pins: Pin[] = PINS): number[] {
  return pins.filter((p) => { const d = distanceToLine(p, coords); return d > p.radius && d <= 60; }).map((p) => p.id);
}

/** A walking route, optionally through pins in order: Lands Department first, OpenStreetMap if that fails. */
export async function walkingRoute(from: Place | LatLng, to: Place | LatLng, via: Pin[] = [], mode: RouteMode = 'shortest'): Promise<Route> {
  try {
    return await landsdRoute(from, to, via, mode);
  } catch (e) {
    console.warn('Lands Department route failed; using OpenStreetMap', e);
    // Step-free routes need the Lands Department network; OpenStreetMap has no equivalent here.
    if (mode === 'stepfree') throw e;
    return osrmRoute(from, to, via);
  }
}

interface Leg {
  distance: number;
  duration: number;
  coords: [number, number][];
  steps: RouteStep[];
}

/** One leg (two stops) from the Lands Department 3D Pedestrian Route Search on CSDI. */
async function landsdLeg(a: LatLng, aName: string, b: LatLng, bName: string, mode: RouteMode): Promise<Leg> {
  const stop = (p: LatLng, name: string) => ({
    attributes: { Name: name },
    // No height (z): the service then snaps the stop to the nearest walkway at any level. With z = 0, a pin on a
    // raised walkway (e.g. the Mid-Levels Escalator) cannot be placed and the request fails.
    geometry: { spatialReference: { latestWkid: 4326 }, x: p.lng, y: p.lat },
  });
  const url =
    'https://mapapi.hkmapservice.gov.hk/PedRoute/NAServer/route/solve?stops=' +
    encodeURIComponent(JSON.stringify({ features: [stop(a, aName), stop(b, bName)] })) +
    `&travelMode=${TRAVEL_MODE[mode]}&directionsLanguage=en&outSR=4326&f=json&returnZ=true&directionStyleName=NA%20Campus`;
  const res = await fetchWithin(url, 12000);
  if (!res.ok) throw new Error(`Pedestrian route service answered ${res.status}`);
  const j = (await res.json()) as {
    error?: unknown;
    routes?: { features: { geometry: { paths: number[][][] } }[] };
    directions?: { summary: { totalLength: number; totalTime: number }; features: { attributes: { text: string; length: number } }[] }[];
  };
  const feat = j.routes?.features?.[0];
  const dir = j.directions?.[0];
  if (j.error || !feat || !dir) throw new Error('No pedestrian route found');
  return {
    distance: dir.summary.totalLength, // metres
    duration: dir.summary.totalTime * 60, // the service gives minutes
    coords: feat.geometry.paths.flat().map((pt) => [pt[0], pt[1]] as [number, number]),
    steps: dir.features.map((f) => ({ text: f.attributes.text, distance: f.attributes.length })),
  };
}

/** Lands Department route, includes footbridges, subways and MTR concourses. The service takes two stops per
 *  request, so a route via pins is asked for leg by leg (start → pin → … → destination) and joined. */
async function landsdRoute(from: Place | LatLng, to: Place | LatLng, via: Pin[], mode: RouteMode): Promise<Route> {
  const nameOf = (p: Place | LatLng, fallback: string) => ('name' in p && p.name ? p.name : fallback);
  const stops: { p: LatLng; name: string }[] = [
    { p: from, name: nameOf(from, 'Start') },
    ...via.map((v) => ({ p: v as LatLng, name: v.title })),
    { p: to, name: nameOf(to, 'Destination') },
  ];
  // One leg at a time (gentle on the service), each retried once: the service sometimes drops a request.
  const legs: Leg[] = [];
  for (let i = 1; i < stops.length; i++) {
    const [a, b] = [stops[i - 1], stops[i]];
    try {
      legs.push(await landsdLeg(a.p, a.name, b.p, b.name, mode));
    } catch {
      await new Promise((r) => window.setTimeout(r, 700));
      legs.push(await landsdLeg(a.p, a.name, b.p, b.name, mode));
    }
  }
  const coords = legs.flatMap((l, i) => (i === 0 ? l.coords : l.coords.slice(1)));
  const steps = legs.flatMap((l, i) =>
    l.steps
      // Later legs start where the previous one arrived: drop their "Start at…" line.
      .filter((st, si) => !(i > 0 && si === 0 && /^start at/i.test(st.text)))
      // Arriving at a pin is a stop on the way, not the end.
      .map((st) => (i < legs.length - 1 && /^(arrive|finish) at/i.test(st.text) ? { ...st, text: `Reach pin: ${via[i].title}` } : st)),
  );
  return {
    distance: legs.reduce((t, l) => t + l.distance, 0),
    duration: legs.reduce((t, l) => t + l.duration, 0),
    coords,
    steps,
    pinsAlong: pinsNear(coords),
    pinsDetour: pinsOffRoute(coords),
    viaPins: via.map((p) => p.id),
    source: 'landsd',
  };
}

/** Fallback: OSRM's public foot profile (routing.openstreetmap.de). */
async function osrmRoute(from: LatLng, to: LatLng, via: Pin[]): Promise<Route> {
  const points = [from, ...via, to].map((p) => `${p.lng},${p.lat}`).join(';');
  const url = `https://routing.openstreetmap.de/routed-foot/route/v1/driving/${points}?overview=full&geometries=geojson&steps=true`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Route service answered ${res.status}`);
  const j = (await res.json()) as {
    code: string;
    routes?: {
      distance: number;
      duration: number;
      geometry: { coordinates: [number, number][] };
      legs: { steps: { maneuver: { type: string; modifier?: string }; name: string; distance: number }[] }[];
    }[];
  };
  const r = j.routes?.[0];
  if (j.code !== 'Ok' || !r) throw new Error('No walking route found');
  const coords = r.geometry.coordinates;
  return {
    distance: r.distance,
    duration: r.duration,
    coords,
    // Each leg ends with an "arrive" step; for legs that end at a pin, name the pin instead.
    steps: r.legs.flatMap((l, li) =>
      l.steps
        .filter((s, si) => !(li > 0 && si === 0 && s.maneuver.type === 'depart'))
        .map((s) => ({
          text: s.maneuver.type === 'arrive' && li < via.length ? `Reach pin: ${via[li].title}` : stepText(s),
          distance: s.distance,
        })),
    ),
    pinsAlong: pinsNear(coords),
    pinsDetour: pinsOffRoute(coords),
    viaPins: via.map((p) => p.id),
    source: 'osm',
  };
}

export const CENTRAL_STATION: Place = { name: 'Central MTR station', sub: 'Example start', lat: 22.282, lng: 114.158 };
