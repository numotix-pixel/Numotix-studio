import React, { useState } from 'react';

export default function WatermarkModal({ canvasSize, onClose, onAddImageLayer }) {
  const [text, setText] = useState('© NUMOTIX STUDIO');
  const [tiled, setTiled] = useState(true);
  const [opacity, setOpacity] = useState(25);

  const apply = () => {
    const off = document.createElement('canvas'); off.width = canvasSize.width; off.height = canvasSize.height;
    const c = off.getContext('2d');
    c.globalAlpha = opacity / 100;
    c.fillStyle = '#FFFFFF';
    c.font = `800 ${Math.round(off.width * 0.04)}px Inter, Cairo, sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (tiled) {
      c.translate(off.width / 2, off.height / 2); c.rotate(-0.45);
      for (let y = -off.height; y < off.height; y += off.height * 0.22) {
        for (let x = -off.width; x < off.width; x += off.width * 0.45) c.fillText(text, x, y);
      }
    } else {
      c.fillText(text, off.width * 0.8, off.height * 0.92);
    }
    onAddImageLayer(off.toDataURL('image/png'), 'Watermark', off.width, off.height);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Custom Watermark Studio</span><button className="icon-close" onClick={onClose}>×</button></div>
        <label className="field-label"><span>Watermark Text</span><input className="text-input" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <label className="toggle-row"><span>Tiled Diagonal Pattern</span><input type="checkbox" checked={tiled} onChange={(e) => setTiled(e.target.checked)} /></label>
        <label className="field-label"><span>Opacity ({opacity}%)</span><input type="range" min="8" max="75" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} /></label>
        <button className="btn-primary" onClick={apply}>Apply Watermark Layer</button>
      </div>
    </div>
  );
}
