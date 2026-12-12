import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { QR } from '../components/QR';
import { PINS } from '../data';
import { CODE_VALID_MIN, DAILY_STEP_POINT_CAP, OFFERS, STEPS_PER_POINT, BADGE_POINTS } from '../lib/rules';
import { balance, isMinor, stepsToday, useStore } from '../lib/store';

function newCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c = 'SS-';
  for (let i = 0; i < 6; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

export function Rewards() {
  const { state, dispatch } = useStore();
  const [showing, setShowing] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  const pts = balance(state);
  const minor = isMinor(state.group);
  const steps = stepsToday(state);
  const stepPts = state.steps.pointsAwarded;
  const badges = PINS.filter((p) => state.finished[p.id]);
  const redemption = state.redemptions.find((r) => r.id === showing);

  useEffect(() => {
    if (!redemption) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [redemption]);

  if (redemption) {
    const offer = OFFERS.find((o) => o.id === redemption.offerId)!;
    const left = Math.max(0, redemption.expiresAt - now);
    const mm = Math.floor(left / 60000);
    const ss = Math.floor((left % 60000) / 1000).toString().padStart(2, '0');
    return (
      <div className="page" style={{ alignItems: 'center', textAlign: 'center' }}>
        <button className="icon-btn" style={{ alignSelf: 'flex-start' }} onClick={() => setShowing(null)} aria-label="Back to rewards">
          <Icon name="back" />
        </button>
        <h1 style={{ fontSize: 24 }}>Show this at the ticket desk</h1>
        <strong>{offer.shop}</strong>
        <span className="muted">{offer.offer}</span>
        {left > 0 ? (
          <>
            <QR text={`SCENIC-STROLL-DEMO:${redemption.code}:${offer.id}`} size={210} label={`Redemption code ${redemption.code}`} />
            <strong style={{ letterSpacing: '0.08em' }}>{redemption.code}</strong>
            <span className="small muted">Single use · valid for {mm}:{ss}</span>
          </>
        ) : (
          <div className="notice notice-amber">This code has expired. In the real app the museum's scanner would refuse it.</div>
        )}
        <span className="tiny muted">Demo code — no museum is taking part yet.</span>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="row spread" style={{ alignItems: 'baseline' }}>
        <h1 className="page-title">Rewards</h1>
        <strong style={{ fontSize: 20, color: 'var(--green)' }}>{pts.toLocaleString()} pts</strong>
      </div>

      <div className="card col">
        <span className="tiny muted" style={{ fontWeight: 700, letterSpacing: '0.04em' }}>HOW POINTS WORK (EXAMPLE VALUES)</span>
        <div className="row spread small"><span>Finish a pin (badge)</span><b>+{BADGE_POINTS}</b></div>
        <div className="row spread small">
          <span>Steps today ≈ {steps.toLocaleString()} (estimated)</span>
          <b>+{stepPts} / {DAILY_STEP_POINT_CAP}</b>
        </div>
        <div style={{ height: 8, background: 'var(--soft)', borderRadius: 999, overflow: 'hidden' }} aria-hidden>
          <div style={{ width: `${(stepPts / DAILY_STEP_POINT_CAP) * 100}%`, height: 8, background: 'var(--blue)' }} />
        </div>
        <span className="tiny muted">
          Steps earn less than learning: 1 point per {STEPS_PER_POINT} steps, up to {DAILY_STEP_POINT_CAP} a day. Steps are
          estimated from GPS distance while the page is open.
        </span>
      </div>

      <div className="col">
        <strong>Badges ({badges.length})</strong>
        {badges.length === 0 ? (
          <span className="small muted">Finish a pin's quick check to earn its badge.</span>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {badges.map((p) => (
              <div key={p.id} className="card col" style={{ alignItems: 'center', textAlign: 'center', padding: 10, gap: 6 }}>
                <div className="dot" style={{ background: '#f2b544', color: 'var(--green)', borderRadius: '50%' }}>
                  <Icon name="star" />
                </div>
                <span className="tiny" style={{ fontWeight: 600, lineHeight: 1.25 }}>{p.title}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="col">
        <strong>Museum offers</strong>
        {minor ? (
          <div className="notice notice-amber">
            <Icon name="shield" size={18} /> In safety mode (under 18), redeeming an offer needs a parent, guardian or teacher with you.
          </div>
        ) : null}
        {
          <>
            <span className="small muted">Points unlock offers at museums near the pins. Each museum would set its own offer, limits and end date. The museums below are examples only — none has agreed to take part yet.</span>
            {OFFERS.map((o) => (
              <div key={o.id} className="card col">
                <div className="row">
                  <div className="dot" style={{ background: 'var(--amber-soft)', color: '#8a4108' }}>
                    <Icon name="museum" />
                  </div>
                  <div className="col" style={{ gap: 2, flex: 1 }}>
                    <strong>{o.shop}</strong>
                    <span className="small">{o.offer}</span>
                    <span className="tiny muted">{o.limits}</span>
                  </div>
                </div>
                <button
                  className="btn btn-primary btn-sm"
                  disabled={pts < o.cost}
                  onClick={() => {
                    const code = newCode();
                    dispatch({ type: 'redeem', offerId: o.id, code, minutes: CODE_VALID_MIN });
                    setNow(Date.now());
                    setShowing(code);
                  }}
                >
                  {pts < o.cost ? `Needs ${o.cost} pts` : `Redeem for ${o.cost} pts`}
                </button>
              </div>
            ))}
          </>
        }
      </div>

      {state.ledger.length ? (
        <div className="card col">
          <span className="tiny muted" style={{ fontWeight: 700, letterSpacing: '0.04em' }}>POINTS HISTORY</span>
          {[...state.ledger].reverse().slice(0, 8).map((e, i) => (
            <div key={i} className="row spread small">
              <span>{e.label}</span>
              <b style={{ color: e.amount < 0 ? 'var(--amber)' : 'var(--green)' }}>{e.amount > 0 ? '+' : ''}{e.amount}</b>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
