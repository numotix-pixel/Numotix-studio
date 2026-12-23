import React from 'react';
import { Undo2, Redo2, ZoomIn, ZoomOut, Maximize2, Crop, Copy, Trash2, Lock, Unlock, Layers, Hand } from 'lucide-react';

export default function StageHud({
  lang, canUndo, canRedo, historyStep, historyTotal, onUndo, onRedo,
  zoom, setZoom, onFit, toolMode, setToolMode, onOpenHub,
  selectedLayer, cropLayerId, onToggleCrop, onCropRatio, onCropReset, onCropDone,
  onCenter, onDuplicate, onBringForward, onToggleLock, onDelete,
}) {
  return (
    <>
      <div className="stage-hud stage-hud-start">
        <button className="hud-btn" disabled={!canUndo} onClick={onUndo} title="Undo (Ctrl+Z)">
          <Undo2 size={13} /> {lang === 'ar' ? 'السابق' : 'Prev'}
        </button>
        <span className="hud-count">{historyStep}/{historyTotal}</span>
        <button className="hud-btn" disabled={!canRedo} onClick={onRedo} title="Redo (Ctrl+Y)">
          {lang === 'ar' ? 'التالي' : 'Next'} <Redo2 size={13} />
        </button>
      </div>

      <div className="stage-hud stage-hud-end">
        <button className={`hud-btn ${toolMode === 'pan' ? 'active' : ''}`} onClick={() => setToolMode((m) => (m === 'pan' ? 'select' : 'pan'))} title="Pan (H)">
          <Hand size={13} />
        </button>
        <button className="hud-btn" onClick={() => setZoom((z) => Math.max(0.25, +(z - 0.15).toFixed(2)))}><ZoomOut size={13} /></button>
        <span className="hud-count">{Math.round(zoom * 100)}%</span>
        <button className="hud-btn" onClick={() => setZoom((z) => Math.min(3, +(z + 0.15).toFixed(2)))}><ZoomIn size={13} /></button>
        <button className="hud-btn" onClick={onFit}><Maximize2 size={13} /> Fit</button>
        <button className="hud-btn accent" onClick={onOpenHub}>Studios</button>
      </div>

      {cropLayerId ? (
        <div className="stage-hud stage-hud-bottom">
          <span style={{ fontSize: 11, fontWeight: 800, color: '#00D4FF', padding: '0 6px' }}>CROP</span>
          <button className="hud-btn" onClick={() => onCropRatio(null)}>Free</button>
          <button className="hud-btn" onClick={() => onCropRatio(1)}>1:1</button>
          <button className="hud-btn" onClick={() => onCropRatio(0.8)}>4:5</button>
          <button className="hud-btn" onClick={() => onCropRatio(16 / 9)}>16:9</button>
          <button className="hud-btn" onClick={() => onCropRatio(9 / 16)}>9:16</button>
          <button className="hud-btn" onClick={onCropReset}>Reset</button>
          <button className="hud-btn accent" onClick={onCropDone}>Done</button>
        </div>
      ) : selectedLayer ? (
        <div className="stage-hud stage-hud-bottom">
          <button className="hud-btn" onClick={onCenter}>Center</button>
          <button className="hud-btn" onClick={onDuplicate}><Copy size={12} /> Duplicate</button>
          <button className="hud-btn" onClick={onBringForward}><Layers size={12} /> Forward</button>
          {selectedLayer.type === 'image' && (
            <button className="hud-btn green" onClick={onToggleCrop}><Crop size={12} /> Crop</button>
          )}
          <button className="hud-btn" onClick={onToggleLock}>
            {selectedLayer.locked ? <Unlock size={12} /> : <Lock size={12} />} {selectedLayer.locked ? 'Unlock' : 'Lock'}
          </button>
          <button className="hud-btn danger" onClick={onDelete}><Trash2 size={12} /> Delete</button>
        </div>
      ) : null}
    </>
  );
}
