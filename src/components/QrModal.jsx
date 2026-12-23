import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

export default function QrModal({ onClose, onAddImageLayer }) {
  const [text, setText] = useState('https://numotix.numotix-759.workers.dev/');
  const [fg, setFg] = useState('#0F172A');
  const [bg, setBg] = useState('#FFFFFF');
  const pvRef = useRef(null);

  useEffect(() => {
    if (!pvRef.current) return;
    QRCode.toCanvas(pvRef.current, text || 'NUMOTIX', { width: 220, margin: 2, color: { dark: fg, light: bg } }).catch(() => {});
  }, [text, fg, bg]);

  const add = async () => {
    const url = await QRCode.toDataURL(text || 'NUMOTIX', { width: 640, margin: 2, color: { dark: fg, light: bg } });
    onAddImageLayer(url, 'Styled QR Code', 420, 420);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Pro QR Code Designer</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={220} height={220} /></div>
        <label className="field-label"><span>URL or Text</span><input className="text-input" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <div className="grid-2">
          <label className="field-label"><span>Color</span><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} /></label>
          <label className="field-label"><span>Background</span><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></label>
        </div>
        <button className="btn-primary" onClick={add}>Add QR Layer</button>
      </div>
    </div>
  );
}
