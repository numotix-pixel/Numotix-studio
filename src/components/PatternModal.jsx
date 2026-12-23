import React, { useEffect, useRef, useState } from 'react';

export default function PatternModal({ canvasSize, onClose, onAddImageLayer }) {
  const [pat, setPat] = useState('dots');
  const [fg, setFg] = useState('#00D4FF');
  const [bg, setBg] = useState('#0A0E18');
  const [size, setSize] = useState(40);
  const pvRef = useRef(null);

  const drawPat = (cv) => {
    const c = cv.getContext('2d'), w = cv.width, h = cv.height;
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.fillStyle = fg; c.strokeStyle = fg; c.lineWidth = Math.max(1.5, size * 0.06);
    for (let y = 0; y < h + size; y += size) {
      for (let x = 0; x < w + size; x += size) {
        if (pat === 'dots') { c.beginPath(); c.arc(x, y, size * 0.16, 0, Math.PI * 2); c.fill(); }
        else if (pat === 'grid') { c.strokeRect(x, y, size, size); }
        else if (pat === 'stripes') { c.beginPath(); c.moveTo(x, y + size); c.lineTo(x + size, y); c.stroke(); }
        else { c.beginPath(); c.moveTo(x, y + size * 0.5); c.lineTo(x + size * 0.5, y); c.lineTo(x + size, y + size * 0.5); c.stroke(); }
      }
    }
  };
  useEffect(() => { if (pvRef.current) drawPat(pvRef.current); }, [pat, fg, bg, size]);

  const add = () => {
    const off = document.createElement('canvas'); off.width = canvasSize.width; off.height = canvasSize.height;
    drawPat(off);
    onAddImageLayer(off.toDataURL('image/png'), `Pattern (${pat})`, off.width, off.height);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Seamless Pattern Generator</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={360} height={180} /></div>
        <div className="grid-4">
          {[['dots', 'Dots'], ['grid', 'Grid'], ['stripes', 'Stripes'], ['chevron', 'Chevron']].map(([id, lbl]) => (
            <button key={id} className={`chip-btn ${pat === id ? 'active' : ''}`} onClick={() => setPat(id)}>{lbl}</button>
          ))}
        </div>
        <div className="grid-2">
          <label className="field-label"><span>Pattern</span><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} /></label>
          <label className="field-label"><span>Background</span><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></label>
        </div>
        <label className="field-label"><span>Spacing ({size}px)</span><input type="range" min="18" max="96" value={size} onChange={(e) => setSize(Number(e.target.value))} /></label>
        <button className="btn-primary" onClick={add}>Add Pattern Layer</button>
      </div>
    </div>
  );
}
