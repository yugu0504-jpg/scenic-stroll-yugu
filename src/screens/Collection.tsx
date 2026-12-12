import { useState } from 'react';
import { Icon } from '../components/Icon';
import { PINS } from '../data';
import { useNav } from '../lib/nav';
import { useStore } from '../lib/store';

export function Collection() {
  const { state } = useStore();
  const nav = useNav();
  const [tab, setTab] = useState<'todo' | 'done' | 'all'>('todo');
  const todo = PINS.filter((p) => state.collected[p.id] && !state.finished[p.id]).sort(
    (a, b) => state.collected[b.id] - state.collected[a.id],
  );
  const done = PINS.filter((p) => state.finished[p.id]);
  const list = tab === 'todo' ? todo : tab === 'done' ? done : PINS;

  return (
    <div className="page">
      <div className="row spread" style={{ alignItems: 'baseline' }}>
        <h1 className="page-title">Collection</h1>
        <span className="small muted">
          {Object.keys(state.collected).length} collected · {done.length} badges
        </span>
      </div>
      <div className="segmented" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }} role="group" aria-label="Show">
        <button aria-pressed={tab === 'todo'} onClick={() => setTab('todo')}>To finish ({todo.length})</button>
        <button aria-pressed={tab === 'done'} onClick={() => setTab('done')}>Finished ({done.length})</button>
        <button aria-pressed={tab === 'all'} onClick={() => setTab('all')}>All {PINS.length}</button>
      </div>
      {tab !== 'all' ? (
        <div className="row small muted">
          <Icon name="shield" size={16} />
          <span>Finish a pin any time you are somewhere safe — no need to stay at the place.</span>
        </div>
      ) : null}

      {list.length === 0 ? (
        <div className="card col" style={{ alignItems: 'center', textAlign: 'center', padding: 24 }}>
          <Icon name="bookmark" size={28} />
          <strong>{tab === 'todo' ? 'Nothing to finish yet' : 'No badges yet'}</strong>
          <span className="small muted">
            Walk past a pin in Central to collect it — or press <b>Demo walk</b> on the map to see how it works.
          </span>
          <button className="btn btn-soft btn-sm" onClick={() => nav.setTab('map')}>Go to the map</button>
        </div>
      ) : (
        <div className="list">
          {list.map((p) => {
            const isDone = !!state.finished[p.id];
            const isCollected = !!state.collected[p.id];
            return (
              <button
                key={p.id}
                className="list-item"
                onClick={() => (isCollected ? nav.push({ name: 'story', pinId: p.id }) : nav.showPinOnMap(p.id))}
              >
                <div
                  className="dot"
                  style={{
                    background: isDone ? 'var(--green-soft)' : isCollected ? 'var(--blue-soft)' : 'var(--soft)',
                    color: isDone ? 'var(--green)' : isCollected ? 'var(--blue)' : 'var(--muted)',
                  }}
                >
                  <Icon name={isDone ? 'check' : 'pin'} />
                </div>
                <div className="grow">
                  <strong style={{ fontSize: 15 }}>{p.title}</strong>
                  <span className="tiny muted">{p.category} · {p.where.length > 60 ? p.where.slice(0, 58) + '…' : p.where}</span>
                </div>
                <span className="small" style={{ fontWeight: 600, color: 'var(--green)' }}>
                  {isDone ? 'Badge' : isCollected ? 'Read' : 'On map'}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
