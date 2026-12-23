import React from 'react';

export const HUB_STUDIOS = [
  { id: 'removebg', badge: 'AI', title: 'Remove Background', sub: 'Anti-leak border cutout & feather' },
  { id: 'lut', badge: 'Grade', title: 'Cinematic LUTs', sub: '8 film & commercial color grades' },
  { id: 'duotone', badge: 'Tone', title: 'Duotone Map', sub: 'Two-tone editorial color mapping' },
  { id: 'pattern', badge: 'BG', title: 'Seamless Patterns', sub: 'Geometric & textured backdrops' },
  { id: 'mesh', badge: 'BG', title: 'Mesh & Aurora BG', sub: '4-stop luxury mesh gradients & grain' },
  { id: 'fx', badge: 'Pixel', title: 'FX Lab (Glitch & RGB)', sub: 'Chromatic, pixel art, halftone, emboss' },
  { id: 'charts', badge: 'Data', title: 'Smart Charts', sub: 'Bar, donut & line transparent PNGs' },
  { id: 'barcode', badge: 'Print', title: 'Code-128 Barcode', sub: 'Scannable packaging barcodes' },
  { id: 'qr', badge: 'Scan', title: 'Styled QR Designer', sub: 'Rounded dots scannable QR codes' },
  { id: 'textfx', badge: '3D', title: '3D & Neon Text FX', sub: 'Gold 3D, neon glow & curved arc' },
  { id: 'light', badge: 'FX', title: 'Bokeh & Light Leaks', sub: 'Lens flares, bokeh & sparkles' },
  { id: 'mockup', badge: '3D', title: 'Smart Mockups 3D', sub: 'Phone, laptop & gallery frame' },
  { id: 'badge', badge: 'Promo', title: 'Promo Badges', sub: 'Sale seals, ribbons & glass tags' },
  { id: 'frame', badge: 'Art', title: 'Polaroid & Frames', sub: 'Polaroid, 35mm film & museum mat' },
  { id: 'templates', badge: 'Fast', title: 'Ad Templates', sub: '1-click editable social templates' },
  { id: 'watermark', badge: 'Protect', title: 'Watermark Studio', sub: 'Tiled or corner brand watermark' },
  { id: 'palette', badge: 'Color', title: 'Color Harmonies', sub: 'Pro schemes & instant apply' },
  { id: 'resize', badge: 'Sizes', title: 'Smart Size Presets', sub: '12 social, print & HD sizes' },
  { id: 'export', badge: 'HD', title: 'HD Retina Export', sub: '1x/2x/3x PNG, JPG & WebP' },
];

export default function StudiosHubModal({ onClose, onSelect, onStampLogo }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ width: 'min(720px, 95vw)' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">NUMOTIX V6.0 Pro Studios Hub ({HUB_STUDIOS.length + 1} Tools)</span>
          <button className="icon-close" onClick={onClose}>×</button>
        </div>
        <div className="hub-grid">
          {HUB_STUDIOS.map((s) => (
            <button key={s.id} className="hub-card" onClick={() => onSelect(s.id)}>
              <span className="hub-badge">{s.badge}</span>
              <span className="hub-title">{s.title}</span>
              <span className="hub-sub">{s.sub}</span>
            </button>
          ))}
          <button className="hub-card" onClick={() => { onStampLogo(); onClose(); }}>
            <span className="hub-badge">Brand</span>
            <span className="hub-title">Stamp NUMOTIX Logo</span>
            <span className="hub-sub">1-click transparent official logo</span>
          </button>
        </div>
      </div>
    </div>
  );
}
