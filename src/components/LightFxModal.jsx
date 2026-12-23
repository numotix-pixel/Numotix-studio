import React, { useEffect, useRef, useState } from 'react';

export default function LightFxModal({ canvasSize, onClose, onAddImageLayer }) {
  const [type, setType] = useState('bokeh');
  const [tint, setTint] = useState('#00D4FF');
  const [seed, setSeed] = useState(42);
  const pvRef = useRef(null);
  const rand = (i) => { const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return x - Math.floor(x); };
  const draw = (cv) => {
    const c = cv.getContext('2d'), w = cv.width, h = cv.height; c.clearRect(0, 0, w, h); c.save(); c.globalCompositeOperation = 'screen';
    if (type === 'bokeh') {
      for (let i = 0; i < 24; i++) {
        const x = rand(i * 3) * w, y = rand(i * 3 + 1) * h, r = (12 + rand(i * 3 + 2) * 42) * (w / 380);
        const col = i % 3 === 0 ? '#FDE68A' : i % 3 === 1 ? '#F59E0B' : tint;
        const g = c.createRadialGradient(x, y, r * 0.1, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
        c.globalAlpha = 0.35 + rand(i + 9) * 0.4; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
    } else if (type === 'flare') {
      const fy = h * 0.45, st = c.createLinearGradient(0, fy, w, fy); st.addColorStop(0, 'rgba(0,0,0,0)'); st.addColorStop(0.5, tint); st.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = st; c.fillRect(0, fy - h * 0.04, w, h * 0.08);
      const core = c.createRadialGradient(w / 2, fy, 0, w / 2, fy, Math.min(w, h) * 0.4); core.addColorStop(0, '#FFF'); core.addColorStop(0.3, tint); core.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = core; c.fillRect(0, 0, w, h);
    } else {
      for (let i = 0; i < 60; i++) { const x = rand(i * 5) * w, y = rand(i * 5 + 1) * h, sz = (1.5 + rand(i * 5 + 2) * 5) * (w / 380); c.fillStyle = i % 4 === 0 ? tint : '#FFF'; c.beginPath(); c.arc(x, y, sz, 0, Math.PI * 2); c.fill(); }
    }
    c.restore();
  };
  useEffect(() => { if (pvRef.current) draw(pvRef.current); }, [type, tint, seed]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Bokeh & Light Leaks</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={380} height={200} /></div>
        <div className="grid-3">{[['bokeh', 'Gold Bokeh'], ['flare', 'Cyan Flare'], ['sparkle', 'Sparkle Dust']].map(([id, lbl]) => <button key={id} className={`chip-btn ${type === id ? 'active' : ''}`} onClick={() => setType(id)}>{lbl}</button>)}</div>
        <label className="field-label"><span>Light Tint</span><input type="color" value={tint} onChange={(e) => setTint(e.target.value)} /></label>
        <div className="grid-2">
          <button className="btn-secondary" onClick={() => setSeed(Math.floor(Math.random() * 9999))}>Shuffle</button>
          <button className="btn-primary" onClick={() => { const off = document.createElement('canvas'); off.width = canvasSize.width; off.height = canvasSize.height; draw(off); onAddImageLayer(off.toDataURL('image/png'), `Light FX (${type})`, off.width, off.height, 'screen'); onClose(); }}>Add Light Layer</button>
        </div>
      </div>
    </div>
  );
}
