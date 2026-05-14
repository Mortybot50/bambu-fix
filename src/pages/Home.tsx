import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Fuse from 'fuse.js';
import { SYMPTOMS, type Symptom } from '../data/symptoms';

const fuse = new Fuse(SYMPTOMS, {
  keys: [
    { name: 'title', weight: 0.5 },
    { name: 'blurb', weight: 0.2 },
    { name: 'quickWin.title', weight: 0.15 },
    { name: 'fixes.title', weight: 0.1 },
    { name: 'fixes.detail', weight: 0.05 },
  ],
  threshold: 0.4,
  ignoreLocation: true,
});

export function Home() {
  const [q, setQ] = useState('');
  const results: Symptom[] = useMemo(() => {
    const trimmed = q.trim();
    if (!trimmed) return SYMPTOMS;
    return fuse.search(trimmed).map((r) => r.item);
  }, [q]);

  return (
    <section className="px-4">
      <div className="sticky top-0 z-20 -mx-4 px-4 pb-3 pt-1 bg-zinc-950/95 backdrop-blur">
        <label htmlFor="search" className="sr-only">
          Search symptoms
        </label>
        <input
          id="search"
          type="search"
          inputMode="search"
          autoComplete="off"
          placeholder="Search symptoms or fixes..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full min-h-11 rounded-xl bg-zinc-900 border border-zinc-800 px-4 text-[15px] text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
        />
      </div>

      {results.length === 0 ? (
        <p className="py-12 text-center text-zinc-500 text-sm">
          No matches. Try a shorter word, or check the{' '}
          <Link to="/finder" className="text-amber-400 underline">
            symptom finder
          </Link>
          .
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 mt-2">
          {results.map((s) => (
            <li key={s.id}>
              <Link
                to={`/s/${s.id}`}
                className="flex flex-col h-full min-h-28 rounded-2xl bg-zinc-900 border border-zinc-800 p-3 active:border-amber-500 active:bg-zinc-800 transition"
              >
                <span aria-hidden className="text-3xl leading-none mb-2">
                  {s.icon}
                </span>
                <span className="text-[13px] font-semibold leading-snug text-zinc-100">
                  {s.title}
                </span>
                <span className="text-[11px] text-zinc-500 mt-1 leading-snug line-clamp-2">
                  {s.blurb}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
