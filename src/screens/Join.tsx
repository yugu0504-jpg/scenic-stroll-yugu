import { useState } from 'react';
import { Icon } from '../components/Icon';
import { GROUPS, useStore, type AgeGroup } from '../lib/store';

export function Join() {
  const { dispatch } = useStore();
  const [group, setGroup] = useState<AgeGroup | null>(null);
  const [consent, setConsent] = useState(false);
  const minor = GROUPS.find((g) => g.id === group)?.minor ?? false;

  return (
    <div className="overlay" style={{ zIndex: 60 }}>
      <div className="page" style={{ paddingTop: 36, gap: 18 }}>
        <div className="row">
          <div className="dot" style={{ width: 36, height: 36, background: 'var(--green)', color: '#fff' }}>
            <Icon name="pin" size={18} />
          </div>
          <strong style={{ fontFamily: 'Space Grotesk', fontSize: 18 }}>Scenic Stroll</strong>
          <span className="chip" style={{ marginLeft: 'auto' }}>Central demo</span>
        </div>
        <div className="col" style={{ gap: 6 }}>
          <h1 style={{ fontSize: 29, lineHeight: 1.15 }}>Discover your city on foot, one story at a time</h1>
          <p className="muted" style={{ margin: 0, lineHeight: 1.5 }}>
            Walk past a place in Central to collect its story. Read it later, somewhere safe, at a level that suits you.
          </p>
        </div>

        <div className="col">
          <strong className="small">Who are you reading as?</strong>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {GROUPS.map((g) => (
              <button key={g.id} className="choice" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
                {g.label}
                <span>{g.sub}</span>
              </button>
            ))}
          </div>
          <span className="tiny muted">Primary readers get the child version, secondary the teen version, others the full text. You can switch levels on any story.</span>
        </div>

        {minor ? (
          <div className="notice notice-amber" role="note">
            <Icon name="shield" size={18} />
            <span>
              Safety mode is on for under-18s: ask a parent, guardian or teacher before you start. Your location stays on this
              phone, and museum offers need an adult with you.
            </span>
          </div>
        ) : null}

        <label className="row small" style={{ alignItems: 'flex-start', lineHeight: 1.45 }}>
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            style={{ width: 20, height: 20, margin: 0, accentColor: 'var(--green)', flex: 'none' }}
          />
          <span>
            I agree that my location is used on this phone, while this page is open, to collect pins and estimate my steps.
            Nothing is sent to a server in this demo.
          </span>
        </label>

        <button className="btn btn-primary btn-block" disabled={!group || !consent} onClick={() => group && dispatch({ type: 'join', group })}>
          <Icon name="walk" /> Start
        </button>
      </div>
    </div>
  );
}
