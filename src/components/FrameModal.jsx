import React, { useEffect, useRef, useState } from 'react';

export default function FrameModal({ canvasSize, onClose, onAddImageLayer }) {
  const [type, setType] = useState('polaroid');
  const [cap, setCap] = useState('NUMOTIX STUDIO · 2026');
  const pvRef = useRef(null);
  const draw = (cv) => {
    const c = cv.getContext('2d'), w = cv.width, h = cv.height, sc = w / 280; c.clearRect(0, 0, w, h);
    if (type === 'polaroid') {
      const p = 18 * sc, bot = 54 * sc; c.fillStyle = '#F8FAFC';
      c.fillRect(0, 0, w, p); c.fillRect(0, 0, p, h); c.fillRect(w - p, 0, p, h); c.fillRect(0, h - bot, w, bot);
      c.fillStyle = '#1E293B'; c.font = `700 ${Math.round(13 * sc)}px Playfair Display, Cairo`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(cap, w / 2, h - bot / 2);
    } else if (type === 'film') {
      const b = 24 * sc; c.fillStyle = '#09090B'; c.fillRect(0, 0, w, b); c.fillRect(0, h - b, w, b);
      c.fillStyle = '#F8FAFC'; for (let x = 14 * sc; x < w - 14 * sc; x += 24 * sc) { c.fillRect(x, 6 * sc, 12 * sc, 12 * sc); c.fillRect(x, h - 18 * sc, 12 * sc, 12 * sc); }
    } else {
      c.shadowColor = '#00D4FF'; c.shadowBlur = 18 * sc; c.strokeStyle = '#00D4FF'; c.lineWidth = 6 * sc; c.strokeRect(10 * sc, 10 * sc, w - 20 * sc, h - 20 * sc);
    }
  };
  useEffect(() => { if (pvRef.current) draw(pvRef.current); }, [type, cap]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Polaroid & Film Frames</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={280} height={220} /></div>
        <div className="grid-3">{[['polaroid', 'Polaroid'], ['film', '35mm Film'], ['neon', 'Neon Frame']].map(([id, lbl]) => <button key={id} className={`chip-btn ${type === id ? 'active' : ''}`} onClick={() => setType(id)}>{lbl}</button>)}</div>
        <label className="field-label"><span>Caption</span><input className="text-input" value={cap} onChange={(e) => setCap(e.target.value)} /></label>
        <button className="btn-primary" onClick={() => { const off = document.createElement('canvas'); off.width = canvasSize.width; off.height = canvasSize.height; draw(off); onAddImageLayer(off.toDataURL('image/png'), `Frame (${type})`, off.width, off.height); onClose(); }}>Add Frame Overlay</button>
      </div>
    </div>
  );
}
