import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import type { Level } from '../data';
import { BADGE_POINTS, DAILY_STEP_POINT_CAP, OFFERS, STEPS_PER_POINT, STEP_LENGTH_M } from './rules';

export type AgeGroup = 'primary' | 'secondary' | 'uni' | 'public';

export const GROUPS: { id: AgeGroup; label: string; sub: string; level: Level; minor: boolean }[] = [
  { id: 'primary', label: 'Primary school', sub: 'Age 6–11', level: 'child', minor: true },
  { id: 'secondary', label: 'Secondary school', sub: 'Age 12–17', level: 'teen', minor: true },
  { id: 'uni', label: 'University', sub: 'Student or staff', level: 'adult', minor: false },
  { id: 'public', label: 'General public', sub: 'Adult reader', level: 'adult', minor: false },
];

export interface LedgerEntry {
  at: number;
  amount: number;
  label: string;
}
export interface Redemption {
  id: string;
  offerId: string;
  code: string;
  at: number;
  expiresAt: number;
}
export interface Submission {
  id: string;
  place: string;
  summary: string;
  sources: { title: string; url: string }[];
  status: 'in_review' | 'approved' | 'changes_requested';
  at: number;
}
export interface Trail {
  id: string;
  name: string;
  pinIds: number[];
  note: string;
}

export interface State {
  v: 1;
  group: AgeGroup | null;
  consentAt: number | null;
  collected: Record<number, number>;
  finished: Record<number, { at: number; level: Level }>;
  ledger: LedgerEntry[];
  steps: { day: string; meters: number; pointsAwarded: number };
  redemptions: Redemption[];
  submissions: Submission[];
  approvedDrafts: Record<number, number>;
  trails: Trail[];
}

const today = () => new Date().toISOString().slice(0, 10);

const initial: State = {
  v: 1,
  group: null,
  consentAt: null,
  collected: {},
  finished: {},
  ledger: [],
  steps: { day: today(), meters: 0, pointsAwarded: 0 },
  redemptions: [],
  submissions: [],
  approvedDrafts: {},
  trails: [],
};

type Action =
  | { type: 'join'; group: AgeGroup }
  | { type: 'setGroup'; group: AgeGroup }
  | { type: 'collect'; pinId: number }
  | { type: 'finish'; pinId: number; level: Level; title: string }
  | { type: 'walked'; meters: number }
  | { type: 'redeem'; offerId: string; code: string; minutes: number }
  | { type: 'submit'; submission: Submission }
  | { type: 'reviewSubmission'; id: string; status: Submission['status'] }
  | { type: 'approveDraft'; pinId: number }
  | { type: 'saveTrail'; trail: Trail }
  | { type: 'deleteTrail'; id: string }
  | { type: 'reset' };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'join':
      return { ...s, group: a.group, consentAt: Date.now() };
    case 'setGroup':
      return { ...s, group: a.group };
    case 'collect':
      if (s.collected[a.pinId]) return s;
      return { ...s, collected: { ...s.collected, [a.pinId]: Date.now() } };
    case 'finish':
      if (s.finished[a.pinId]) return s;
      return {
        ...s,
        finished: { ...s.finished, [a.pinId]: { at: Date.now(), level: a.level } },
        ledger: [...s.ledger, { at: Date.now(), amount: BADGE_POINTS, label: `Badge: ${a.title}` }],
      };
    case 'walked': {
      const st = s.steps.day === today() ? s.steps : { day: today(), meters: 0, pointsAwarded: 0 };
      const meters = st.meters + a.meters;
      const earned = Math.min(DAILY_STEP_POINT_CAP, Math.floor(meters / STEP_LENGTH_M / STEPS_PER_POINT));
      const delta = earned - st.pointsAwarded;
      return {
        ...s,
        steps: { day: st.day, meters, pointsAwarded: earned },
        ledger: delta > 0 ? [...s.ledger, { at: Date.now(), amount: delta, label: 'Steps (estimated)' }] : s.ledger,
      };
    }
    case 'redeem': {
      const offer = OFFERS.find((o) => o.id === a.offerId);
      if (!offer || balance(s) < offer.cost) return s;
      const at = Date.now();
      return {
        ...s,
        ledger: [...s.ledger, { at, amount: -offer.cost, label: `Offer: ${offer.shop}` }],
        redemptions: [...s.redemptions, { id: a.code, offerId: a.offerId, code: a.code, at, expiresAt: at + a.minutes * 60000 }],
      };
    }
    case 'submit':
      return { ...s, submissions: [a.submission, ...s.submissions] };
    case 'reviewSubmission':
      return { ...s, submissions: s.submissions.map((x) => (x.id === a.id ? { ...x, status: a.status } : x)) };
    case 'approveDraft':
      return { ...s, approvedDrafts: { ...s.approvedDrafts, [a.pinId]: Date.now() } };
    case 'saveTrail':
      return { ...s, trails: [a.trail, ...s.trails.filter((t) => t.id !== a.trail.id)] };
    case 'deleteTrail':
      return { ...s, trails: s.trails.filter((t) => t.id !== a.id) };
    case 'reset':
      return { ...initial, steps: { day: today(), meters: 0, pointsAwarded: 0 } };
  }
}

export const balance = (s: State) => s.ledger.reduce((sum, e) => sum + e.amount, 0);
export const stepsToday = (s: State) =>
  s.steps.day === today() ? Math.round(s.steps.meters / STEP_LENGTH_M) : 0;

const KEY = 'scenic-stroll-central-demo';

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as State;
    return parsed.v === 1 ? { ...initial, ...parsed } : initial;
  } catch {
    return initial;
  }
}

const Ctx = createContext<{ state: State; dispatch: (a: Action) => void } | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* private mode or storage full: progress lasts for this visit only */
    }
  }, [state]);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore outside StoreProvider');
  return c;
}

export function levelOf(group: AgeGroup | null): Level {
  return GROUPS.find((g) => g.id === group)?.level ?? 'adult';
}
export function isMinor(group: AgeGroup | null): boolean {
  return GROUPS.find((g) => g.id === group)?.minor ?? false;
}
