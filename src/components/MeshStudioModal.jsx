import React, { useEffect, useRef, useState } from 'react';
import { MESH_PRESETS } from '../constants/presets';
import { drawMeshBackground } from '../engine/canvasRenderer';

export default function MeshStudioModal({ mesh, onClose, onApplyBg }) {
  const [localMesh, setLocalMesh] = useState(mesh);
  const pvRef = useRef(null);
  useEffect(() => { if (pvRef.current) drawMeshBackground(pvRef.current.getContext('2d'), pvRef.current.width, pvRef.current.height, localMesh); }, [localMesh]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header"><span className="modal-title">Mesh Gradient & Aurora Studio</span><button className="icon-close" onClick={onClose}>×</button></div>
        <div className="preview-box"><canvas ref={pvRef} width={360} height={200} /></div>
        <div className="grid-4">{MESH_PRESETS.map((p) => <button key={p.name} className="chip-btn" onClick={() => setLocalMesh((m) => ({ ...m, colors: [...p.colors] }))}>{p.name}</button>)}</div>
        <div className="grid-4">
          {localMesh.colors.map((c, i) => (
            <label key={i} className="field-label"><span>{i === 0 ? 'Base' : `Orb ${i}`}</span>
              <input type="color" value={c} onChange={(e) => { const next = [...localMesh.colors]; next[i] = e.target.value; setLocalMesh((m) => ({ ...m, colors: next })); }} />
            </label>
          ))}
        </div>
        <div className="grid-2">
          <label className="field-label"><span>Spread ({localMesh.spread}%)</span><input type="range" min="35" max="115" value={localMesh.spread} onChange={(e) => setLocalMesh((m) => ({ ...m, spread: Number(e.target.value) }))} /></label>
          <label className="field-label"><span>Grain ({localMesh.grain})</span><input type="range" min="0" max="45" value={localMesh.grain} onChange={(e) => setLocalMesh((m) => ({ ...m, grain: Number(e.target.value) }))} /></label>
        </div>
        <div className="grid-2">
          <button className="btn-secondary" onClick={() => setLocalMesh((m) => ({ ...m, orbs: [0, 1, 2].map(() => ({ x: 0.1 + Math.random() * 0.8, y: 0.1 + Math.random() * 0.8 })) }))}>Randomize</button>
          <button className="btn-primary" onClick={() => { onApplyBg(localMesh); onClose(); }}>Set Canvas BG</button>
        </div>
      </div>
    </div>
  );
}
