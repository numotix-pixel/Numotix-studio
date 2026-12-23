import React, { useEffect, useRef, useState } from 'react';

export default function TextFxModal({ onClose, onAddImageLayer }) {
  const [style, setStyle] = useState('neon');
  const [text, setText] = useState('NUMOTIX PRO');
  const [c1, setC1] = useState('#00D4FF');
  const [c2, setC2] = useState('#4F46E5');
  const pvRef = useRef(null);
  const draw = (cv) => {
    const c = cv.getContext('2d'), { width: w, height: h } = cv, sc = w / 420, fs = Math.round(52 * sc);
    c.clearRect(0, 0, w, h); c.save(); c.font = `900 ${fs}px Inter, Cairo`; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (style === 'neon') { c.shadowColor = c1; c.shadowBlur = 32 * sc; c.strokeStyle = c1; c.lineWidth = 4 * sc; c.strokeText(text, w / 2, h / 2); c.shadowColor = c2; c.shadowBlur = 18 * sc; c.fillStyle = '#FFFFFF'; c.fillText(text, w / 2, h / 2); }
    else if (style === 'gold3d') { for (let i = 10; i >= 1; i--) { c.fillStyle = i % 2 === 0 ? '#78350F' : '#92400E'; c.fillText(text, w / 2 + i * 1.1 * sc, h / 2 + i * 1.3 * sc); } const g = c.createLinearGradient(0, h / 2 - fs / 2, 0, h / 2 + fs / 2); g.addColorStop(0, '#FEF3C7'); g.addColorStop(0.5, '#F59E0B'); g.addColorStop(1, '#FDE68A'); c.fillStyle = g; c.fillText(text, w / 2, h / 2); }
    else if (style === 'shadow') { for (let i = 18; i >= 1; i--) { c.fillStyle = c2; c.globalAlpha = 0.08 + (1 - i / 18) * 0.4; c.fillText(text, w / 2 + i * 1.2 * sc, h / 2 + i * 1.2 * sc); } c.globalAlpha = 1; c.fillStyle = c1; c.fillText(text, w / 2, h / 2); }
    else { const chars = Array.from(text), r = 185 * sc, spread = 0.9; c.fillStyle = c1; c.strokeStyle = '#FFF'; c.lineWidth = 2 * sc; c.translate(w / 2, h / 2 + r * 0.78); const step = chars.length > 1 ? spread / (chars.length - 1) : 0; chars.forEach((ch, idx) => { c.save(); c.rotate(-spread / 2 + idx * step); c.strokeText(ch, 0, -r); c.fillText(ch, 0, -r); c.restore(); }); }
    c.restore();
  };
  useEffect(() => { if (pvRef.current) draw(pvRef.current); });
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">3D, Neon & Curved Typography</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={420} height={170} /></div>
        <div className="grid-4">{[['neon', 'Neon'], ['gold3d', '3D Gold'], ['shadow', 'Shadow'], ['arc', 'Arc']].map(([id, lbl]) => <button key={id} className={`chip-btn ${style === id ? 'active' : ''}`} onClick={() => setStyle(id)}>{lbl}</button>)}</div>
        <label className="field-label"><span>Headline</span><input className="text-input" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <div className="grid-2"><label className="field-label"><span>Primary</span><input type="color" value={c1} onChange={(e) => setC1(e.target.value)} /></label><label className="field-label"><span>Accent</span><input type="color" value={c2} onChange={(e) => setC2(e.target.value)} /></label></div>
        <button className="btn-primary" onClick={() => { const off = document.createElement('canvas'); off.width = 1260; off.height = 510; draw(off); onAddImageLayer(off.toDataURL('image/png'), `3D Text (${style})`, 700, 283); onClose(); }}>Add Text Layer</button>
      </div>
    </div>
  );
}
