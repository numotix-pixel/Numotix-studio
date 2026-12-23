import React, { useState } from 'react';
import { DUOTONE_PRESETS } from '../constants/presets';
import { applyDuotone } from '../engine/pixelFx';

export default function DuotoneModal({ targetLayer, imageCache, onClose, onApplyDataUrl }) {
  const [dark, setDark] = useState('#060B18');
  const [light, setLight] = useState('#00D4FF');
  const apply = () => {
    const img = targetLayer ? imageCache.get(targetLayer.src) : null;
    if (!img) return;
    onApplyDataUrl(targetLayer.id, applyDuotone(img, dark, light).toDataURL('image/png'));
    onClose();
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Duotone & Gradient Map Studio</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="grid-3">
          {DUOTONE_PRESETS.map((p) => (
            <button key={p.name} className="chip-btn" style={{ background: `linear-gradient(135deg, ${p.dark}, ${p.light})` }} onClick={() => { setDark(p.dark); setLight(p.light); }}>{p.name}</button>
          ))}
        </div>
        <div className="grid-2">
          <label className="field-label"><span>Shadows</span><input type="color" value={dark} onChange={(e) => setDark(e.target.value)} /></label>
          <label className="field-label"><span>Highlights</span><input type="color" value={light} onChange={(e) => setLight(e.target.value)} /></label>
        </div>
        <button className="btn-primary" disabled={!targetLayer} onClick={apply}>Apply Duotone</button>
      </div>
    </div>
  );
}
