import React, { useState } from 'react';
import { HUB_STUDIOS } from './StudiosHubModal';

export default function CommandPaletteModal({ onClose, onSelect }) {
  const [q, setQ] = useState('');
  const filtered = HUB_STUDIOS.filter((s) => `${s.title} ${s.sub} ${s.badge}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ width: 'min(480px, 94vw)' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Command Palette (Ctrl+K)</span>
          <button className="icon-close" onClick={onClose}>×</button>
        </div>
        <input className="text-input" autoFocus placeholder="Search any studio or tool..." value={q} onChange={(e) => setQ(e.target.value)} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 320, overflowY: 'auto' }}>
          {filtered.map((s) => (
            <button key={s.id} className="hub-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => onSelect(s.id)}>
              <span className="hub-title">{s.title}</span>
              <span className="hub-badge">{s.badge}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
