import { useState } from 'react';
import { Icon } from '../components/Icon';
import { pinById } from '../data';
import { useNav } from '../lib/nav';
import { useStore } from '../lib/store';
import { TopBar } from './More';

/** Mapped places in Central without a pin yet (names only, for the demo). */
const PLACES = [
  'Man Mo Temple, Hollywood Road',
  'Pottinger Street (stone-slab street)',
  'Former Central Government Offices, Lower Albert Road',
  'Hong Kong Park, Cotton Tree Drive',
  'Exchange Square, Connaught Place',
];

interface Work {
  id: string;
  title: string;
  year?: number;
  authors: string;
  url: string;
  db: 'OpenAlex' | 'Crossref';
}

async function searchOpenAlex(q: string): Promise<Work[]> {
  const res = await fetch(`https://api.openalex.org/works?search=${encodeURIComponent(q)}&per-page=5&select=id,display_name,publication_year,authorships,doi`);
  if (!res.ok) throw new Error(String(res.status));
  const j = (await res.json()) as {
    results: { id: string; display_name: string; publication_year?: number; doi?: string | null; authorships?: { author: { display_name: string } }[] }[];
  };
  return j.results.map((r) => ({
    id: r.id,
    title: r.display_name,
    year: r.publication_year,
    authors: (r.authorships ?? []).slice(0, 2).map((a) => a.author.display_name).join(', ') + ((r.authorships?.length ?? 0) > 2 ? ' et al.' : ''),
    url: r.doi ?? r.id,
    db: 'OpenAlex' as const,
  }));
}

async function searchCrossref(q: string): Promise<Work[]> {
  const res = await fetch(`https://api.crossref.org/works?query=${encodeURIComponent(q)}&rows=5&select=DOI,title,issued,author`);
  if (!res.ok) throw new Error(String(res.status));
  const j = (await res.json()) as {
    message: { items: { DOI: string; title?: string[]; issued?: { 'date-parts'?: number[][] }; author?: { family?: string; given?: string }[] }[] };
  };
  return j.message.items.map((r) => ({
    id: r.DOI,
    title: r.title?.[0] ?? r.DOI,
    year: r.issued?.['date-parts']?.[0]?.[0],
    authors: (r.author ?? []).slice(0, 2).map((a) => [a.given, a.family].filter(Boolean).join(' ')).join(', ') + ((r.author?.length ?? 0) > 2 ? ' et al.' : ''),
    url: `https://doi.org/${r.DOI}`,
    db: 'Crossref' as const,
  }));
}

/** OpenAlex first; Crossref if OpenAlex is busy (its anonymous search is sometimes rate-limited). */
async function searchResearch(q: string): Promise<Work[]> {
  try {
    return await searchOpenAlex(q);
  } catch {
    return await searchCrossref(q);
  }
}

