import React, { useEffect, useRef, useState } from 'react';
import { removeBackgroundBorderBfs } from '../engine/pixelFx';

export default function RemoveBgModal({ targetLayer, imageCache, onClose, onApplyDataUrl }) {
  const [tol, setTol] = useState(34);
  const [feather, setFeather] = useState(18);
  const pvRef = useRef(null);

  useEffect(() => {
    const pv = pvRef.current; if (!pv) return;
    const pc = pv.getContext('2d'); pc.clearRect(0, 0, pv.width, pv.height);
    const img = targetLayer ? imageCache.get(targetLayer.src) : null;
    if (!img) { pc.fillStyle = '#94A3B8'; pc.textAlign = 'center'; pc.font = '600 13px Inter'; pc.fillText('Select or upload a photo first', pv.width / 2, pv.height / 2); return; }
    const tmp = document.createElement('canvas');
    const sc = Math.min(pv.width / img.naturalWidth, pv.height / img.naturalHeight);
    tmp.width = Math.max(20, Math.round(img.naturalWidth * sc)); tmp.height = Math.max(20, Math.round(img.naturalHeight * sc));
    tmp.getContext('2d').drawImage(img, 0, 0, tmp.width, tmp.height);
    const res = removeBackgroundBorderBfs(tmp, tol, feather);
    pc.drawImage(res, Math.round((pv.width - res.width) / 2), Math.round((pv.height - res.height) / 2));
  }, [targetLayer, imageCache, tol, feather]);

  const apply = () => {
    const img = targetLayer ? imageCache.get(targetLayer.src) : null;
    if (!img) return;
    onApplyDataUrl(targetLayer.id, removeBackgroundBorderBfs(img, tol, feather).toDataURL('image/png'));
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Remove Background Studio (Anti-Leak BFS)</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={360} height={220} /></div>
        <div className="grid-2">
          <label className="field-label"><span>Tolerance ({tol})</span><input type="range" min="5" max="90" value={tol} onChange={(e) => setTol(Number(e.target.value))} /></label>
          <label className="field-label"><span>Edge Feather ({feather})</span><input type="range" min="0" max="40" value={feather} onChange={(e) => setFeather(Number(e.target.value))} /></label>
        </div>
        <button className="btn-primary" disabled={!targetLayer} onClick={apply}>Remove Background</button>
      </div>
    </div>
  );
}
