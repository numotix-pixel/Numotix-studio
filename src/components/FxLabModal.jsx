import React, { useEffect, useRef, useState } from 'react';
import { applyPixelFx } from '../engine/pixelFx';

const FX = [['chromatic', 'RGB Shift'], ['glitch', 'Cyber Glitch'], ['pixel', 'Pixel Art'], ['halftone', 'Halftone'], ['emboss', '3D Emboss'], ['posterize', 'Posterize'], ['solarize', 'Solarize'], ['invert', 'Negative']];

export default function FxLabModal({ targetLayer, imageCache, onClose, onApplyDataUrl }) {
  const [fx, setFx] = useState('chromatic');
  const [amt, setAmt] = useState(45);
  const pvRef = useRef(null);
  useEffect(() => {
    const pv = pvRef.current; if (!pv) return;
    const pctx = pv.getContext('2d'); pctx.clearRect(0, 0, pv.width, pv.height);
    const img = targetLayer ? imageCache.get(targetLayer.src) : null;
    if (!img) { pctx.fillStyle = '#94A3B8'; pctx.font = '600 13px Inter'; pctx.textAlign = 'center'; pctx.fillText('Upload or select a photo first', pv.width / 2, pv.height / 2); return; }
    const tmp = document.createElement('canvas');
    const sc = Math.min(pv.width / img.naturalWidth, pv.height / img.naturalHeight);
    tmp.width = Math.max(16, Math.round(img.naturalWidth * sc)); tmp.height = Math.max(16, Math.round(img.naturalHeight * sc));
    tmp.getContext('2d').drawImage(img, 0, 0, tmp.width, tmp.height);
    const out = applyPixelFx(tmp, fx, amt);
    pctx.drawImage(out, Math.round((pv.width - out.width) / 2), Math.round((pv.height - out.height) / 2));
  }, [targetLayer, imageCache, fx, amt]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">FX Lab — Glitch, RGB & Pixel Art</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={360} height={210} /></div>
        <div className="grid-4">{FX.map(([id, lbl]) => <button key={id} className={`chip-btn ${fx === id ? 'active' : ''}`} onClick={() => setFx(id)}>{lbl}</button>)}</div>
        <label className="field-label"><span>Intensity ({amt}%)</span><input type="range" min="5" max="100" value={amt} onChange={(e) => setAmt(Number(e.target.value))} /></label>
        <button className="btn-primary" disabled={!targetLayer} onClick={() => { const img = imageCache.get(targetLayer.src); if (img) { onApplyDataUrl(targetLayer.id, applyPixelFx(img, fx, amt).toDataURL('image/png')); onClose(); } }}>Apply Effect</button>
      </div>
    </div>
  );
}
