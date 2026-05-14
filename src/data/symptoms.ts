export type Fix = {
  title: string;
  detail: string;
  path?: string;
  value?: string;
};

export type Symptom = {
  id: string;
  icon: string;
  title: string;
  blurb: string;
  /** Where on the print does this appear? Used by the diagnostic finder. */
  location: Array<'top' | 'side' | 'overhang' | 'bottom' | 'corner' | 'bridge' | 'any'>;
  quickWin: Fix;
  fixes: Fix[];
  related?: string[];
};

export const SYMPTOMS: Symptom[] = [
  {
    id: 'lines',
    icon: '📏',
    title: 'Visible print lines',
    blurb: 'Banding or visible layer lines on side walls.',
    location: ['side'],
    quickWin: {
      title: 'Drop layer height to 0.12 mm',
      detail: 'Quality tab → set Layer height to 0.12 mm for smooth, 0.20 mm everyday.',
      path: 'Quality → Layer height',
      value: '0.12 mm',
    },
    fixes: [
      {
        title: 'More wall loops',
        detail: 'Default is 2. Three loops hides surface artefacts and adds strength.',
        path: 'Quality → Wall loops',
        value: '3',
      },
      {
        title: 'Slow the outer wall',
        detail: 'Slower outer perimeter = smoother surface. Inner walls can stay fast.',
        path: 'Speed → Outer wall',
        value: '80 mm/s',
      },
      {
        title: 'Enable Precise wall',
        detail: 'Trades a touch of dimensional tweak for cleaner outer geometry.',
        path: 'Quality → Precise wall',
        value: 'ON',
      },
    ],
    related: ['ringing', 'infill', 'preview'],
  },
  {
    id: 'supports',
    icon: '🌳',
    title: 'Ugly support scars',
    blurb: 'Rough patches where supports touched the part.',
    location: ['overhang', 'bottom'],
    quickWin: {
      title: 'Tree (auto) supports with Z distance 0.25 mm',
      detail: 'Tree supports scar far less than Normal grids. Bump Z distance for cleaner break.',
      path: 'Support → Type',
      value: 'Tree (auto)',
    },
    fixes: [
      {
        title: 'Increase top Z distance',
        detail: 'Bigger gap = cleaner break. Too big = sagging overhang. Tune by 0.05 mm.',
        path: 'Support → Top Z distance',
        value: '0.2–0.25 mm',
      },
      {
        title: 'Paint supports manually',
        detail: 'Only paint where overhangs exceed 45°. Less support, fewer scars.',
        path: 'Toolbar → Support painting',
      },
      {
        title: 'Turn supports off',
        detail: 'Re-orient the model so steep overhangs face up. No supports = no scars.',
        path: 'Right-click model → Auto orient',
      },
    ],
    related: ['orientation', 'preview'],
  },
  {
    id: 'stringing',
    icon: '🕸️',
    title: 'Stringing / hairs',
    blurb: 'Spider-web threads between separated parts.',
    location: ['side', 'overhang'],
    quickWin: {
      title: 'Dry your filament',
      detail: 'Open >2 weeks = wet filament = stringing. 90% of stringing is moisture.',
      path: 'Filament dryer / oven',
      value: '45°C / 4 hrs',
    },
    fixes: [
      {
        title: 'Tune retraction (A1 Mini direct drive)',
        detail: 'A1 Mini is direct drive: keep retraction short. Bowden machines need 4–6 mm.',
        path: 'Filament → Retraction length',
        value: '0.8 mm',
      },
      {
        title: 'Lower nozzle temp by 5°C',
        detail: 'Hotter plastic oozes more. Step down 5°C until strings vanish.',
        path: 'Filament → Nozzle temperature',
        value: '−5°C',
      },
      {
        title: 'Enable wipe on retract',
        detail: 'Wipes the nozzle along the wall as it retracts, leaving no string anchor.',
        path: 'Filament → Wipe on retract',
        value: 'ON',
      },
    ],
    related: ['filament', 'zit'],
  },
  {
    id: 'warping',
    icon: '📐',
    title: 'Warping / corners lifting',
    blurb: 'Corners peel off the bed mid-print.',
    location: ['corner', 'bottom'],
    quickWin: {
      title: 'Enable outer brim 5 mm wide',
      detail: 'Brim glues corners to the bed. Removes cleanly with a fingernail.',
      path: 'Other → Brim type',
      value: 'Outer / 5 mm',
    },
    fixes: [
      {
        title: 'Clean the bed with isopropyl',
        detail: 'Skin oils kill adhesion. Wipe before every print, not just first.',
        path: 'Bed surface',
        value: 'IPA wipe',
      },
      {
        title: 'Run bed mesh calibration',
        detail: 'If banding/warping is constant, re-mesh from the printer screen.',
        path: 'Printer → Calibration → Bed mesh',
      },
      {
        title: 'Slow first layer + raise bed temp',
        detail: 'More dwell time = better adhesion. Bed +5°C for ABS/PETG.',
        path: 'Quality → Initial layer speed',
        value: '20 mm/s',
      },
    ],
    related: ['firstlayer', 'filament'],
  },
  {
    id: 'ringing',
    icon: '👻',
    title: 'Ghosting / ringing',
    blurb: 'Echo ripples near sharp corners.',
    location: ['side', 'corner'],
    quickWin: {
      title: 'Drop outer wall speed to 60 mm/s',
      detail: 'Less vibration energy = no echoes. Single setting fixes most cases.',
      path: 'Speed → Outer wall',
      value: '60 mm/s',
    },
    fixes: [
      {
        title: 'Lower outer wall acceleration',
        detail: 'Sharp accel kicks the gantry — visible as echoes after every corner.',
        path: 'Speed → Outer wall acceleration',
        value: '1000 mm/s²',
      },
      {
        title: 'Put the printer on a solid surface',
        detail: 'A1 Mini is lightweight. Wobbly desk = ringing. Concrete slab > IKEA Lack.',
      },
      {
        title: 'Tighten belts',
        detail: 'Loose belts whip when direction changes. Pluck them — should twang, not flop.',
        path: 'Maintenance → Belt tension',
      },
    ],
    related: ['lines'],
  },
  {
    id: 'zit',
    icon: '📍',
    title: 'Zit / blob on side',
    blurb: 'A vertical scar where every layer starts.',
    location: ['side'],
    quickWin: {
      title: 'Move the seam to the back',
      detail: 'Hides the layer start on the side you don\'t look at.',
      path: 'Quality → Precision → Seam position',
      value: 'Back',
    },
    fixes: [
      {
        title: 'Try Aligned seam',
        detail: 'Stacks the seam in a clean vertical line — looks intentional.',
        path: 'Quality → Seam position',
        value: 'Aligned',
      },
      {
        title: 'Outer wall first',
        detail: 'Print the outer perimeter before the inner walls. Cleaner surface, fewer marks.',
        path: 'Quality → Outer wall first',
        value: 'ON',
      },
      {
        title: 'Enable Scarf seam',
        detail: 'Bambu Studio 1.9+ feature: ramps the seam start to make it nearly invisible.',
        path: 'Quality → Scarf seam',
        value: 'ON',
      },
    ],
    related: ['lines', 'stringing'],
  },
  {
    id: 'infill',
    icon: '🧱',
    title: 'Surface ghosting (infill showing)',
    blurb: 'Infill pattern bleeds through top layers.',
    location: ['top'],
    quickWin: {
      title: 'Gyroid infill + 5 top layers',
      detail: 'Gyroid has no directional ghosting. Five top layers covers the rest.',
      path: 'Strength → Infill pattern',
      value: 'Gyroid',
    },
    fixes: [
      {
        title: 'More top shell layers',
        detail: 'Default 3 is thin. Five layers hides the infill underneath reliably.',
        path: 'Strength → Top shell layers',
        value: '5',
      },
      {
        title: 'Less infill, not more',
        detail: 'Counter-intuitive: lower density = wider gaps but smoother bridge. 15% is the sweet spot for looks.',
        path: 'Strength → Sparse infill density',
        value: '15%',
      },
      {
        title: 'Enable Ironing on top',
        detail: 'Re-melts the top layer for a smooth finish. Adds time but kills pillowing.',
        path: 'Quality → Ironing',
        value: 'Top surfaces',
      },
    ],
    related: ['lines', 'preview'],
  },
  {
    id: 'shifts',
    icon: '⬇️',
    title: 'Layer shifts',
    blurb: 'Print suddenly steps sideways mid-print.',
    location: ['any'],
    quickWin: {
      title: 'Check the belts and rails',
      detail: 'A1 Mini layer shifts are almost always mechanical: loose belt, loose pulley grub screw, or filament debris on the rail.',
      path: 'Maintenance check',
    },
    fixes: [
      {
        title: 'Clean and lubricate the rails',
        detail: 'Dust + PLA shreds = drag. Wipe with lint-free cloth, then PTFE-safe grease.',
      },
      {
        title: 'Lower acceleration if recurring',
        detail: 'If belts are tight and it still shifts, the stepper is skipping. Drop accel.',
        path: 'Speed → Travel acceleration',
        value: '5000 mm/s²',
      },
      {
        title: 'Inspect for crash with support',
        detail: 'Nozzle catching on a curled overhang or popped support snaps the print sideways. Check preview for thin supports.',
      },
    ],
    related: ['supports', 'preview'],
  },
  {
    id: 'firstlayer',
    icon: '🟫',
    title: 'First-layer issues',
    blurb: 'Lines too squished, too thin, or detaching.',
    location: ['bottom'],
    quickWin: {
      title: 'Run bed-level + flow-rate calibration',
      detail: 'Printer screen → Calibration → run all three (mesh, vibration, flow rate). 10 minutes, fixes 80% of first-layer pain.',
      path: 'Printer → Calibration',
    },
    fixes: [
      {
        title: 'Set initial layer height to 0.24 mm',
        detail: 'Thicker first layer = more forgiving on a slightly uneven bed.',
        path: 'Quality → Initial layer height',
        value: '0.24 mm',
      },
      {
        title: 'Slow initial layer speed',
        detail: 'Gives plastic time to bond. Non-negotiable for ABS/PETG.',
        path: 'Speed → Initial layer speed',
        value: '20 mm/s',
      },
      {
        title: 'Clean bed and check Z offset',
        detail: 'IPA wipe + run auto Z offset cal. Don\'t live-tweak Z mid-print.',
        path: 'Printer → Z offset',
      },
    ],
    related: ['warping'],
  },
  {
    id: 'orientation',
    icon: '🔄',
    title: 'Model orientation',
    blurb: 'How to rotate the model for best results.',
    location: ['any'],
    quickWin: {
      title: 'Pretty face up or sideways',
      detail: 'Down-facing surfaces always look rough. Rotate so the visible side faces up or vertical.',
      path: 'Toolbar → Rotate',
    },
    fixes: [
      {
        title: 'Flat side down',
        detail: 'Best bed adhesion, usually means no supports needed.',
      },
      {
        title: 'Use Auto-orient',
        detail: 'Right-click model → Auto orient. Good starting point — tweak manually after.',
        path: 'Right-click → Auto orient',
      },
      {
        title: 'Minimise >45° overhangs',
        detail: 'Anything overhanging more than 45° needs support or a re-orient. Re-orient is always better.',
      },
    ],
    related: ['supports', 'preview'],
  },
  {
    id: 'preview',
    icon: '👁️',
    title: 'Pre-print preview checklist',
    blurb: 'What to look at before you hit print.',
    location: ['any'],
    quickWin: {
      title: 'Scrub the layer slider top to bottom',
      detail: 'Slice → Preview tab → drag the slider. Catch issues before they cost filament.',
      path: 'Toolbar → Preview',
    },
    fixes: [
      {
        title: 'Look for floating bits',
        detail: 'Anything in mid-air needs support or re-orientation.',
      },
      {
        title: 'Check seam position',
        detail: 'Dotted line on each layer = where the zit will be. Move it before printing.',
      },
      {
        title: 'Sanity-check estimated time',
        detail: 'If a small part says 14 hrs, you have too much support or wrong infill.',
      },
      {
        title: 'Check first-layer pattern is solid',
        detail: 'Layer 1 should be wall-to-wall lines with no gaps. Gaps = adhesion fail.',
      },
    ],
    related: ['orientation', 'supports'],
  },
  {
    id: 'presets',
    icon: '⭐',
    title: 'Golden settings presets',
    blurb: 'Three ready-made process profiles.',
    location: ['any'],
    quickWin: {
      title: 'Pick one of three presets',
      detail: 'See the Presets page for Smooth / Fast / Strong. Save each as a custom process profile.',
    },
    fixes: [
      {
        title: 'Smooth — decorative parts',
        detail: '0.12 layer, 3 walls, 80 outer, Gyroid 15%, 5 top layers, Tree supports.',
      },
      {
        title: 'Fast — prototypes',
        detail: '0.28 layer, 2 walls, 200 outer, Grid 10%, 3 top layers, no supports.',
      },
      {
        title: 'Strong — functional parts',
        detail: '0.20 layer, 4 walls, 120 outer, Gyroid 40%, 6 top layers, brim on.',
      },
    ],
    related: ['filament'],
  },
  {
    id: 'filament',
    icon: '🌡️',
    title: 'Filament reference',
    blurb: 'Temps and quirks for PLA / PETG / TPU / ABS / PLA-CF.',
    location: ['any'],
    quickWin: {
      title: 'See the Filament page',
      detail: 'Full reference cards for nozzle temp, bed temp, fan %, retraction, drying.',
    },
    fixes: [
      {
        title: 'PLA: easy mode',
        detail: '210/60, fan 100%. Brittle if dry-baked too hot. Snap, not stretch.',
      },
      {
        title: 'PETG: tougher, stringier',
        detail: '240/80, fan 30%. Almost always needs drying. Sticks too well — use glue stick release agent on smooth PEI.',
      },
      {
        title: 'TPU: slow everything',
        detail: '225/40, fan 50%. Retraction ≤ 0.5 mm. Print at 30 mm/s or it skips.',
      },
      {
        title: 'ABS: enclosed or warp',
        detail: '250/100, fan 0%. A1 Mini is not enclosed — avoid ABS, use ASA at smaller sizes only.',
      },
      {
        title: 'PLA-CF: hardened nozzle',
        detail: '220/55, fan 100%. CF eats brass nozzles fast. Bambu hot-end is hardened — fine. Aftermarket: check.',
      },
    ],
    related: ['stringing', 'warping'],
  },
  {
    id: 'bridging',
    icon: '🌀',
    title: 'Bridging problems',
    blurb: 'Sagging or stringy ceilings over gaps.',
    location: ['bridge', 'overhang'],
    quickWin: {
      title: 'Crank fan to 100% over bridges',
      detail: 'Cold plastic = stiff plastic = no sag. Bridge cooling is non-negotiable.',
      path: 'Cooling → Bridge fan speed',
      value: '100%',
    },
    fixes: [
      {
        title: 'Slow bridge speed',
        detail: 'Less momentum = less sag. 50 mm/s is conservative and works.',
        path: 'Speed → Bridge',
        value: '50 mm/s',
      },
      {
        title: 'Lower bridge flow ratio',
        detail: 'Thin the bridge line — it stretches taut instead of drooping.',
        path: 'Strength → Bridge flow ratio',
        value: '0.95',
      },
      {
        title: 'Add an internal bridge layer',
        detail: 'For gaps over solid infill: Bambu Studio places a thin bridge layer if you enable it.',
        path: 'Strength → Internal bridge',
        value: 'ON',
      },
    ],
    related: ['supports', 'orientation'],
  },
];

