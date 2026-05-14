import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOCATIONS, SYMPTOMS, type Symptom } from '../data/symptoms';

type LocationId = Symptom['location'][number];

export function Finder() {
  const [loc, setLoc] = useState<LocationId | null>(null);

  const matches = loc
    ? SYMPTOMS.filter((s) => s.location.includes(loc) || s.location.includes('any'))
    : [];

  return (
    <section className="px-4">
      <h2 className="text-lg font-semibold mb-1">Where do you see the problem?</h2>
      <p className="text-xs text-zinc-500 mb-4">Pick the surface — we'll narrow the list.</p>

      <ul className="grid grid-cols-2 gap-3">
        {LOCATIONS.map((l) => {
          const active = loc === l.id;
          return (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => setLoc(l.id)}
                aria-pressed={active}
                className={`w-full flex items-center gap-2 min-h-14 px-4 rounded-xl border text-left text-sm font-medium ${
                  active
                    ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-200'
                }`}
              >
                <span aria-hidden className="text-xl">
                  {l.icon}
                </span>
                <span>{l.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {loc && (
        <section className="mt-6">
          <h3 className="text-xs uppercase tracking-wide text-zinc-500 font-semibold mb-2 px-1">
            Likely culprits
          </h3>
          {matches.length === 0 ? (
            <p className="text-sm text-zinc-400">No matches — try another area.</p>
          ) : (
            <ul className="space-y-2">
              {matches.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/s/${s.id}`}
                    className="flex items-center gap-3 min-h-14 px-4 rounded-xl bg-zinc-900 border border-zinc-800 active:border-amber-500"
                  >
                    <span aria-hidden className="text-2xl">
                      {s.icon}
                    </span>
                    <div className="flex-1">
                      <p className="text-[14px] font-semibold leading-tight">{s.title}</p>
                      <p className="text-[12px] text-zinc-500 leading-snug">{s.blurb}</p>
                    </div>
                    <span aria-hidden className="text-zinc-600">
                      ›
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </section>
  );
}
