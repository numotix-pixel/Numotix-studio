export function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s * 100, l * 100];
}

export function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

export function generateHarmonyPalette(seed, mode = 'analogous') {
  const [h, s, l] = hexToHsl(seed);
  if (mode === 'complementary') return [hslToHex(h, s, Math.max(14, l - 26)), seed.toUpperCase(), hslToHex(h, Math.max(15, s - 25), Math.min(92, l + 24)), hslToHex(h + 180, s, l), hslToHex(h + 180, s, Math.max(16, l - 22))];
  if (mode === 'triadic') return [seed.toUpperCase(), hslToHex(h + 120, s, l), hslToHex(h + 240, s, l), hslToHex(h, s * 0.4, 14), hslToHex(h, s * 0.25, 94)];
  if (mode === 'mono') return [hslToHex(h, s, 12), hslToHex(h, s, 28), seed.toUpperCase(), hslToHex(h, Math.max(15, s - 15), 72), hslToHex(h, Math.max(10, s - 30), 92)];
  return [hslToHex(h - 32, s, l), hslToHex(h - 16, s, l), seed.toUpperCase(), hslToHex(h + 18, s, l), hslToHex(h + 36, s, Math.max(18, l - 16))];
}
