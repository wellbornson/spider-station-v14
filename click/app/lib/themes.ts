export type Theme = {
  id: number;
  name: string;
  category: string;
  appBg: string;
  panelBg: string;
  border: string;
  textMain: string;
  textAccent: string;
  textHighlight: string;
  button: string;
  glow: string;
  accentRgb?: string;
  previewAccent: string;   // hex for mini-preview cards
  previewBg: string;       // hex for mini-preview background
};

export const THEMES: Theme[] = [
  // ── Standard Themes ──────────────────────────────────────────────────────────
  {
    id: 0, name: 'Cyberverse', category: 'AI / Futuristic',
    appBg: 'bg-gradient-to-br from-slate-900 via-blue-900 to-black',
    panelBg: 'bg-slate-900/90', border: 'border-cyan-500/50',
    textMain: 'text-white', textAccent: 'text-cyan-400', textHighlight: 'text-emerald-400',
    button: 'bg-cyan-600 hover:bg-cyan-500', glow: 'shadow-[0_0_20px_rgba(34,211,238,0.3)]',
    accentRgb: '34,211,238', previewAccent: '#22d3ee', previewBg: '#0f172a',
  },
  {
    id: 1, name: 'Monochrome Master', category: 'Professional',
    appBg: 'bg-black',
    panelBg: 'bg-neutral-900', border: 'border-white/40',
    textMain: 'text-white', textAccent: 'text-gray-300', textHighlight: 'text-white font-black underline decoration-2',
    button: 'bg-white text-black hover:bg-gray-200', glow: 'shadow-[0_0_0_1px_rgba(255,255,255,0.5)]',
    accentRgb: '255,255,255', previewAccent: '#ffffff', previewBg: '#000000',
  },
  {
    id: 2, name: 'Golden Empire', category: 'Professional',
    appBg: 'bg-gradient-to-br from-yellow-950 via-black to-yellow-900',
    panelBg: 'bg-black/90', border: 'border-yellow-500/60',
    textMain: 'text-yellow-50', textAccent: 'text-yellow-400', textHighlight: 'text-amber-300',
    button: 'bg-yellow-600 hover:bg-yellow-500 text-black', glow: 'shadow-[0_0_25px_rgba(234,179,8,0.4)]',
    accentRgb: '234,179,8', previewAccent: '#eab308', previewBg: '#1c1000',
  },
  {
    id: 3, name: 'Retro Wave', category: 'Neon / Colorful',
    appBg: 'bg-gradient-to-br from-purple-900 via-black to-pink-900',
    panelBg: 'bg-black/80', border: 'border-pink-500/60',
    textMain: 'text-white', textAccent: 'text-cyan-400', textHighlight: 'text-pink-400',
    button: 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500',
    glow: 'shadow-[0_0_25px_rgba(236,72,153,0.5)]',
    accentRgb: '236,72,153', previewAccent: '#ec4899', previewBg: '#1a0026',
  },
  {
    id: 4, name: 'Crimson Warlord', category: 'Neon / Colorful',
    appBg: 'bg-gradient-to-br from-red-950 via-black to-orange-950',
    panelBg: 'bg-black/80', border: 'border-red-600/60',
    textMain: 'text-red-50', textAccent: 'text-red-500', textHighlight: 'text-orange-400',
    button: 'bg-red-700 hover:bg-red-600', glow: 'shadow-[0_0_25px_rgba(239,68,68,0.4)]',
    accentRgb: '239,68,68', previewAccent: '#ef4444', previewBg: '#1a0000',
  },
  {
    id: 5, name: 'Neon Jungle', category: 'Neon / Colorful',
    appBg: 'bg-gradient-to-br from-green-950 via-black to-emerald-900',
    panelBg: 'bg-black/90', border: 'border-green-500/50',
    textMain: 'text-green-50', textAccent: 'text-green-400', textHighlight: 'text-lime-400',
    button: 'bg-green-700 hover:bg-green-600', glow: 'shadow-[0_0_20px_rgba(74,222,128,0.3)]',
    accentRgb: '74,222,128', previewAccent: '#4ade80', previewBg: '#00150a',
  },
  {
    id: 6, name: 'Royal Amethyst', category: 'AI / Futuristic',
    appBg: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-black',
    panelBg: 'bg-indigo-950/80', border: 'border-purple-400/50',
    textMain: 'text-purple-50', textAccent: 'text-fuchsia-400', textHighlight: 'text-yellow-400',
    button: 'bg-purple-600 hover:bg-purple-500', glow: 'shadow-[0_0_20px_rgba(192,38,211,0.4)]',
    accentRgb: '192,38,211', previewAccent: '#c026d3', previewBg: '#0d0021',
  },
  {
    id: 7, name: 'Deep Ocean', category: 'Digital / Glass',
    appBg: 'bg-gradient-to-br from-blue-950 via-cyan-900 to-black',
    panelBg: 'bg-sky-950/80', border: 'border-sky-400/50',
    textMain: 'text-sky-50', textAccent: 'text-sky-400', textHighlight: 'text-white',
    button: 'bg-sky-600 hover:bg-sky-500', glow: 'shadow-[0_0_20px_rgba(56,189,248,0.4)]',
    accentRgb: '56,189,248', previewAccent: '#38bdf8', previewBg: '#00101a',
  },
  {
    id: 8, name: 'Crystal Glass', category: 'Digital / Glass',
    appBg: 'bg-gradient-to-br from-indigo-950 via-purple-950 to-black',
    panelBg: 'bg-indigo-950/80', border: 'border-white/30',
    textMain: 'text-white', textAccent: 'text-indigo-200', textHighlight: 'text-white font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]',
    button: 'bg-white/20 hover:bg-white/30 text-white border border-white/30',
    glow: 'shadow-[0_0_20px_rgba(224,224,224,0.4)]',
    accentRgb: '224,224,224', previewAccent: '#e0e0e0', previewBg: '#0a0015',
  },
  // ── Elite AI-Digital Themes ───────────────────────────────────────────────────
  {
    id: 9, name: '🔥 Amber Void', category: 'AI / Futuristic',
    accentRgb: '255,140,0',
    appBg: 'bg-[#080808]', panelBg: 'bg-[#111]/95', border: 'border-[#FF8C00]/55',
    textMain: 'text-orange-50', textAccent: 'text-[#FF8C00]', textHighlight: 'text-amber-400 font-black',
    button: 'bg-[#FF8C00] hover:bg-orange-400 text-black font-black',
    glow: 'shadow-[0_0_22px_rgba(255,140,0,0.55)]',
    previewAccent: '#ff8c00', previewBg: '#080808',
  },
  {
    id: 10, name: '🧪 Toxic Cyber', category: 'Neon / Colorful',
    accentRgb: '57,255,20',
    appBg: 'bg-gradient-to-br from-slate-950 via-[#050f05] to-slate-950',
    panelBg: 'bg-slate-950/95', border: 'border-[#39FF14]/35',
    textMain: 'text-slate-200', textAccent: 'text-[#39FF14]', textHighlight: 'text-[#39FF14] font-black font-mono',
    button: 'bg-[#39FF14]/15 hover:bg-[#39FF14]/30 text-[#39FF14] border border-[#39FF14]/50 font-mono',
    glow: 'shadow-[0_0_20px_rgba(57,255,20,0.4)]',
    previewAccent: '#39ff14', previewBg: '#020f02',
  },
  {
    id: 11, name: '🩸 Blood Protocol', category: 'AI / Futuristic',
    accentRgb: '200,0,0',
    appBg: 'bg-[#000000]', panelBg: 'bg-[#0a0000]/90', border: 'border-red-700/55',
    textMain: 'text-red-50', textAccent: 'text-red-500', textHighlight: 'text-red-300 font-bold',
    button: 'bg-red-950 hover:bg-red-900 text-red-200 border border-red-700/60',
    glow: 'shadow-[0_0_22px_rgba(200,0,0,0.5)]',
    previewAccent: '#c80000', previewBg: '#000000',
  },
  {
    id: 12, name: '🌌 Obsidian Stealth', category: 'Professional',
    accentRgb: '203,213,225',
    appBg: 'bg-[#000000]', panelBg: 'bg-white/[0.03]', border: 'border-white/[0.08]',
    textMain: 'text-slate-300', textAccent: 'text-slate-400', textHighlight: 'text-white font-bold',
    button: 'bg-white/[0.07] hover:bg-white/[0.14] text-slate-200 border border-white/[0.1]',
    glow: 'shadow-[0_0_14px_rgba(203,213,225,0.14)]',
    previewAccent: '#cbd5e1', previewBg: '#000000',
  },
  // ── 7 New Premium Themes ─────────────────────────────────────────────────────
  {
    id: 13, name: '🧠 Neural Link', category: 'AI / Futuristic',
    accentRgb: '139,92,246',
    appBg: 'bg-gradient-to-br from-[#0a001a] via-[#120033] to-[#001a1a]',
    panelBg: 'bg-[#0d0020]/95', border: 'border-violet-500/50',
    textMain: 'text-violet-100', textAccent: 'text-violet-400', textHighlight: 'text-cyan-300 font-bold',
    button: 'bg-violet-700 hover:bg-violet-600 text-white',
    glow: 'shadow-[0_0_28px_rgba(139,92,246,0.5)]',
    previewAccent: '#8b5cf6', previewBg: '#0a001a',
  },
  {
    id: 14, name: '🤖 Cyberdyne', category: 'AI / Futuristic',
    accentRgb: '220,38,38',
    appBg: 'bg-gradient-to-br from-[#0d0d0d] via-[#1a1a1a] to-[#0d0d0d]',
    panelBg: 'bg-[#111111]/95', border: 'border-red-600/60',
    textMain: 'text-slate-200', textAccent: 'text-red-500', textHighlight: 'text-red-300 font-black tracking-widest',
    button: 'bg-red-700 hover:bg-red-600 text-white font-black',
    glow: 'shadow-[0_0_24px_rgba(220,38,38,0.6)]',
    previewAccent: '#dc2626', previewBg: '#0d0d0d',
  },
  {
    id: 15, name: '⚛️ Quantum', category: 'AI / Futuristic',
    accentRgb: '212,175,55',
    appBg: 'bg-[#000000]',
    panelBg: 'bg-[#0a0900]/95', border: 'border-[#D4AF37]/50',
    textMain: 'text-[#f5e6c0]', textAccent: 'text-[#D4AF37]', textHighlight: 'text-white font-black',
    button: 'bg-[#D4AF37]/20 hover:bg-[#D4AF37]/40 text-[#D4AF37] border border-[#D4AF37]/60',
    glow: 'shadow-[0_0_28px_rgba(212,175,55,0.45)]',
    previewAccent: '#d4af37', previewBg: '#000000',
  },
  {
    id: 16, name: '🌿 Frosted Emerald', category: 'Digital / Glass',
    accentRgb: '52,211,153',
    appBg: 'bg-gradient-to-br from-[#001a12] via-[#00261a] to-[#001a12]',
    panelBg: 'bg-emerald-950/80', border: 'border-emerald-400/40',
    textMain: 'text-emerald-50', textAccent: 'text-emerald-400', textHighlight: 'text-teal-300 font-bold',
    button: 'bg-emerald-700/60 hover:bg-emerald-600 text-white border border-emerald-500/40',
    glow: 'shadow-[0_0_22px_rgba(52,211,153,0.4)]',
    previewAccent: '#34d399', previewBg: '#001a12',
  },
  {
    id: 17, name: '🌅 Neon Sunset', category: 'Neon / Colorful',
    accentRgb: '251,146,60',
    appBg: 'bg-gradient-to-br from-[#1a0020] via-[#1a0a00] to-[#000f1a]',
    panelBg: 'bg-[#120009]/90', border: 'border-orange-500/50',
    textMain: 'text-orange-50', textAccent: 'text-orange-400', textHighlight: 'text-pink-400 font-bold',
    button: 'bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-500 hover:to-pink-500 text-white',
    glow: 'shadow-[0_0_26px_rgba(251,146,60,0.5)]',
    previewAccent: '#fb923c', previewBg: '#1a0020',
  },
  {
    id: 18, name: '💜 Electric Pink', category: 'Neon / Colorful',
    accentRgb: '244,114,182',
    appBg: 'bg-gradient-to-br from-[#1a0015] via-black to-[#0a001a]',
    panelBg: 'bg-[#15000f]/95', border: 'border-pink-500/55',
    textMain: 'text-pink-50', textAccent: 'text-pink-400', textHighlight: 'text-white font-black',
    button: 'bg-pink-700 hover:bg-pink-600 text-white',
    glow: 'shadow-[0_0_26px_rgba(244,114,182,0.55)]',
    previewAccent: '#f472b6', previewBg: '#1a0015',
  },
  {
    id: 19, name: '🖥️ Classic Admin', category: 'Professional',
    accentRgb: '96,165,250',
    appBg: 'bg-gradient-to-b from-[#0f172a] to-[#020817]',
    panelBg: 'bg-[#0f172a]/95', border: 'border-blue-700/50',
    textMain: 'text-slate-100', textAccent: 'text-blue-400', textHighlight: 'text-white font-bold',
    button: 'bg-blue-700 hover:bg-blue-600 text-white',
    glow: 'shadow-[0_0_18px_rgba(96,165,250,0.35)]',
    previewAccent: '#60a5fa', previewBg: '#0f172a',
  },
];

export const THEME_CATEGORIES = ['All', 'AI / Futuristic', 'Digital / Glass', 'Neon / Colorful', 'Professional'] as const;
