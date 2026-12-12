import { useState } from 'react';
import { Icon } from '../components/Icon';
import { pinById, textFor, type Level } from '../data';
import { useNav } from '../lib/nav';
import { levelOf, useStore } from '../lib/store';

const LEVELS: { id: Level; label: string }[] = [
  { id: 'child', label: 'Child' },
  { id: 'teen', label: 'Teen' },
  { id: 'adult', label: 'Adult' },
];

export function Story({ pinId }: { pinId: number }) {
  const { state } = useStore();
  const nav = useNav();
  const pin = pinById(pinId)!;
  const [level, setLevel] = useState<Level>(levelOf(state.group));
  const finished = state.finished[pin.id];

  return (
    <div className="overlay">
      <div style={{ background: 'var(--green)', color: '#fff', padding: '14px 18px 20px', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', right: -50, top: 20, width: 190, height: 190, borderRadius: '50%', background: '#2a8159' }} />
        <div aria-hidden style={{ position: 'absolute', right: 50, top: 90, width: 100, height: 100, borderRadius: '50%', background: '#f2b544' }} />
        <button className="icon-btn" style={{ background: 'rgba(255,255,255,.18)', color: '#fff', position: 'relative' }} onClick={nav.pop} aria-label="Back">
          <Icon name="back" />
        </button>
        <div className="col" style={{ position: 'relative', marginTop: 26, gap: 4 }}>
          <span className="small" style={{ color: '#d7ebdf', fontWeight: 600 }}>{pin.category} · {pin.where.length > 70 ? pin.where.slice(0, 68) + '…' : pin.where}</span>
          <h1 style={{ fontSize: 25, lineHeight: 1.15 }}>{pin.title}</h1>
        </div>
      </div>

      <div className="page">
        <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
          {level === 'adult' ? (
            <span className="chip chip-green">Expert summary</span>
          ) : (
            <span className="chip" style={{ background: '#f1ecff', color: '#5b21b6' }}>
              <Icon name="sparkle" size={13} /> AI-written version{state.approvedDrafts[pin.id] ? ' · approved (demo)' : ' · for review'}
            </span>
          )}
          <span className="chip chip-amber">Sample content</span>
        </div>

        <div className="segmented" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }} role="group" aria-label="Reading level">
          {LEVELS.map((l) => (
            <button key={l.id} aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>{l.label}</button>
          ))}
        </div>

        <p className="story-text">{textFor(pin, level)}</p>

        <div className="card col">
          <span className="tiny muted" style={{ fontWeight: 700, letterSpacing: '0.04em' }}>SOURCES</span>
          {pin.sources.map((s) => (
            <a key={s.title} href={s.url} target="_blank" rel="noopener noreferrer" className="small" style={{ lineHeight: 1.45 }}>
              {s.title}
              {s.placeholder ? <span className="muted"> (link is a placeholder)</span> : null}
            </a>
          ))}
          {level !== 'adult' ? (
            <span className="tiny muted">This version was written by AI from the expert summary and uses only its facts.</span>
          ) : null}
        </div>

        {finished ? (
          <div className="notice notice-green">
            <Icon name="check" size={18} /> Finished — you earned this pin's badge.
          </div>
        ) : state.collected[pin.id] ? (
          <button className="btn btn-primary btn-block" onClick={() => nav.push({ name: 'quiz', pinId: pin.id, level })}>
            Answer {level === 'child' ? 'a quick question' : '2 quick questions'}
          </button>
        ) : (
          <div className="notice notice-blue">Collect this pin by walking past it, then come back to earn its badge.</div>
        )}
      </div>
    </div>
  );
}