export type Filament = {
  id: string;
  name: string;
  emoji: string;
  nozzle: string;
  bed: string;
  fan: string;
  retraction: string;
  dryTemp: string;
  notes: string;
};

export const FILAMENTS: Filament[] = [
  {
    id: 'pla',
    name: 'PLA',
    emoji: '🟢',
    nozzle: '210°C',
    bed: '60°C',
    fan: '100%',
    retraction: '0.8 mm (A1 Mini)',
    dryTemp: '45°C / 4 hrs',
    notes: 'Easy mode. Snaps under load — not for outdoor or hot-car parts.',
  },
  {
    id: 'petg',
    name: 'PETG',
    emoji: '🔵',
    nozzle: '240°C',
    bed: '80°C',
    fan: '30%',
    retraction: '0.8 mm (A1 Mini)',
    dryTemp: '65°C / 6 hrs',
    notes: 'Almost always needs drying. Sticks too well to smooth PEI — use a glue-stick release layer.',
  },
  {
    id: 'tpu',
    name: 'TPU',
    emoji: '🟣',
    nozzle: '225°C',
    bed: '40°C',
    fan: '50%',
    retraction: '≤ 0.5 mm',
    dryTemp: '50°C / 6 hrs',
    notes: 'Print slow (≤30 mm/s). Direct drive only — A1 Mini handles it.',
  },
  {
    id: 'abs',
    name: 'ABS',
    emoji: '🟠',
    nozzle: '250°C',
    bed: '100°C',
    fan: '0%',
    retraction: '0.8 mm (A1 Mini)',
    dryTemp: '80°C / 4 hrs',
    notes: 'A1 Mini is not enclosed — small parts only, expect warping. Prefer ASA outdoors.',
  },
  {
    id: 'plac',
    name: 'PLA-CF',
    emoji: '⚫',
    nozzle: '220°C',
    bed: '55°C',
    fan: '100%',
    retraction: '0.8 mm (A1 Mini)',
    dryTemp: '45°C / 4 hrs',
    notes: 'Carbon fibre eats brass. Bambu hardened steel nozzle is fine. Aftermarket: check.',
  },
];

