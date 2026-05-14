import { NavLink, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { SymptomDetail } from './pages/SymptomDetail';
import { Finder } from './pages/Finder';
import { Filaments } from './pages/Filaments';
import { Presets } from './pages/Presets';

export function App() {
  return (
    <div className="mx-auto max-w-screen-sm pb-24">
      <header className="px-5 pt-6 pb-3 text-center">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="text-amber-500">🖨️</span> Bambu Fix
        </h1>
        <p className="text-xs text-zinc-500 mt-1">
          Tap a symptom → get the fix. A1 Mini focused.
        </p>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/finder" element={<Finder />} />
        <Route path="/filaments" element={<Filaments />} />
        <Route path="/presets" element={<Presets />} />
        <Route path="/s/:id" element={<SymptomDetail />} />
        <Route
          path="*"
          element={
            <div className="px-5 py-10 text-center text-zinc-400">
              <p className="mb-4">Not found.</p>
              <NavLink to="/" className="text-amber-500 underline">
                Back to home
              </NavLink>
            </div>
          }
        />
      </Routes>
      <TabBar />
    </div>
  );
}

function TabBar() {
  const tabs: Array<{ to: string; label: string; icon: string }> = [
    { to: '/', label: 'Fixes', icon: '🩹' },
    { to: '/finder', label: 'Finder', icon: '🔍' },
    { to: '/presets', label: 'Presets', icon: '⭐' },
    { to: '/filaments', label: 'Filament', icon: '🧵' },
  ];
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-800 bg-zinc-950/95 backdrop-blur"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto flex max-w-screen-sm">
        {tabs.map((t) => (
          <li key={t.to} className="flex-1">
            <NavLink
              to={t.to}
              end={t.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 min-h-14 py-2 text-[11px] ${
                  isActive ? 'text-amber-400' : 'text-zinc-400'
                }`
              }
            >
              <span aria-hidden className="text-lg">
                {t.icon}
              </span>
              <span>{t.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
