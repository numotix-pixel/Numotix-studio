import React, { useEffect, useRef, useState } from 'react';

export default function BadgeModal({ onClose, onAddImageLayer }) {
  const [shape, setShape] = useState('pill');
  const [mainTxt, setMainTxt] = useState('50% OFF');
  const [subTxt, setSubTxt] = useState('LIMITED OFFER');
  const [c1, setC1] = useState('#00D4FF');
  const [c2, setC2] = useState('#05101A');
  const pvRef = useRef(null);
  const draw = (cv) => {
    const c = cv.getContext('2d'), { width: w, height: h } = cv, sc = w / 320; c.clearRect(0, 0, w, h); c.save();
    if (shape === 'pill') { c.fillStyle = c1; c.beginPath(); c.roundRect((w - 260 * sc) / 2, (h - 84 * sc) / 2, 260 * sc, 84 * sc, 42 * sc); c.fill(); }
    else { const cx = w / 2, cy = h / 2; c.fillStyle = c1; c.beginPath(); for (let i = 0; i < 32; i++) { const r = i % 2 === 0 ? 76 * sc : 62 * sc, a = (i * Math.PI) / 16; i === 0 ? c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.closePath(); c.fill(); }
    c.fillStyle = c2; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${Math.round(28 * sc)}px Inter, Cairo`; c.fillText(mainTxt, w / 2, subTxt ? h / 2 - 9 * sc : h / 2);
    if (subTxt) { c.font = `700 ${Math.round(11 * sc)}px Inter, Cairo`; c.fillText(subTxt, w / 2, h / 2 + 18 * sc); }
    c.restore();
  };
  useEffect(() => { if (pvRef.current) draw(pvRef.current); });
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Promo & Brand Badges</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={320} height={180} /></div>
        <div className="grid-2"><button className={`chip-btn ${shape === 'pill' ? 'active' : ''}`} onClick={() => setShape('pill')}>Neon Pill</button><button className={`chip-btn ${shape === 'star' ? 'active' : ''}`} onClick={() => setShape('star')}>Sale Starburst</button></div>
        <div className="grid-2"><label className="field-label"><span>Main Text</span><input className="text-input" value={mainTxt} onChange={(e) => setMainTxt(e.target.value)} /></label><label className="field-label"><span>Sub Text</span><input className="text-input" value={subTxt} onChange={(e) => setSubTxt(e.target.value)} /></label></div>
        <div className="grid-2"><label className="field-label"><span>Primary</span><input type="color" value={c1} onChange={(e) => setC1(e.target.value)} /></label><label className="field-label"><span>Text</span><input type="color" value={c2} onChange={(e) => setC2(e.target.value)} /></label></div>
        <button className="btn-primary" onClick={() => { const off = document.createElement('canvas'); off.width = 960; off.height = 540; draw(off); onAddImageLayer(off.toDataURL('image/png'), 'Promo Badge', 520, 292); onClose(); }}>Add Badge Layer</button>
      </div>
    </div>
  );
}
