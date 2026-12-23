import React, { useState } from 'react';
import { generateHarmonyPalette } from '../engine/colorHarmonies';

export default function PaletteModal({ onClose, onApplyBg, onApplyLayerColor }) {
  const [seed, setSeed] = useState('#00D4FF');
  const [mode, setMode] = useState('analogous');
  const swatches = generateHarmonyPalette(seed, mode);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Smart Color Harmonies</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="grid-2">
          <label className="field-label"><span>Seed Color</span><input type="color" value={seed} onChange={(e) => setSeed(e.target.value)} /></label>
          <label className="field-label"><span>Rule</span><select className="text-input" value={mode} onChange={(e) => setMode(e.target.value)}><option value="analogous">Analogous</option><option value="complementary">Complementary</option><option value="triadic">Triadic</option><option value="mono">Monochromatic</option></select></label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
          {swatches.map((hex) => (
            <div key={hex} style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)' }}>
              <div style={{ height: 54, background: hex }} />
              <div style={{ fontSize: 10, fontWeight: 700, textAlign: 'center', padding: 4 }}>{hex}</div>
              <div style={{ display: 'flex' }}>
                <button className="chip-btn" style={{ flex: 1, borderRadius: 0 }} onClick={() => onApplyBg(hex)}>BG</button>
                <button className="chip-btn" style={{ flex: 1, borderRadius: 0 }} onClick={() => onApplyLayerColor(hex)}>Layer</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
