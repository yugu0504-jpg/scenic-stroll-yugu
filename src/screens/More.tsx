import { useState } from 'react';
import { Icon, type IconName } from '../components/Icon';
import { QR } from '../components/QR';
import { PINS } from '../data';
import { useNav, type Screen } from '../lib/nav';
import { GROUPS, useStore } from '../lib/store';

export function More() {
  const nav = useNav();
  const items: { icon: IconName; title: string; sub: string; screen: Screen }[] = [
    { icon: 'info', title: 'How it works', sub: 'Where AI fits in, and what is demo', screen: { name: 'how' } },
    { icon: 'plus', title: 'Add a knowledge pin', sub: 'For verified researchers', screen: { name: 'contribute' } },
    { icon: 'review', title: 'Review queue', sub: 'Check AI-written versions before they go live', screen: { name: 'review' } },
    { icon: 'route', title: 'Course mode: pin trails', sub: 'For teachers — build a walk for a class', screen: { name: 'trails' } },
    { icon: 'settings', title: 'Settings', sub: 'Reading level, reset the demo', screen: { name: 'settings' } },
  ];
  return (
    <div className="page">
      <h1 className="page-title">More</h1>
      <div className="list">
        {items.map((it) => (
          <button key={it.title} className="list-item" onClick={() => nav.push(it.screen)}>
            <div className="dot" style={{ background: 'var(--green-soft)', color: 'var(--green)' }}>
              <Icon name={it.icon} />
            </div>
            <div className="grow">
              <strong>{it.title}</strong>
              <span className="tiny muted">{it.sub}</span>
            </div>
          </button>
        ))}
      </div>
      <p className="tiny muted" style={{ lineHeight: 1.5 }}>
        Scenic Stroll · Central demo by Team Scenic Stroll (Techathon+ 2027). Map from Lands Department. Pin texts are sample
        content for the demo and have not had a final fact check.
      </p>
    </div>
  );
}

function TopBar({ title }: { title: string }) {
  const nav = useNav();
  return (
    <div className="topbar">
      <button className="icon-btn" onClick={nav.pop} aria-label="Back">
        <Icon name="back" />
      </button>
      <strong style={{ fontSize: 17 }}>{title}</strong>
    </div>
  );
}

export function HowItWorks() {
  const appUrl = window.location.origin + window.location.pathname;
  const steps: { cls: string; who: string; text: string }[] = [
    { cls: '', who: 'Researcher (verified)', text: 'Picks a place on the map, finds papers in open research databases (OpenAlex, Crossref) or adds their own work, and writes a short summary in their own words.' },
    { cls: 'ai', who: 'AI', text: 'Rewrites the summary for each reading level — child, teen, adult — and writes 1–2 quick-check questions, using only facts from the summary.' },
    { cls: 'human', who: 'Reviewer (human)', text: 'Checks every version and question against the sources. Nothing is published until it is approved.' },
    { cls: '', who: 'Walker', text: 'Searches a destination and gets a walking route that shows the knowledge pins on the way, collects each pin by walking past it (GPS, 30–50 m), then reads it later at their own level and answers the questions.' },
    { cls: '', who: 'Rewards', text: 'Badges and points (plus a smaller amount for estimated steps) unlock offers at museums near the pins, set by each museum.' },
  ];
  return (
    <div className="overlay">
      <TopBar title="How it works" />
      <div className="page">
        <p style={{ margin: 0, lineHeight: 1.5 }}>
          <b>Open the app for the route, stay for the stories.</b> AI reads and retells what researchers write; people check it; rules keep the promises.
        </p>
        <div className="flow" aria-label="How a knowledge pin is made and used">
          {steps.map((s, i) => (
            <div key={s.who}>
              {i > 0 ? <div className="flow-arrow" aria-hidden>↓</div> : null}
              <div className={`flow-box ${s.cls}`}>
                <strong className="small">{s.who}</strong>
                <div className="small" style={{ lineHeight: 1.45, marginTop: 2 }}>{s.text}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="card col">
          <strong className="small">What is real and what is demo here</strong>
          <ul className="small" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55 }}>
            <li>Real: the Lands Department map, place search and walking routes (Lands Department Location Search and 3D Pedestrian Route Search on CSDI, with OpenStreetMap as a fallback), GPS collection within each pin's radius, the reading versions and questions for {PINS.length} Central pins, the research search (OpenAlex, or Crossref when OpenAlex is busy).</li>
            <li>Demo: progress is kept only on this phone; the review queue, teacher trails and museum offers have no server behind them; the museums shown have not agreed to take part; the AI versions were written ahead of time.</li>
            <li>Steps are estimated from GPS distance; numbers are computed, not from user testing.</li>
          </ul>
        </div>
        <div className="card col" style={{ alignItems: 'center', textAlign: 'center' }}>
          <strong className="small">Open this demo on a phone</strong>
          <QR text={appUrl} size={170} label="QR code to open this app" />
          <span className="tiny muted" style={{ wordBreak: 'break-all' }}>{appUrl}</span>
        </div>
      </div>
    </div>
  );
}

export function Settings() {
  const { state, dispatch } = useStore();
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <div className="overlay">
      <TopBar title="Settings" />
      <div className="page">
        <strong className="small">Reading as</strong>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {GROUPS.map((g) => (
            <button key={g.id} className="choice" aria-pressed={state.group === g.id} onClick={() => dispatch({ type: 'setGroup', group: g.id })}>
              {g.label}
              <span>{g.sub}</span>
            </button>
          ))}
        </div>
        <div className="card col">
          <strong className="small">Reset the demo</strong>
          <span className="small muted">Clears collected pins, badges, points, trails and submissions on this phone.</span>
          {confirmReset ? (
            <div className="row">
              <button className="btn btn-primary btn-sm" onClick={() => dispatch({ type: 'reset' })}>Yes, reset everything</button>
              <button className="btn btn-soft btn-sm" onClick={() => setConfirmReset(false)}>Cancel</button>
            </div>
          ) : (
            <button className="btn btn-soft btn-sm" onClick={() => setConfirmReset(true)}>Reset…</button>
          )}
        </div>
      </div>
    </div>
  );
}

export { TopBar };
