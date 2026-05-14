import { PRESETS } from '../data/symptoms';

export function Presets() {
  return (
    <section className="px-4">
      <h2 className="text-lg font-semibold mb-1">Golden settings</h2>
      <p className="text-xs text-zinc-500 mb-4">
        Save each as a custom process profile in Bambu Studio.
      </p>

      <ul className="space-y-3">
        {PRESETS.map((p) => (
          <li
            key={p.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4"
          >
            <div className="flex items-center gap-2 mb-1">
              <span aria-hidden className="text-2xl">
                {p.emoji}
              </span>
              <h3 className="text-base font-semibold">{p.name}</h3>
            </div>
            <p className="text-xs text-zinc-500 mb-3">{p.blurb}</p>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-[13px]">
              {p.rows.map((r) => (
                <div key={r.label} className="contents">
                  <dt className="text-zinc-500">{r.label}</dt>
                  <dd className="text-amber-300 font-medium text-right">{r.value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
