import React from 'react';
import { PanelLeft, PanelRight, Download, Sparkles, Languages, Upload, Search } from 'lucide-react';
import { WORKSPACES } from '../constants/presets';

export default function TopBar({
  workspace, setWorkspace, showTools, setShowTools, showPanel, setShowPanel,
  lang, setLang, onUploadPhoto, onOpenModal,
}) {
  return (
    <header className="topbar">
      <div className="topbar-group">
        <div className="brand-wrap">
          <img src="./numotix-logo-icon.png" alt="NUMOTIX" className="brand-logo" />
          <span>NUMOTIX Studio</span>
        </div>
        <div className="suite-pills">
          {WORKSPACES.map((ws) => (
            <button key={ws.id} className={`suite-pill ${workspace === ws.id ? 'active' : ''}`} onClick={() => setWorkspace(ws.id)}>
              {ws.badge} {ws.label}
            </button>
          ))}
        </div>
      </div>

      <div className="topbar-group">
        <button className={`pill-btn ${showTools ? 'active' : ''}`} onClick={() => setShowTools((v) => !v)}><PanelLeft size={14} /> {lang === 'ar' ? 'الأدوات' : 'Tools'}</button>
        <button className={`pill-btn ${showPanel ? 'active' : ''}`} onClick={() => setShowPanel((v) => !v)}><PanelRight size={14} /> {lang === 'ar' ? 'الخصائص' : 'Panel'}</button>
        <button className="pill-btn" onClick={onUploadPhoto}><Upload size={14} /> {lang === 'ar' ? 'صورة' : 'Photo'}</button>
        <button className="pill-btn" onClick={() => onOpenModal('cmd')}><Search size={13} /> Ctrl+K</button>
        <button className="pill-btn" onClick={() => onOpenModal('hub')}><Sparkles size={14} /> Studios</button>
        <button className="pill-btn" onClick={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}><Languages size={14} /> {lang === 'ar' ? 'EN' : 'AR'}</button>
        <button className="pill-btn primary" onClick={() => onOpenModal('export')}><Download size={14} /> {lang === 'ar' ? 'تصدير' : 'Export'}</button>
      </div>
    </header>
  );
}
