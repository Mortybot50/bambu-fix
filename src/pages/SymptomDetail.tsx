import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SYMPTOMS, type Fix } from '../data/symptoms';

export function SymptomDetail() {
  const { id } = useParams();
  const s = SYMPTOMS.find((x) => x.id === id);

  if (!s) {
    return (
      <div className="px-5 py-10 text-center text-zinc-400">
        <p className="mb-4">Symptom not found.</p>
        <Link to="/" className="text-amber-400 underline">
          Back to home
        </Link>
      </div>
    );
  }

  const related = (s.related ?? [])
    .map((rid) => SYMPTOMS.find((x) => x.id === rid))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <article className="px-4">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-zinc-400 py-2 min-h-11"
        aria-label="Back to home"
      >
        ← <span>Back</span>
      </Link>

      <header className="flex items-center gap-3 pt-1 pb-4">
        <span aria-hidden className="text-4xl">
          {s.icon}
        </span>
        <div>
          <h2 className="text-xl font-bold leading-tight">{s.title}</h2>
          <p className="text-xs text-zinc-500 mt-0.5">{s.blurb}</p>
        </div>
      </header>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="rounded-2xl border border-amber-500/60 bg-amber-500/[0.06] p-4 mb-4"
        aria-label="Quickest win"
      >
        <p className="text-[11px] uppercase tracking-wide text-amber-400 font-semibold mb-1">
          ⚡ Quickest win
        </p>
        <FixBody fix={s.quickWin} accent />
      </motion.section>

      <h3 className="text-xs uppercase tracking-wide text-zinc-500 font-semibold mb-2 px-1">
        Other fixes
      </h3>
      <ul className="space-y-2 mb-6">
        {s.fixes.map((fix, i) => (
          <motion.li
            key={`${s.id}-fix-${i}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, delay: 0.04 * i }}
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
          >
            <FixBody fix={fix} />
          </motion.li>
        ))}
      </ul>

      {related.length > 0 && (
        <section className="border-t border-zinc-800 pt-4 mb-4">
          <h3 className="text-xs uppercase tracking-wide text-zinc-500 font-semibold mb-2 px-1">
            Still broken? Try
          </h3>
          <ul className="flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.id}>
                <Link
                  to={`/s/${r.id}`}
                  className="inline-flex items-center gap-2 min-h-11 px-3 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-200 active:border-amber-500"
                >
                  <span aria-hidden>{r.icon}</span>
                  <span>{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

function FixBody({ fix, accent = false }: { fix: Fix; accent?: boolean }) {
  return (
    <div>
      <p className={`text-[15px] font-semibold mb-1 ${accent ? 'text-amber-300' : 'text-zinc-100'}`}>
        {fix.title}
      </p>
      <p className="text-[14px] leading-relaxed text-zinc-300">{fix.detail}</p>
      {(fix.path || fix.value) && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
          {fix.path && (
            <code className="rounded bg-zinc-800 border border-zinc-700 px-2 py-1 text-zinc-200">
              {fix.path}
            </code>
          )}
          {fix.value && (
            <code className="rounded bg-amber-500/10 border border-amber-500/40 px-2 py-1 text-amber-300">
              {fix.value}
            </code>
          )}
        </div>
      )}
    </div>
  );
}
