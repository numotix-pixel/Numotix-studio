import React, { useState } from 'react';
import { drawScene } from '../engine/canvasRenderer';

export default function ExportModal({ state, imageCache, onClose, onToast }) {
  const [fmt, setFmt] = useState('image/png');
  const [scale, setScale] = useState(2);
  const [quality, setQuality] = useState(94);
  const renderOff = () => {
    const off = document.createElement('canvas'); off.width = Math.round(state.canvas.width * scale); off.height = Math.round(state.canvas.height * scale);
    const oc = off.getContext('2d'); oc.scale(scale, scale); drawScene(oc, state, imageCache, false, 1); return off;
  };
  const download = () => {
    const off = renderOff(), ext = fmt === 'image/jpeg' ? 'jpg' : fmt === 'image/webp' ? 'webp' : 'png';
    const a = document.createElement('a'); a.href = off.toDataURL(fmt, quality / 100); a.download = `numotix-studio-hd.${ext}`; a.click();
    onToast(`Exported ${off.width}×${off.height} ${ext.toUpperCase()}`); onClose();
  };
  const copy = () => {
    renderOff().toBlob(async (blob) => {
      try { if (blob && navigator.clipboard && typeof ClipboardItem !== 'undefined') { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); onToast('Copied image to clipboard!'); onClose(); return; } } catch {}
      onToast('Use Download to save image');
    }, 'image/png');
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">HD Retina Export</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="grid-2">
          <label className="field-label"><span>Format</span><select className="text-input" value={fmt} onChange={(e) => setFmt(e.target.value)}><option value="image/png">PNG</option><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option></select></label>
          <label className="field-label"><span>Scale</span><select className="text-input" value={scale} onChange={(e) => setScale(Number(e.target.value))}><option value={1}>1×</option><option value={2}>2× HD</option><option value={3}>3× Print</option></select></label>
        </div>
        <label className="field-label"><span>Quality ({quality}%)</span><input type="range" min="50" max="100" value={quality} onChange={(e) => setQuality(Number(e.target.value))} /></label>
        <div className="grid-2"><button className="btn-secondary" onClick={copy}>Copy Clipboard</button><button className="btn-primary" onClick={download}>Download HD</button></div>
      </div>
    </div>
  );
}
