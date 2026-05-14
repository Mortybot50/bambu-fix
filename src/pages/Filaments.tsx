import { FILAMENTS } from '../data/symptoms';

export function Filaments() {
  return (
    <section className="px-4">
      <h2 className="text-lg font-semibold mb-1">Filament reference</h2>
      <p className="text-xs text-zinc-500 mb-4">A1 Mini values. Adjust ±5°C to taste.</p>

      <ul className="space-y-3">
        {FILAMENTS.map((f) => (
          <li
            key={f.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <span aria-hidden className="text-2xl">
                {f.emoji}
              </span>
              <h3 className="text-base font-semibold">{f.name}</h3>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-[13px]">
              <Row label="Nozzle" value={f.nozzle} />
              <Row label="Bed" value={f.bed} />
              <Row label="Fan" value={f.fan} />
              <Row label="Retraction" value={f.retraction} />
              <Row label="Dry" value={f.dryTemp} />
            </dl>
            <p className="text-[13px] text-zinc-400 mt-3 leading-relaxed">{f.notes}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt className="text-zinc-500">{label}</dt>
      <dd className="text-amber-300 font-medium text-right">{value}</dd>
    </>
  );
}
