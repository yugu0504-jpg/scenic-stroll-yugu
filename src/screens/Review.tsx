import { useState } from 'react';
import { Icon } from '../components/Icon';
import { PINS, type Pin } from '../data';
import { useNav } from '../lib/nav';
import { useStore } from '../lib/store';
import { TopBar } from './More';

export function Review() {
  const { state, dispatch } = useStore();
  const nav = useNav();
  const [open, setOpen] = useState<Pin | null>(null);
  const waiting = PINS.filter((p) => !state.approvedDrafts[p.id]);
  const approved = PINS.length - waiting.length;

  if (open) {
    return (
      <div className="overlay">
        <div className="topbar">
          <button className="icon-btn" onClick={() => setOpen(null)} aria-label="Back to the queue">
            <Icon name="back" />
          </button>
          <strong style={{ fontSize: 16 }}>{open.title}</strong>
        </div>
        <div className="page">
          <span className="small muted">Check each AI-written version against the expert summary and sources.</span>
          {(['child', 'teen'] as const).map((lvl) => (
            <div key={lvl} className="card col">
              <span className="chip" style={{ background: '#f1ecff', color: '#5b21b6', alignSelf: 'flex-start' }}>
                {lvl === 'child' ? 'Child' : 'Teen'} version · AI-written
              </span>
              <p className="story-text small" style={{ fontSize: 14 }}>{lvl === 'child' ? open.child : open.teen}</p>
              {(lvl === 'child' ? open.childQuestions : open.questions).map((q) => (
                <div key={q.prompt} className="tiny" style={{ lineHeight: 1.45 }}>
                  <b>Q:</b> {q.prompt} <span className="muted">— answer: {q.options[q.answer]}</span>
                </div>
              ))}
            </div>
          ))}
          <details className="card">
            <summary className="small" style={{ fontWeight: 600, cursor: 'pointer' }}>Expert summary (adult version) and sources</summary>
            <p className="story-text small" style={{ fontSize: 14 }}>{open.summary}</p>
            <ul className="tiny" style={{ paddingLeft: 18 }}>
              {open.sources.map((s) => (
                <li key={s.title}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>
              ))}
            </ul>
          </details>
          <div className="row">
            <button
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                dispatch({ type: 'approveDraft', pinId: open.id });
                setOpen(null);
              }}
            >
              <Icon name="check" size={18} /> Approve (demo)
            </button>
            <button className="btn btn-soft" style={{ flex: 1 }} onClick={() => setOpen(null)}>Request changes</button>
          </div>
          <span className="tiny muted">In this demo, approving only changes the label on this phone.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="overlay">
      <TopBar title="Review queue" />
      <div className="page">
        <div className="notice notice-blue">
          <Icon name="review" size={18} />
          <span>Nothing goes live until a person approves it. All {PINS.length} Central pins are sample content with AI-written versions waiting for review.</span>
        </div>

        {state.submissions.length ? (
          <div className="col">
            <strong>New pins from researchers ({state.submissions.length})</strong>
            {state.submissions.map((s) => (
              <div key={s.id} className="card col">
                <div className="row spread">
                  <strong className="small">{s.place}</strong>
                  <span className={`chip ${s.status === 'approved' ? 'chip-green' : s.status === 'changes_requested' ? 'chip-amber' : 'chip-blue'}`}>
                    {s.status === 'approved' ? 'Approved' : s.status === 'changes_requested' ? 'Changes requested' : 'In review'}
                  </span>
                </div>
                <span className="small" style={{ lineHeight: 1.45 }}>{s.summary.length > 220 ? s.summary.slice(0, 218) + '…' : s.summary}</span>
                <span className="tiny muted">{s.sources.length} source{s.sources.length === 1 ? '' : 's'}</span>
                {s.status === 'in_review' ? (
                  <div className="row">
                    <button className="btn btn-primary btn-sm" onClick={() => dispatch({ type: 'reviewSubmission', id: s.id, status: 'approved' })}>Approve</button>
                    <button className="btn btn-soft btn-sm" onClick={() => dispatch({ type: 'reviewSubmission', id: s.id, status: 'changes_requested' })}>Request changes</button>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <button className="btn btn-soft btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => nav.replace({ name: 'contribute' })}>
            <Icon name="plus" size={16} /> Try adding a pin as a researcher
          </button>
        )}

        <div className="col">
          <div className="row spread">
            <strong>AI-written versions</strong>
            <span className="small muted">{approved} of {PINS.length} approved</span>
          </div>
          {PINS.map((p) => (
            <button key={p.id} className="list-item" onClick={() => setOpen(p)}>
              <div className="dot" style={{ background: state.approvedDrafts[p.id] ? 'var(--green-soft)' : '#f1ecff', color: state.approvedDrafts[p.id] ? 'var(--green)' : '#5b21b6' }}>
                <Icon name={state.approvedDrafts[p.id] ? 'check' : 'sparkle'} />
              </div>
              <div className="grow">
                <strong className="small">{p.title}</strong>
                <span className="tiny muted">{state.approvedDrafts[p.id] ? 'Approved (demo)' : 'Child + teen versions, 3 questions'}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
