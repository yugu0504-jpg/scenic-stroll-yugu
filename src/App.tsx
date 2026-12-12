import { Icon, type IconName } from './components/Icon';
import { pinById } from './data';
import { LocationProvider, useLocation } from './lib/location';
import { NavProvider, useNav, type Screen, type Tab } from './lib/nav';
import { StoreProvider, useStore } from './lib/store';
import { Collection } from './screens/Collection';
import { Contribute } from './screens/Contribute';
import { Join } from './screens/Join';
import { MapScreen } from './screens/MapScreen';
import { HowItWorks, More, Settings } from './screens/More';
import { Badge, Quiz } from './screens/Quiz';
import { Review } from './screens/Review';
import { Rewards } from './screens/Rewards';
import { Story } from './screens/Story';
import { Trails } from './screens/Trails';

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'map', label: 'Map', icon: 'map' },
  { id: 'collection', label: 'Collection', icon: 'bookmark' },
  { id: 'rewards', label: 'Rewards', icon: 'star' },
  { id: 'more', label: 'More', icon: 'more' },
];

function renderScreen(s: Screen) {
  switch (s.name) {
    case 'story':
      return <Story pinId={s.pinId} />;
    case 'quiz':
      return <Quiz pinId={s.pinId} level={s.level} />;
    case 'badge':
      return <Badge pinId={s.pinId} />;
    case 'contribute':
      return <Contribute />;
    case 'review':
      return <Review />;
    case 'trails':
      return <Trails />;
    case 'how':
      return <HowItWorks />;
    case 'settings':
      return <Settings />;
  }
}

function Toasts() {
  const loc = useLocation();
  const nav = useNav();
  if (!loc.toasts.length) return null;
  return (
    <div className="toasts" aria-live="polite">
      {loc.toasts.map((t) => (
        <div key={t.id} className="toast">
          <Icon name="bookmark" />
          <span style={{ flex: 1, minWidth: 0 }}>
            <b>Collected:</b> {pinById(t.pinId)?.title}
          </span>
          <button
            onClick={() => {
              loc.dismissToast(t.id);
              nav.push({ name: 'story', pinId: t.pinId });
            }}
          >
            Read
          </button>
          <button onClick={() => loc.dismissToast(t.id)} aria-label="Dismiss">
            <Icon name="close" size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

function Shell() {
  const { state } = useStore();
  const nav = useNav();
  const top = nav.stack[nav.stack.length - 1];
  return (
    <div className="app">
      <div className={`tab-body ${nav.tab === 'map' ? 'map-body' : ''}`}>
        {/* The map stays mounted so it keeps its position while other tabs are open. */}
        <div style={{ display: nav.tab === 'map' ? 'block' : 'none', position: 'absolute', inset: 0 }}>
          <MapScreen />
        </div>
        {nav.tab === 'collection' ? <Collection /> : null}
        {nav.tab === 'rewards' ? <Rewards /> : null}
        {nav.tab === 'more' ? <More /> : null}
      </div>
      <nav className="tabbar" aria-label="Main">
        {TABS.map((t) => (
          <button key={t.id} aria-current={nav.tab === t.id && !top ? 'page' : undefined} onClick={() => nav.setTab(t.id)}>
            <Icon name={t.icon} size={22} />
            {t.label}
          </button>
        ))}
      </nav>
      {top ? renderScreen(top) : null}
      <Toasts />
      {!state.group ? <Join /> : null}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <NavProvider>
        <LocationProvider>
          <Shell />
        </LocationProvider>
      </NavProvider>
    </StoreProvider>
  );
}
