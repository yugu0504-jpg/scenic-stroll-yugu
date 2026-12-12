// Place search and walking routes from public OpenStreetMap services, called from the browser.
// Fair use only: a search runs when the person stops typing, never on every keystroke.
import { PINS, type Pin } from '../data';
import { distanceM, type LatLng } from './geo';

export interface Place extends LatLng {
  name: string;
  sub: string;
  pinId?: number;
}

const HK_BBOX = '113.82,22.15,114.45,22.56';

/** Pins whose title matches, then places from Photon (komoot), limited to Hong Kong. */
export async function searchPlaces(q: string, near: LatLng): Promise<Place[]> {
  const needle = q.trim().toLowerCase();
  const local: Place[] = PINS.filter((p) => p.title.toLowerCase().includes(needle))
    .slice(0, 4)
    .map((p) => ({ name: p.title, sub: `Knowledge pin · ${p.category}`, lat: p.lat, lng: p.lng, pinId: p.id }));
  let remote: Place[] = [];
  try {
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lang=en&bbox=${HK_BBOX}&lat=${near.lat}&lon=${near.lng}`;
    const res = await fetch(url);
    if (res.ok) {
      const j = (await res.json()) as {
        features: { geometry: { coordinates: [number, number] }; properties: Record<string, string | undefined> }[];
      };
      remote = j.features.map((f) => {
        const p = f.properties;
        const street = [p.housenumber, p.street].filter(Boolean).join(' ');
        return {
          name: p.name || street || 'Unnamed place',
          sub: [p.name ? street : '', p.district || p.locality || p.city].filter(Boolean).join(', '),
          lat: f.geometry.coordinates[1],
          lng: f.geometry.coordinates[0],
        };
      });
    }
  } catch {
    /* offline or busy: pins still match */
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
}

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

/** A walking route from OSRM's public foot profile (routing.openstreetmap.de), optionally through pins in order. */
export async function walkingRoute(from: LatLng, to: LatLng, via: Pin[] = []): Promise<Route> {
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
  };
}

export const CENTRAL_STATION: Place = { name: 'Central MTR station', sub: 'Example start', lat: 22.282, lng: 114.158 };