export function Contribute() {
  const { dispatch } = useStore();
  const nav = useNav();
  const [step, setStep] = useState(1);
  const [place, setPlace] = useState<string | null>(null);
  const [query, setQuery] = useState('Hong Kong urban heritage');
  const [results, setResults] = useState<Work[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [picked, setPicked] = useState<Record<string, Work>>({});
  const [summary, setSummary] = useState('');
  const example = pinById(9)!;

  const runSearch = async () => {
    setSearching(true);
    setSearchError(null);
    try {
      setResults(await searchResearch(query));
    } catch {
      setSearchError('Could not reach the research databases just now. Check the connection and try again.');
    } finally {
      setSearching(false);
    }
  };

  const labels = ['Place', 'Research', 'Summary', 'AI drafts'];
  const canNext = step === 1 ? !!place : step === 2 ? Object.keys(picked).length > 0 : step === 3 ? summary.trim().length >= 20 : true;

  return (
    <div className="overlay">
      <TopBar title="Add a knowledge pin" />
      <div className="page">
        <div className="row spread">
          <span className="chip chip-green">Verified researcher (demo)</span>
          <span className="tiny muted">Step {Math.min(step, 4)} of 4</span>
        </div>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
          {labels.map((l, i) => (
            <li key={l} className="col" style={{ gap: 5 }}>
              <div style={{ height: 6, borderRadius: 999, background: i + 1 <= step ? 'var(--green)' : '#dad7cc' }} />
              <span className="tiny" style={{ fontWeight: 600, color: i + 1 === step ? 'var(--ink)' : 'var(--muted)' }}>{l}</span>
            </li>
          ))}
        </ol>

        {step === 1 ? (
          <div className="col">
            <span className="small muted">Pick an existing place from the map data. New pins only go on mapped places for now.</span>
            {PLACES.map((p) => (
              <button key={p} className="choice" aria-pressed={place === p} onClick={() => setPlace(p)}>{p}</button>
            ))}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="col">
            <span className="small muted">Search open research databases, or add your own work. Only titles, abstracts or content you have rights to are used.</span>
            <div className="row">
              <label className="sr-only" htmlFor="q">Search research databases</label>
              <input id="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && runSearch()} />
              <button className="btn btn-primary btn-sm" onClick={runSearch} disabled={searching || query.trim().length < 3}>
                <Icon name="search" size={16} /> {searching ? '…' : 'Search'}
              </button>
            </div>
            {searchError ? <div className="notice notice-amber">{searchError}</div> : null}
            {results?.length === 0 ? <span className="small muted">No results — try other words.</span> : null}
            {results?.map((w) => (
              <label key={w.id} className="card row" style={{ alignItems: 'flex-start', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={!!picked[w.id]}
                  onChange={(e) => {
                    const next = { ...picked };
                    if (e.target.checked) next[w.id] = w;
                    else delete next[w.id];
                    setPicked(next);
                  }}
                  style={{ width: 20, height: 20, margin: 0, accentColor: 'var(--green)', flex: 'none' }}
                />
                <span className="col" style={{ gap: 2 }}>
                  <span className="small" style={{ fontWeight: 600 }}>{w.title}</span>
                  <span className="tiny muted">{w.authors || 'Unknown author'} · {w.year ?? 'n.d.'} · {w.db}</span>
                </span>
              </label>
            ))}
            <span className="tiny muted">Results come live from OpenAlex or Crossref, free indexes of research papers.</span>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="col">
            <label className="field">
              Your summary for {place}
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="In your own words: what is here, why it matters, what a walker should notice. Use only facts from your sources."
              />
            </label>
            <span className="tiny muted">{summary.trim().length} characters · at least 20, at most 2,000</span>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="col">
            <div className="notice notice-blue">
              <Icon name="sparkle" size={18} />
              <span>In the live app, AI now writes a child, teen and adult version plus quick-check questions from your summary only. This demo has no AI connected, so here is a draft made the same way for another pin:</span>
            </div>
            <div className="card col">
              <span className="chip" style={{ background: '#f1ecff', color: '#5b21b6', alignSelf: 'flex-start' }}>Child version · draft</span>
              <strong className="small">{example.title}</strong>
              <span className="small" style={{ lineHeight: 1.5 }}>{example.child}</span>
              <span className="tiny muted">Question: {example.childQuestions[0].prompt}</span>
            </div>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="col" style={{ alignItems: 'center', textAlign: 'center', paddingTop: 20 }}>
            <div className="dot" style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green-soft)', color: 'var(--green)' }}>
              <Icon name="check" size={34} />
            </div>
            <h2>Sent for review</h2>
            <span className="small muted" style={{ lineHeight: 1.5 }}>
              A reviewer checks every version and question. Once approved, the pin goes live with your name in its sources.
            </span>
            <button className="btn btn-soft btn-sm" onClick={() => nav.replace({ name: 'review' })}>Open the review queue</button>
          </div>
        ) : null}

        {step <= 4 ? (
          <div className="row" style={{ marginTop: 6 }}>
            <button className="btn btn-soft" style={{ flex: 1 }} disabled={step === 1} onClick={() => setStep(step - 1)}>Back</button>
            <button
              className="btn btn-primary"
              style={{ flex: 2 }}
              disabled={!canNext}
              onClick={() => {
                if (step === 4) {
                  dispatch({
                    type: 'submit',
                    submission: {
                      id: `sub-${Date.now()}`,
                      place: place!,
                      summary: summary.trim(),
                      sources: Object.values(picked).map((w) => ({ title: w.title, url: w.url })),
                      status: 'in_review',
                      at: Date.now(),
                    },
                  });
                }
                setStep(step + 1);
              }}
            >
              {step === 4 ? 'Send for review' : step === 3 ? 'Make AI drafts' : 'Next'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
