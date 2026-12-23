import React, { useState } from 'react';

const TPLS = {
  launch: { title: 'NEXT-GEN DESIGN', sub: 'Built for creators — 100% private & instant', cta: 'START NOW', accent: '#00D4FF', bg1: '#050814', bg2: '#0F172A' },
  sale: { title: 'FLASH SALE 50%', sub: 'Limited 48-hour launch offer', cta: 'SHOP TODAY', accent: '#F43F5E', bg1: '#180510', bg2: '#2B0A1E' },
  quote: { title: 'SIMPLICITY IS POWER.', sub: 'Design with clarity and intent.', cta: 'NUMOTIX STUDIO', accent: '#F59E0B', bg1: '#0C0A09', bg2: '#1C1917' },
  arabic: { title: 'صمّم بذكاء واحترافية', sub: 'استوديو متكامل مجاني يعمل مباشرة على جهازك', cta: 'ابدأ الآن', accent: '#00D4FF', bg1: '#060B16', bg2: '#0F1E34' },
};

export default function TemplatesModal({ onClose, onApplyTemplate }) {
  const [tpl, setTpl] = useState('launch');
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Instant Editable Ad Templates</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="grid-2">
          {Object.entries(TPLS).map(([id, t]) => (
            <button key={id} className={`hub-card ${tpl === id ? 'active' : ''}`} style={{ background: `linear-gradient(135deg, ${t.bg1}, ${t.bg2})`, borderColor: tpl === id ? t.accent : undefined }} onClick={() => setTpl(id)}>
              <span className="hub-title">{t.title}</span>
              <span className="hub-sub">{t.cta}</span>
            </button>
          ))}
        </div>
        <button className="btn-primary" onClick={() => { onApplyTemplate(TPLS[tpl]); onClose(); }}>Build Editable Template</button>
      </div>
    </div>
  );
}