export type Preset = {
  id: string;
  name: string;
  emoji: string;
  blurb: string;
  rows: Array<{ label: string; value: string }>;
};

export const PRESETS: Preset[] = [
  {
    id: 'smooth',
    name: 'Smooth',
    emoji: '✨',
    blurb: 'Decorative parts where surface finish wins over time.',
    rows: [
      { label: 'Layer height', value: '0.12 mm' },
      { label: 'Wall loops', value: '3' },
      { label: 'Top shell layers', value: '5' },
      { label: 'Outer wall speed', value: '80 mm/s' },
      { label: 'Outer wall accel', value: '1000 mm/s²' },
      { label: 'Infill', value: '15% Gyroid' },
      { label: 'Supports', value: 'Tree (auto), Z 0.2 mm' },
      { label: 'Seam', value: 'Aligned, back' },
      { label: 'Ironing', value: 'Top surfaces' },
    ],
  },
  {
    id: 'fast',
    name: 'Fast',
    emoji: '⚡',
    blurb: 'Prototypes — get it off the bed.',
    rows: [
      { label: 'Layer height', value: '0.28 mm' },
      { label: 'Wall loops', value: '2' },
      { label: 'Top shell layers', value: '3' },
      { label: 'Outer wall speed', value: '200 mm/s' },
      { label: 'Outer wall accel', value: '6000 mm/s²' },
      { label: 'Infill', value: '10% Grid' },
      { label: 'Supports', value: 'Off (re-orient instead)' },
      { label: 'Seam', value: 'Aligned' },
      { label: 'Ironing', value: 'Off' },
    ],
  },
  {
    id: 'strong',
    name: 'Strong',
    emoji: '💪',
    blurb: 'Functional parts that need to take load.',
    rows: [
      { label: 'Layer height', value: '0.20 mm' },
      { label: 'Wall loops', value: '4' },
      { label: 'Top shell layers', value: '6' },
      { label: 'Outer wall speed', value: '120 mm/s' },
      { label: 'Outer wall accel', value: '3000 mm/s²' },
      { label: 'Infill', value: '40% Gyroid' },
      { label: 'Supports', value: 'Tree, only where essential' },
      { label: 'Brim', value: 'Outer, 5 mm' },
      { label: 'Seam', value: 'Aligned' },
    ],
  },
];

export const LOCATIONS: Array<{ id: Symptom['location'][number]; label: string; icon: string }> = [
  { id: 'top', label: 'Top surface', icon: '⬆️' },
  { id: 'side', label: 'Side walls', icon: '⏹️' },
  { id: 'overhang', label: 'Overhangs', icon: '↘️' },
  { id: 'bottom', label: 'Bottom / first layer', icon: '⬇️' },
  { id: 'corner', label: 'Corners', icon: '◣' },
  { id: 'bridge', label: 'Bridges', icon: '🌉' },
];
