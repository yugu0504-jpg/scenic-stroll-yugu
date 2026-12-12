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
  /** The place that would give the offer. */
  shop: string;
  offer: string;
  limits: string;
  cost: number;
}

/**
 * Museum offers. EXAMPLES ONLY: no museum has agreed to take part, and the offers are placeholders
 * until each museum sets its own offer, limits and end date.
 */
export const OFFERS: Offer[] = [
  { id: 'm1', shop: 'Hong Kong Museum of Medical Sciences', offer: '[Offer to be agreed with the museum]', limits: 'Example only · not yet agreed', cost: 100 },
  { id: 'm2', shop: 'Dr Sun Yat-sen Museum', offer: '[Offer to be agreed with the museum]', limits: 'Example only · not yet agreed', cost: 200 },
  { id: 'm3', shop: 'Flagstaff House Museum of Tea Ware', offer: '[Offer to be agreed with the museum]', limits: 'Example only · not yet agreed', cost: 300 },
];

/** A redemption code is valid for this long, once. */
export const CODE_VALID_MIN = 10;
