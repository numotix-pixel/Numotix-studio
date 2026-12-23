import React from 'react';
import { LUT_PRESETS } from '../constants/presets';

export default function LutModal({ targetLayer, onClose, onApplyLut }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Cinematic Color Grading LUTs</span><button className="icon-close" onClick={onClose}>×</button></div>
        {!targetLayer && <div style={{ fontSize: 12, color: '#94A3B8' }}>Upload or select a photo layer first.</div>}
        <div className="grid-2">
          {LUT_PRESETS.map((lut) => (
            <button key={lut.id} className="hub-card" disabled={!targetLayer} onClick={() => { onApplyLut(lut); onClose(); }}>
              <span className="hub-title">{lut.name}</span>
              <span className="hub-sub">C:{lut.c}% · S:{lut.s}% · W:{lut.w}%</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
