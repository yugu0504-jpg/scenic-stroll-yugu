import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { Level } from '../data';

export type Tab = 'map' | 'collection' | 'rewards' | 'more';
export type Screen =
  | { name: 'story'; pinId: number }
  | { name: 'quiz'; pinId: number; level: Level }
  | { name: 'badge'; pinId: number }
  | { name: 'contribute' }
  | { name: 'review' }
  | { name: 'trails' }
  | { name: 'how' }
  | { name: 'settings' };

interface NavCtx {
  tab: Tab;
  stack: Screen[];
  /** Pins of the trail shown on the map, in order (from a shared link or the teacher screen). */
  activeTrail: { name: string; pinIds: number[] } | null;
  focusPin: number | null;
  setTab: (t: Tab) => void;
  push: (s: Screen) => void;
  replace: (s: Screen) => void;
  pop: () => void;
  closeAll: () => void;
  showTrail: (t: { name: string; pinIds: number[] } | null) => void;
  showPinOnMap: (id: number | null) => void;
}

const Ctx = createContext<NavCtx | null>(null);

function trailFromUrl(): { name: string; pinIds: number[] } | null {
  try {
    const q = new URLSearchParams(window.location.search);
    const ids = (q.get('trail') ?? '').split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0);
    return ids.length ? { name: q.get('name') || 'Class trail', pinIds: ids } : null;
  } catch {
    return null;
  }
}

export function NavProvider({ children }: { children: ReactNode }) {
  const [tab, setTabState] = useState<Tab>('map');
  const [stack, setStack] = useState<Screen[]>([]);
  const [activeTrail, setActiveTrail] = useState(trailFromUrl);
  const [focusPin, setFocusPin] = useState<number | null>(null);

  const setTab = useCallback((t: Tab) => {
    setStack([]);
    setTabState(t);
  }, []);
  const push = useCallback((s: Screen) => setStack((st) => [...st, s]), []);
  const replace = useCallback((s: Screen) => setStack((st) => [...st.slice(0, -1), s]), []);
  const pop = useCallback(() => setStack((st) => st.slice(0, -1)), []);
  const closeAll = useCallback(() => setStack([]), []);
  const showTrail = useCallback((t: { name: string; pinIds: number[] } | null) => {
    setActiveTrail(t);
    setStack([]);
    setTabState('map');
  }, []);
  const showPinOnMap = useCallback((id: number | null) => {
    setFocusPin(id);
    if (id !== null) {
      setStack([]);
      setTabState('map');
    }
  }, []);

  return (
    <Ctx.Provider value={{ tab, stack, activeTrail, focusPin, setTab, push, replace, pop, closeAll, showTrail, showPinOnMap }}>
      {children}
    </Ctx.Provider>
  );
}

export function useNav() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useNav outside NavProvider');
  return c;
}
