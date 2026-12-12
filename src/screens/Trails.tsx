import { useState } from 'react';
import { Icon } from '../components/Icon';
import { QR } from '../components/QR';
import { PINS, pinById } from '../data';
import { useNav } from '../lib/nav';
import { useStore, type Trail } from '../lib/store';
import { TopBar } from './More';

function shareUrl(t: Trail) {
  const base = window.location.origin + window.location.pathname;
  return `${base}?trail=${t.pinIds.join(',')}&name=${encodeURIComponent(t.name)}`;
}

const SAMPLE: Trail = {
  id: 'sample',
  name: 'Government Hill: church, law and land',
  pinIds: [7, 16, 26, 12, 13, 8],
  note: 'Sample trail. Teacher-set questions, separate from the daily quick checks.',
};

export function Trails() {
  const { state, dispatch } = useStore();
  const nav = useNav();
  const [editing, setEditing] = useState<Trail | null>(null);
  const [sharing, setSharing] = useState<Trail | null>(null);

  if (sharing) {
    const url = shareUrl(sharing);
    return (
      <div className="overlay">
        <div className="topbar">
          <button className="icon-btn" onClick={() => setSharing(null)} aria-label="Back">
            <Icon name="back" />
          </button>
          <strong>Share with the class</strong>
        </div>
        <div className="page" style={{ alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontSize: 20 }}>{sharing.name}</h2>
          <QR text={url} size={220} label={`QR code for the trail ${sharing.name}`} />
          <span className="small muted">Students scan this to open the trail on the map, with its stops numbered in order.</span>
          <span className="tiny muted" style={{ wordBreak: 'break-all' }}>{url}</span>
        </div>
      </div>
    );
  }

  if (editing) {
    const t = editing;
    const move = (i: number, d: -1 | 1) => {
      const ids = [...t.pinIds];
      const j = i + d;
      if (j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]];
      setEditing({ ...t, pinIds: ids });
    };
    return (
      <div className="overlay">
        <div className="topbar">
          <button className="icon-btn" onClick={() => setEditing(null)} aria-label="Back">
            <Icon name="back" />
          </button>
          <strong>Build a pin trail</strong>
        </div>
        <div className="page">
          <label className="field">
            Trail name
            <input type="text" value={t.name} onChange={(e) => setEditing({ ...t, name: e.target.value })} />
          </label>
          <strong className="small">Stops, in order ({t.pinIds.length})</strong>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {t.pinIds.map((id, i) => (
              <li key={id} className="card row" style={{ padding: 8 }}>
                <span className="dot" style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--blue)', color: '#fff', fontSize: 13, fontWeight: 700 }}>{i + 1}</span>
                <span className="small" style={{ flex: 1, fontWeight: 600 }}>{pinById(id)?.title}</span>
                <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={() => move(i, -1)} aria-label="Move up"><Icon name="up" size={16} /></button>
                <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={() => move(i, 1)} aria-label="Move down"><Icon name="down" size={16} /></button>
                <button className="icon-btn" style={{ width: 36, height: 36 }} onClick={() => setEditing({ ...t, pinIds: t.pinIds.filter((x) => x !== id) })} aria-label="Remove"><Icon name="close" size={16} /></button>
              </li>
            ))}
          </ol>
          <details className="card">
            <summary className="small" style={{ fontWeight: 600, cursor: 'pointer' }}>+ Add stops</summary>
            <div className="col" style={{ marginTop: 8 }}>
              {PINS.filter((p) => !t.pinIds.includes(p.id)).map((p) => (
                <button key={p.id} className="btn btn-soft btn-sm" style={{ justifyContent: 'flex-start' }} onClick={() => setEditing({ ...t, pinIds: [...t.pinIds, p.id] })}>
                  <Icon name="plus" size={16} /> {p.title}
                </button>
              ))}
            </div>
          </details>
          <label className="field">
            Course questions (teacher-set, graded, with a due date)
            <textarea value={t.note} onChange={(e) => setEditing({ ...t, note: e.target.value })} placeholder="e.g. 3 questions per stop · due [date]" />
          </label>
          <button
            className="btn btn-primary btn-block"
            disabled={t.pinIds.length < 2 || t.name.trim().length < 3}
            onClick={() => {
              dispatch({ type: 'saveTrail', trail: { ...t, name: t.name.trim() } });
              setEditing(null);
            }}
          >
            Save trail
          </button>
        </div>
      </div>
    );
  }

  const trails = [...state.trails, SAMPLE];
  return (
    <div className="overlay">
      <TopBar title="Course mode: pin trails" />
      <div className="page">
        <span className="small muted">A teacher picks pins on the map and puts them in order — no route recording needed. Students open the trail from a QR code.</span>
        <button className="btn btn-primary" onClick={() => setEditing({ id: `t-${Date.now()}`, name: '', pinIds: [], note: '' })}>
          <Icon name="plus" size={18} /> New trail
        </button>
        {trails.map((t) => (
          <div key={t.id} className="card col">
            <div className="row spread">
              <strong className="small">{t.name}</strong>
              {t.id === 'sample' ? <span className="chip">Sample</span> : null}
            </div>
            <span className="tiny muted">{t.pinIds.map((id) => pinById(id)?.title).join(' → ')}</span>
            {t.note ? <span className="tiny">{t.note}</span> : null}
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm" onClick={() => nav.showTrail({ name: t.name, pinIds: t.pinIds })}>
                <Icon name="map" size={16} /> Show on map
              </button>
              <button className="btn btn-soft btn-sm" onClick={() => setSharing(t)}>
                <Icon name="qr" size={16} /> Share
              </button>
              {t.id !== 'sample' ? (
                <>
                  <button className="btn btn-soft btn-sm" onClick={() => setEditing(t)}>Edit</button>
                  <button className="btn btn-soft btn-sm" onClick={() => dispatch({ type: 'deleteTrail', id: t.id })}>Delete</button>
                </>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
