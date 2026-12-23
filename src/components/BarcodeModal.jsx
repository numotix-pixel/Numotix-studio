import React, { useEffect, useRef, useState } from 'react';
import { drawCode128Barcode } from '../engine/barcode128';

export default function BarcodeModal({ onClose, onAddImageLayer }) {
  const [text, setText] = useState('NUMOTIX-2026');
  const [fg, setFg] = useState('#0F172A');
  const [bg, setBg] = useState('#FFFFFF');
  const [transparent, setTransparent] = useState(false);
  const [showText, setShowText] = useState(true);
  const pvRef = useRef(null);
  useEffect(() => { if (pvRef.current) drawCode128Barcode(pvRef.current, { text, fg, bg, transparent, showText }); }, [text, fg, bg, transparent, showText]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Pro Code-128 Barcode Studio</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={360} height={140} /></div>
        <label className="field-label"><span>Value</span><input className="text-input" value={text} maxLength={32} onChange={(e) => setText(e.target.value)} /></label>
        <div className="grid-2">
          <label className="field-label"><span>Bars</span><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} /></label>
          <label className="field-label"><span>BG</span><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></label>
        </div>
        <label className="toggle-row"><span>Transparent BG</span><input type="checkbox" checked={transparent} onChange={(e) => setTransparent(e.target.checked)} /></label>
        <label className="toggle-row"><span>Show Text</span><input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} /></label>
        <button className="btn-primary" onClick={() => { const off = document.createElement('canvas'); off.width = 960; off.height = 360; drawCode128Barcode(off, { text, fg, bg, transparent, showText }); onAddImageLayer(off.toDataURL('image/png'), 'Code-128 Barcode', 520, 195); onClose(); }}>Add Barcode Layer</button>
      </div>
    </div>
  );
}
