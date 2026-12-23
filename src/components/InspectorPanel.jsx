import React, { useRef } from 'react';
import { Eye, EyeOff, Lock, Unlock, Trash2, Plus, Stamp, Upload, FlipHorizontal, FlipVertical } from 'lucide-react';
import { BLEND_MODES } from '../constants/presets';

export default function InspectorPanel({
  state, selectedLayer, customFonts, onUploadFonts, onSelect, onUpdateLayer, onDeleteLayer,
  onAddText, onAddShape, onStampLogo, onToggleOverlay, onAutoEnhance,
}) {
  const fontInputRef = useRef(null);

  return (
    <aside className="inspector-panel">
      <div className="panel-card">
        <div className="panel-title"><span>Quick Add</span></div>
        <div className="grid-2">
          <button className="btn-secondary" onClick={onAddText}><Plus size={13} /> Text</button>
          <button className="btn-secondary" onClick={onAddShape}><Plus size={13} /> Shape</button>
        </div>
        <button className="btn-primary" onClick={onStampLogo}><Stamp size={14} /> Stamp Transparent NUMOTIX Logo</button>
      </div>

      {selectedLayer && (
        <div className="panel-card">
          <div className="panel-title"><span>Selected: {selectedLayer.name}</span></div>
          {selectedLayer.type === 'text' && (
            <>
              <label className="field-label"><span>Text</span>
                <input className="text-input" value={selectedLayer.text} onChange={(e) => onUpdateLayer(selectedLayer.id, { text: e.target.value }, false)} />
              </label>
              <label className="field-label"><span>Font Family</span>
                <select className="text-input" value={selectedLayer.fontFamily || 'Inter'} onChange={(e) => onUpdateLayer(selectedLayer.id, { fontFamily: e.target.value }, true)}>
                  {['Inter', 'Cairo', 'Tajawal', 'Playfair Display', ...customFonts].map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </label>
              <input ref={fontInputRef} type="file" accept=".ttf,.otf,.woff,.woff2" multiple style={{ display: 'none' }} onChange={onUploadFonts} />
              <button className="btn-secondary" onClick={() => fontInputRef.current?.click()}><Upload size={13} /> Upload Custom Fonts</button>
              <div className="grid-3">
                <button className={`chip-btn ${selectedLayer.italic ? 'active' : ''}`} onClick={() => onUpdateLayer(selectedLayer.id, { italic: !selectedLayer.italic }, true)}>Italic</button>
                <button className={`chip-btn ${selectedLayer.underline ? 'active' : ''}`} onClick={() => onUpdateLayer(selectedLayer.id, { underline: !selectedLayer.underline }, true)}>Under</button>
                <button className={`chip-btn ${selectedLayer.uppercase ? 'active' : ''}`} onClick={() => onUpdateLayer(selectedLayer.id, { uppercase: !selectedLayer.uppercase }, true)}>CAPS</button>
              </div>
              <div className="grid-2">
                <label className="field-label"><span>Color</span><input type="color" value={selectedLayer.color || '#ffffff'} onChange={(e) => onUpdateLayer(selectedLayer.id, { color: e.target.value }, true)} /></label>
                <label className="field-label"><span>Size ({selectedLayer.fontSize}px)</span><input type="range" min="16" max="220" value={selectedLayer.fontSize || 64} onChange={(e) => onUpdateLayer(selectedLayer.id, { fontSize: Number(e.target.value) }, false)} /></label>
              </div>
            </>
          )}

          {selectedLayer.type === 'shape' && (
            <div className="grid-2">
              <label className="field-label"><span>Fill</span><input type="color" value={selectedLayer.fill || '#00d4ff'} onChange={(e) => onUpdateLayer(selectedLayer.id, { fill: e.target.value }, true)} /></label>
              <label className="field-label"><span>Radius ({selectedLayer.radius || 0})</span><input type="range" min="0" max="180" value={selectedLayer.radius || 0} onChange={(e) => onUpdateLayer(selectedLayer.id, { radius: Number(e.target.value) }, false)} /></label>
            </div>
          )}

          {selectedLayer.type === 'image' && (
            <>
              <button className="btn-secondary" onClick={onAutoEnhance}>1-Click Smart Auto-Enhance</button>
              <label className="field-label"><span>Brightness ({selectedLayer.brightness ?? 100}%)</span><input type="range" min="30" max="180" value={selectedLayer.brightness ?? 100} onChange={(e) => onUpdateLayer(selectedLayer.id, { brightness: Number(e.target.value) }, false)} /></label>
              <label className="field-label"><span>Contrast ({selectedLayer.contrast ?? 100}%)</span><input type="range" min="30" max="180" value={selectedLayer.contrast ?? 100} onChange={(e) => onUpdateLayer(selectedLayer.id, { contrast: Number(e.target.value) }, false)} /></label>
              <label className="field-label"><span>Saturation ({selectedLayer.saturation ?? 100}%)</span><input type="range" min="0" max="200" value={selectedLayer.saturation ?? 100} onChange={(e) => onUpdateLayer(selectedLayer.id, { saturation: Number(e.target.value) }, false)} /></label>
              <label className="field-label"><span>Warmth ({selectedLayer.warmth || 0}%)</span><input type="range" min="0" max="100" value={selectedLayer.warmth || 0} onChange={(e) => onUpdateLayer(selectedLayer.id, { warmth: Number(e.target.value) }, false)} /></label>
              <label className="field-label"><span>Blur ({selectedLayer.blur || 0}px)</span><input type="range" min="0" max="20" value={selectedLayer.blur || 0} onChange={(e) => onUpdateLayer(selectedLayer.id, { blur: Number(e.target.value) }, false)} /></label>
              <div className="grid-2">
                <button className={`chip-btn ${selectedLayer.flipH ? 'active' : ''}`} onClick={() => onUpdateLayer(selectedLayer.id, { flipH: !selectedLayer.flipH }, true)}><FlipHorizontal size={12} /> Flip H</button>
                <button className={`chip-btn ${selectedLayer.flipV ? 'active' : ''}`} onClick={() => onUpdateLayer(selectedLayer.id, { flipV: !selectedLayer.flipV }, true)}><FlipVertical size={12} /> Flip V</button>
              </div>
            </>
          )}

          <label className="field-label"><span>Blend Mode</span>
            <select className="text-input" value={selectedLayer.blendMode || 'source-over'} onChange={(e) => onUpdateLayer(selectedLayer.id, { blendMode: e.target.value }, true)}>
              {BLEND_MODES.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </label>
          <label className="field-label"><span>Opacity ({Math.round((selectedLayer.opacity ?? 1) * 100)}%)</span>
            <input type="range" min="0" max="100" value={Math.round((selectedLayer.opacity ?? 1) * 100)} onChange={(e) => onUpdateLayer(selectedLayer.id, { opacity: Number(e.target.value) / 100 }, false)} />
          </label>
        </div>
      )}

      <div className="panel-card">
        <div className="panel-title"><span>Guides (Never Exported)</span></div>
        <label className="toggle-row"><span>Reels Safe Zone</span><input type="checkbox" checked={state.overlays.safeZone} onChange={(e) => onToggleOverlay('safeZone', e.target.checked)} /></label>
        <label className="toggle-row"><span>Golden Ratio Grid</span><input type="checkbox" checked={state.overlays.golden} onChange={(e) => onToggleOverlay('golden', e.target.checked)} /></label>
        <label className="toggle-row"><span>Center Crosshair</span><input type="checkbox" checked={state.overlays.crosshair} onChange={(e) => onToggleOverlay('crosshair', e.target.checked)} /></label>
      </div>

      <div className="panel-card">
        <div className="panel-title"><span>Layers ({state.layers.length})</span></div>
        {[...state.layers].reverse().map((l) => (
          <div key={l.id} className={`layer-item ${l.id === state.selectedId ? 'selected' : ''}`} onClick={() => onSelect(l.id)}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.name}</span>
            <div className="layer-actions" onClick={(e) => e.stopPropagation()}>
              <button className="mini-icon-btn" onClick={() => onUpdateLayer(l.id, { visible: !l.visible }, true)}>{l.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
              <button className="mini-icon-btn" onClick={() => onUpdateLayer(l.id, { locked: !l.locked }, true)}>{l.locked ? <Lock size={13} /> : <Unlock size={13} />}</button>
              <button className="mini-icon-btn" onClick={() => onDeleteLayer(l.id)}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
