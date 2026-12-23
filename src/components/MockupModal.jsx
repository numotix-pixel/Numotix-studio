import React, { useEffect, useRef, useState } from 'react';
import { drawScene } from '../engine/canvasRenderer';

export default function MockupModal({ state, imageCache, onClose }) {
  const [type, setType] = useState('phone');
  const [bg1, setBg1] = useState('#0B1120');
  const [bg2, setBg2] = useState('#1E293B');
  const pvRef = useRef(null);
  const draw = (cv) => {
    const c = cv.getContext('2d'), { width: w, height: h } = cv;
    const d = document.createElement('canvas'); d.width = state.canvas.width; d.height = state.canvas.height;
    drawScene(d.getContext('2d'), state, imageCache, false, 1);
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, bg1); g.addColorStop(1, bg2); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const sc = w / 440; c.save();
    if (type === 'phone') {
      const pw = 128 * sc, ph = 236 * sc, px = (w - pw) / 2, py = (h - ph) / 2;
      c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 24 * sc; c.fillStyle = '#0F172A'; c.beginPath(); c.roundRect(px, py, pw, ph, 22 * sc); c.fill(); c.shadowBlur = 0;
      const p = 7 * sc; c.save(); c.beginPath(); c.roundRect(px + p, py + p, pw - p * 2, ph - p * 2, 16 * sc); c.clip();
      const sw = pw - p * 2, sh = ph - p * 2, r = Math.max(sw / d.width, sh / d.height);
      c.drawImage(d, px + p + (sw - d.width * r) / 2, py + p + (sh - d.height * r) / 2, d.width * r, d.height * r); c.restore();
    } else if (type === 'laptop') {
      const lw = 286 * sc, lh = 178 * sc, lx = (w - lw) / 2, ly = (h - lh) / 2 - 10 * sc;
      c.fillStyle = '#111827'; c.beginPath(); c.roundRect(lx, ly, lw, lh, 10 * sc); c.fill();
      const p = 9 * sc; c.save(); c.beginPath(); c.roundRect(lx + p, ly + p, lw - p * 2, lh - p * 2, 4 * sc); c.clip();
      const sw = lw - p * 2, sh = lh - p * 2, r = Math.max(sw / d.width, sh / d.height);
      c.drawImage(d, lx + p + (sw - d.width * r) / 2, ly + p + (sh - d.height * r) / 2, d.width * r, d.height * r); c.restore();
      c.fillStyle = '#94A3B8'; c.fillRect((w - 340 * sc) / 2, ly + lh, 340 * sc, 10 * sc);
    } else {
      const fw = 200 * sc, fh = 226 * sc, fx = (w - fw) / 2, fy = (h - fh) / 2;
      c.fillStyle = '#18181B'; c.fillRect(fx, fy, fw, fh); c.fillStyle = '#F8FAFC'; c.fillRect(fx + 10 * sc, fy + 10 * sc, fw - 20 * sc, fh - 20 * sc);
      const m = 18 * sc, sw = fw - m * 2, sh = fh - m * 2, r = Math.max(sw / d.width, sh / d.height);
      c.save(); c.beginPath(); c.rect(fx + m, fy + m, sw, sh); c.clip(); c.drawImage(d, fx + m + (sw - d.width * r) / 2, fy + m + (sh - d.height * r) / 2, d.width * r, d.height * r); c.restore();
    }
    c.restore();
  };
  useEffect(() => { if (pvRef.current) draw(pvRef.current); });
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Smart Mockups 3D</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={440} height={270} /></div>
        <div className="grid-3">{[['phone', 'Smartphone'], ['laptop', 'Laptop'], ['frame', 'Gallery Frame']].map(([id, lbl]) => <button key={id} className={`chip-btn ${type === id ? 'active' : ''}`} onClick={() => setType(id)}>{lbl}</button>)}</div>
        <div className="grid-2"><label className="field-label"><span>Backdrop 1</span><input type="color" value={bg1} onChange={(e) => setBg1(e.target.value)} /></label><label className="field-label"><span>Backdrop 2</span><input type="color" value={bg2} onChange={(e) => setBg2(e.target.value)} /></label></div>
        <button className="btn-primary" onClick={() => { const off = document.createElement('canvas'); off.width = 1760; off.height = 1120; draw(off); const a = document.createElement('a'); a.href = off.toDataURL('image/png'); a.download = `numotix-mockup-${type}.png`; a.click(); }}>Download HD Mockup</button>
      </div>
    </div>
  );
}
