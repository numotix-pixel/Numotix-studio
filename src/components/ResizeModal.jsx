import React, { useState } from 'react';
import { SIZE_PRESETS } from '../constants/presets';

export default function ResizeModal({ canvas, onClose, onResize }) {
  const [w, setW] = useState(canvas.width);
  const [h, setH] = useState(canvas.height);
  const [autoFit, setAutoFit] = useState(true);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Smart Canvas Resizer — 12 Presets</span><button className="icon-close" onClick={onClose}>×</button></div>
        <label className="toggle-row"><span>Auto-Scale & Re-Center Layers</span><input type="checkbox" checked={autoFit} onChange={(e) => setAutoFit(e.target.checked)} /></label>
        <div className="grid-3">{SIZE_PRESETS.map((p) => <button key={p.name} className="chip-btn" onClick={() => { onResize(p.w, p.h, autoFit); onClose(); }}><div>{p.name}</div><div style={{ fontSize: 9.5, color: '#94A3B8' }}>{p.w} × {p.h}</div></button>)}</div>
        <div className="grid-2"><label className="field-label"><span>Width</span><input type="number" className="text-input" value={w} onChange={(e) => setW(Number(e.target.value))} /></label><label className="field-label"><span>Height</span><input type="number" className="text-input" value={h} onChange={(e) => setH(Number(e.target.value))} /></label></div>
        <button className="btn-primary" onClick={() => { onResize(w, h, autoFit); onClose(); }}>Apply Custom Size</button>
      </div>
    </div>
  );
}
