// Points and collection rules for the demo. EXAMPLE VALUES — the team still has to agree the real ones.

/** Points for finishing a pin (passing its quick check). */
export const BADGE_POINTS = 50;
/** Steps are estimated from GPS distance while the page is open (average step length). */
export const STEP_LENGTH_M = 0.75;
/** Steps earn points at a lower rate than learning: 1 point per this many steps… */
export const STEPS_PER_POINT = 200;
/** …and at most this many step points a day, so walking never outweighs finishing pins. */
export const DAILY_STEP_POINT_CAP = 50;
/** A GPS fix less accurate than this is ignored (metres). */
export const MAX_FIX_ACCURACY_M = 50;
/** Ignore jumps faster than this (m/s): GPS noise or a vehicle, not walking. */
export const MAX_WALK_SPEED_MS = 3;

export interface Offer {
  id: string;
  shop: string;
  offer: string;
  limits: string;
  cost: number;
}

/** Placeholder offers: each shop sets its own offer, limits and expiry. */
export const OFFERS: Offer[] = [
  { id: 'o1', shop: '[Café name]', offer: '[Offer set by the café]', limits: '[N] left this week · ends [date]', cost: 100 },
  { id: 'o2', shop: '[Restaurant name]', offer: '[Offer set by the restaurant]', limits: '[N] left · ends [date]', cost: 200 },
  { id: 'o3', shop: '[Bookshop name]', offer: '[Offer set by the shop]', limits: '[N] left · ends [date]', cost: 300 },
];

/** A redemption code is valid for this long, once. */
export const CODE_VALID_MIN = 10;
