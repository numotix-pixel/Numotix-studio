export const WORKSPACES = [
  { id: 'pixelforge', badge: 'Nx', label: 'PixelForge' },
  { id: 'vectorcore', badge: 'Vx', label: 'VectorCore' },
  { id: 'luminalab', badge: 'Lx', label: 'LuminaLab' },
];

export const BLEND_MODES = [
  'source-over', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'hard-light', 'soft-light', 'difference',
];

export const SIZE_PRESETS = [
  { name: 'Instagram Post', w: 1080, h: 1080 },
  { name: 'Reels / TikTok', w: 1080, h: 1920 },
  { name: 'IG Portrait 4:5', w: 1080, h: 1350 },
  { name: 'YouTube Thumb', w: 1280, h: 720 },
  { name: 'X Banner', w: 1500, h: 500 },
  { name: 'LinkedIn Cover', w: 1584, h: 396 },
  { name: 'Facebook Cover', w: 820, h: 312 },
  { name: 'A4 Print Port.', w: 1240, h: 1754 },
  { name: 'A4 Landscape', w: 1754, h: 1240 },
  { name: 'Business Card', w: 1050, h: 600 },
  { name: 'Brand Logo', w: 1024, h: 1024 },
  { name: 'Full HD 16:9', w: 1920, h: 1080 },
];

export const MESH_PRESETS = [
  { name: 'NUMOTIX', colors: ['#060A14', '#00D4FF', '#3B82F6', '#7C3AED'] },
  { name: 'Aurora', colors: ['#041118', '#10B981', '#06B6D4', '#6366F1'] },
  { name: 'Sunset', colors: ['#1A0B18', '#F97316', '#EC4899', '#8B5CF6'] },
  { name: 'Gold Noir', colors: ['#0B0A08', '#F59E0B', '#D97706', '#78350F'] },
  { name: 'Rose Ice', colors: ['#110B17', '#F43F5E', '#A855F7', '#38BDF8'] },
  { name: 'Tokyo', colors: ['#090616', '#EC4899', '#00F5D4', '#3A86FF'] },
  { name: 'Emerald', colors: ['#05140E', '#34D399', '#059669', '#0EA5E9'] },
  { name: 'Obsidian', colors: ['#05070B', '#334155', '#0EA5E9', '#1E293B'] },
];

export const LUT_PRESETS = [
  { id: 'teal-orange', name: 'Teal & Orange', b: 104, c: 122, s: 124, h: -6, w: 14 },
  { id: 'cinema-noir', name: 'Cinema Noir', b: 96, c: 142, s: 12, h: 0, w: 8 },
  { id: 'golden-hour', name: 'Golden Hour', b: 108, c: 112, s: 128, h: 4, w: 32 },
  { id: 'cyber-neon', name: 'Cyber Neon', b: 102, c: 132, s: 155, h: -18, w: 0 },
  { id: 'vintage-kodak', name: 'Vintage Film', b: 106, c: 108, s: 92, h: 6, w: 28 },
  { id: 'arctic-blue', name: 'Arctic Ice', b: 110, c: 116, s: 88, h: 16, w: 0 },
  { id: 'luxury-matte', name: 'Luxury Matte', b: 98, c: 96, s: 84, h: 0, w: 12 },
  { id: 'vivid-pop', name: 'Commercial Pop', b: 106, c: 126, s: 138, h: 0, w: 4 },
];

export const DUOTONE_PRESETS = [
  { name: 'NUMOTIX Cyan', dark: '#060B18', light: '#00D4FF' },
  { name: 'Sunset Pop', dark: '#2D0A31', light: '#FF7B54' },
  { name: 'Emerald Noir', dark: '#041E17', light: '#34D399' },
  { name: 'Royal Gold', dark: '#111014', light: '#F59E0B' },
  { name: 'Rose Berry', dark: '#22061E', light: '#F43F5E' },
  { name: 'Classic Mono', dark: '#09090B', light: '#F4F4F5' },
];

export const CHART_PALETTES = {
  cyan: ['#00D4FF', '#3B82F6', '#6366F1', '#2DD4BF', '#38BDF8', '#818CF8'],
  gold: ['#F59E0B', '#FBBF24', '#D97706', '#FCD34D', '#B45309', '#FDE68A'],
  emerald: ['#10B981', '#34D399', '#059669', '#06B6D4', '#6EE7B7', '#14B8A6'],
  sunset: ['#F43F5E', '#FB923C', '#EC4899', '#A855F7', '#F97316', '#E879F9'],
};

export const INITIAL_LAYERS = [
  {
    id: 'shp_orb', type: 'shape', shape: 'circle', name: 'Ambient Orb',
    x: 540, y: 540, w: 620, h: 620, fill: '#F59E0B', stroke: 'transparent', strokeWidth: 0,
    radius: 0, rotation: 0, opacity: 0.14, blendMode: 'screen', visible: true, locked: false,
  },
  {
    id: 'txt_badge', type: 'text', name: 'Studio Badge', text: 'NUMOTIX STUDIO',
    x: 540, y: 315, w: 360, h: 56, fontSize: 22, fontFamily: 'Inter', fontWeight: '800',
    color: '#F59E0B', align: 'center', rotation: 0, opacity: 0.95, shadow: false,
    italic: false, underline: false, uppercase: false, blendMode: 'source-over', visible: true, locked: false,
  },
  {
    id: 'txt_hero', type: 'text', name: 'Headline', text: 'ENGINEER\nTHE FUTURE.',
    x: 540, y: 525, w: 860, h: 240, fontSize: 108, fontFamily: 'Inter', fontWeight: '900',
    color: '#FFFFFF', align: 'center', rotation: 0, opacity: 1, shadow: true,
    italic: false, underline: false, uppercase: false, blendMode: 'source-over', visible: true, locked: false,
  },
  {
    id: 'txt_sub', type: 'text', name: 'Subtitle', text: 'Pixel + Vector + Layout · 100% Free & Private',
    x: 540, y: 725, w: 780, h: 52, fontSize: 28, fontFamily: 'Inter', fontWeight: '500',
    color: '#94A3B8', align: 'center', rotation: 0, opacity: 0.9, shadow: false,
    italic: false, underline: false, uppercase: false, blendMode: 'source-over', visible: true, locked: false,
  },
];
