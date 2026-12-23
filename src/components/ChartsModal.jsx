import React, { useEffect, useRef, useState } from 'react';
import { CHART_PALETTES } from '../constants/presets';

export default function ChartsModal({ onClose, onAddImageLayer }) {
  const [type, setType] = useState('bar');
  const [theme, setTheme] = useState('cyan');
  const [title, setTitle] = useState('Q4 Revenue Growth');
  const [labels, setLabels] = useState('Oct, Nov, Dec, Jan');
  const [values, setValues] = useState('42, 68, 84, 96');
  const pvRef = useRef(null);

  const draw = (cv) => {
    const c = cv.getContext('2d'), { width: w, height: h } = cv; c.clearRect(0, 0, w, h);
    const labs = labels.split(',').map((s) => s.trim()).filter(Boolean);
    const vals = values.split(',').map((s) => Math.max(0, parseFloat(s.trim()) || 0));
    const n = Math.max(1, Math.min(labs.length, vals.length)), pal = CHART_PALETTES[theme] || CHART_PALETTES.cyan, sc = w / 380;
    c.fillStyle = '#F8FAFC'; c.font = `800 ${Math.round(16 * sc)}px Inter, Cairo`; c.textAlign = 'center'; c.fillText(title, w / 2, 24 * sc);
    const top = 46 * sc, bot = h - 32 * sc, left = 30 * sc, right = w - 24 * sc, plotW = right - left, plotH = Math.max(20, bot - top), maxV = Math.max(1, ...vals.slice(0, n));
    if (type === 'bar') {
      const gap = plotW / n, bw = Math.min(46 * sc, gap * 0.58);
      vals.slice(0, n).forEach((v, i) => {
        const bh = (v / maxV) * plotH, bx = left + i * gap + (gap - bw) / 2, by = bot - bh;
        c.fillStyle = pal[i % pal.length]; c.beginPath(); c.roundRect(bx, by, bw, Math.max(3, bh), 6 * sc); c.fill();
        c.fillStyle = '#F8FAFC'; c.font = `700 ${Math.round(11 * sc)}px Inter`; c.fillText(String(v), bx + bw / 2, by - 6 * sc);
        c.fillStyle = '#94A3B8'; c.fillText(labs[i], bx + bw / 2, bot + 16 * sc);
      });
    } else if (type === 'donut') {
      const total = Math.max(1, vals.slice(0, n).reduce((a, b) => a + b, 0));
      const cx = w * 0.5, cy = top + plotH / 2, rOut = Math.min(plotW * 0.3, plotH * 0.45), rIn = rOut * 0.56;
      let start = -Math.PI / 2;
      vals.slice(0, n).forEach((v, i) => { const a = (v / total) * Math.PI * 2; c.fillStyle = pal[i % pal.length]; c.beginPath(); c.arc(cx, cy, rOut, start, start + a); c.arc(cx, cy, rIn, start + a, start, true); c.closePath(); c.fill(); start += a; });
      c.fillStyle = '#F8FAFC'; c.font = `800 ${Math.round(15 * sc)}px Inter`; c.fillText(String(Math.round(total)), cx, cy + 5 * sc);
    } else {
      const pts = vals.slice(0, n).map((v, i) => ({ x: n === 1 ? left + plotW / 2 : left + (plotW * i) / (n - 1), y: bot - (v / maxV) * plotH }));
      c.strokeStyle = pal[0]; c.lineWidth = 3 * sc; c.beginPath(); pts.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y))); c.stroke();
      pts.forEach((p, i) => { c.fillStyle = pal[0]; c.beginPath(); c.arc(p.x, p.y, 4.5 * sc, 0, Math.PI * 2); c.fill(); c.fillStyle = '#F8FAFC'; c.fillText(String(vals[i]), p.x, p.y - 10 * sc); });
    }
  };
  useEffect(() => { if (pvRef.current) draw(pvRef.current); });
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Smart Charts & Infographics</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={380} height={210} /></div>
        <div className="grid-2">
          <label className="field-label"><span>Type</span><select className="text-input" value={type} onChange={(e) => setType(e.target.value)}><option value="bar">Bar</option><option value="donut">Donut</option><option value="line">Line</option></select></label>
          <label className="field-label"><span>Palette</span><select className="text-input" value={theme} onChange={(e) => setTheme(e.target.value)}><option value="cyan">Cyan</option><option value="gold">Gold</option><option value="emerald">Emerald</option><option value="sunset">Sunset</option></select></label>
        </div>
        <label className="field-label"><span>Title</span><input className="text-input" value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <div className="grid-2">
          <label className="field-label"><span>Labels</span><input className="text-input" value={labels} onChange={(e) => setLabels(e.target.value)} /></label>
          <label className="field-label"><span>Values</span><input className="text-input" value={values} onChange={(e) => setValues(e.target.value)} /></label>
        </div>
        <button className="btn-primary" onClick={() => { const off = document.createElement('canvas'); off.width = 1140; off.height = 660; draw(off); onAddImageLayer(off.toDataURL('image/png'), 'Smart Chart', 680, 394); onClose(); }}>Add Chart Layer</button>
      </div>
    </div>
  );
}
