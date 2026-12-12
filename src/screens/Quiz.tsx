import { useState } from 'react';
import { Icon } from '../components/Icon';
import { pinById, questionsFor, type Level } from '../data';
import { BADGE_POINTS } from '../lib/rules';
import { useNav } from '../lib/nav';
import { useStore } from '../lib/store';

export function Quiz({ pinId, level }: { pinId: number; level: Level }) {
  const { dispatch } = useStore();
  const nav = useNav();
  const pin = pinById(pinId)!;
  const questions = questionsFor(pin, level);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  const allAnswered = questions.every((_, i) => answers[i] !== undefined);
  const allRight = questions.every((q, i) => answers[i] === q.answer);

  const check = () => {
    setChecked(true);
    if (allRight) {
      dispatch({ type: 'finish', pinId: pin.id, level, title: pin.title });
      nav.replace({ name: 'badge', pinId: pin.id });
    }
  };

  return (
    <div className="overlay">
      <div className="topbar">
        <button className="icon-btn" onClick={nav.pop} aria-label="Back to the story">
          <Icon name="back" />
        </button>
        <div className="col" style={{ gap: 0 }}>
          <span className="tiny muted">Quick check · {level} version</span>
          <strong>{pin.title}</strong>
        </div>
      </div>
      <div className="page" style={{ gap: 20 }}>
        {questions.map((q, qi) => (
          <fieldset key={qi}>
            <legend>{questions.length > 1 ? `${qi + 1}. ` : ''}{q.prompt}</legend>
            {q.options.map((o, oi) => {
              const picked = answers[qi] === oi;
              const cls = checked && picked ? (oi === q.answer ? 'option right' : 'option wrong') : 'option';
              return (
                <button
                  key={oi}
                  className={cls}
                  aria-pressed={picked}
                  onClick={() => {
                    setAnswers({ ...answers, [qi]: oi });
                    setChecked(false);
                  }}
                >
                  {o}
                </button>
              );
            })}
            {checked && answers[qi] !== q.answer ? (
              <div className="notice notice-amber">Not quite — have another look at the story, then try again.</div>
            ) : null}
          </fieldset>
        ))}
        <button className="btn btn-primary btn-block" disabled={!allAnswered} onClick={check}>
          {checked && !allRight ? 'Check again' : 'Check answers'}
        </button>
        <span className="tiny muted" style={{ textAlign: 'center' }}>
          Get them right to earn the badge and {BADGE_POINTS} points. Wrong answers cost nothing — just try again.
        </span>
      </div>
    </div>
  );
}

export function Badge({ pinId }: { pinId: number }) {
  const nav = useNav();
  const pin = pinById(pinId)!;
  return (
    <div className="overlay">
      <div className="page" style={{ alignItems: 'center', textAlign: 'center', paddingTop: 70, gap: 14 }}>
        <div style={{ width: 128, height: 128, borderRadius: '50%', background: '#f2b544', border: '6px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(180,83,9,.25)' }}>
          <div style={{ width: 92, height: 92, borderRadius: '50%', background: 'var(--green)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="star" size={44} label="Badge" />
          </div>
        </div>
        <span className="small" style={{ color: 'var(--green)', fontWeight: 600 }}>Badge earned · +{BADGE_POINTS} points</span>
        <h1 style={{ fontSize: 26 }}>{pin.title}</h1>
        <p className="muted" style={{ margin: 0 }}>Both right — well read. Your badge is in Rewards.</p>
        <div className="col" style={{ width: '100%', marginTop: 20 }}>
          <button className="btn btn-primary btn-block" onClick={() => nav.setTab('rewards')}>See rewards</button>
          <button className="btn btn-soft btn-block" onClick={() => nav.setTab('collection')}>Back to collection</button>
        </div>
      </div>
    </div>
  );
}
