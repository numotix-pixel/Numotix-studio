import React, { useEffect, useRef, useState } from 'react';
import { drawScene } from '../engine/canvasRenderer';
import { hitTestHandles, hitTestLayers, toLocalCoords, getHandleCursor } from '../engine/hitTesting';

export default function CanvasStage({
  state, imageCache, zoom, setZoom, toolMode, brushColor, brushSize,
  onSelectLayer, onMutateLayer, onAddPathLayer, onCommitHistory, onEnterCrop, onContextMenuOpen, children,
}) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [fitScale, setFitScale] = useState(0.55);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState('default');
  const [activeMode, setActiveMode] = useState(null);
  const dragRef = useRef({ mode: null, handle: null, startPt: null, orig: null, startPan: null, startClient: null, points: null });

  const viewScale = fitScale * zoom;

  useEffect(() => {
    if (zoom === 1) setPan({ x: 0, y: 0 });
  }, [zoom]);

  useEffect(() => {
    const calc = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      setFitScale(Math.min(1, Math.max(40, rect.width - 64) / state.canvas.width, Math.max(40, rect.height - 130) / state.canvas.height));
    };
    calc();
    const ro = new ResizeObserver(calc);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [state.canvas.width, state.canvas.height]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    drawScene(cv.getContext('2d'), state, imageCache, true, viewScale, activeMode);
  }, [state, imageCache, viewScale, activeMode]);

  const clientToCanvas = (clientX, clientY) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * state.canvas.width,
      y: ((clientY - rect.top) / rect.height) * state.canvas.height,
    };
  };

  const handleWheel = (e) => {
    if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > 0) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      setZoom((z) => Math.max(0.25, Math.min(3.5, +(z + delta).toFixed(2))));
    }
  };

  const handlePointerDown = (e) => {
    if (e.button === 1 || toolMode === 'pan') {
      dragRef.current = { mode: 'pan', startClient: { x: e.clientX, y: e.clientY }, startPan: { ...pan } };
      setActiveMode('pan'); e.currentTarget.setPointerCapture(e.pointerId); return;
    }
    if (e.button !== 0) return;
    const pt = clientToCanvas(e.clientX, e.clientY);

    if (toolMode === 'draw') {
      dragRef.current = { mode: 'draw', points: [pt] };
      setActiveMode('draw'); e.currentTarget.setPointerCapture(e.pointerId); return;
    }

    const sel = state.layers.find((l) => l.id === state.selectedId);
    if (sel && !sel.locked) {
      const h = hitTestHandles(pt, sel, viewScale);
      if (h) {
        dragRef.current = { mode: h === 'rotate' ? 'rotate' : 'resize', handle: h, startPt: pt, orig: { ...sel, crop: sel.crop ? { ...sel.crop } : { t: 0, b: 0, l: 0, r: 0 } } };
        setActiveMode(h === 'rotate' ? 'rotate' : 'resize'); e.currentTarget.setPointerCapture(e.pointerId); return;
      }
    }

    const hit = hitTestLayers(pt, state.layers);
    if (hit) {
      onSelectLayer(hit.id);
      if (!hit.locked) {
        dragRef.current = { mode: 'drag', startPt: pt, orig: { ...hit, crop: hit.crop ? { ...hit.crop } : { t: 0, b: 0, l: 0, r: 0 } } };
        setActiveMode('drag'); e.currentTarget.setPointerCapture(e.pointerId);
      }
    } else {
      onSelectLayer(null);
    }
  };

  const handlePointerMove = (e) => {
    const dr = dragRef.current;
    if (dr.mode === 'pan') {
      setPan({ x: dr.startPan.x + (e.clientX - dr.startClient.x), y: dr.startPan.y + (e.clientY - dr.startClient.y) });
      return;
    }
    const pt = clientToCanvas(e.clientX, e.clientY);
    if (dr.mode === 'draw' && dr.points) {
      dr.points.push(pt);
      const ctx = canvasRef.current.getContext('2d');
      ctx.save(); ctx.strokeStyle = brushColor; ctx.lineWidth = brushSize; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); dr.points.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y))); ctx.stroke(); ctx.restore();
      return;
    }

    const sel = state.layers.find((l) => l.id === state.selectedId);
    if (!dr.mode) {
      if (toolMode === 'pan') { setCursor('grab'); return; }
      if (toolMode === 'draw') { setCursor('crosshair'); return; }
      if (sel && !sel.locked) {
        const hh = hitTestHandles(pt, sel, viewScale);
        if (hh) { setCursor(getHandleCursor(hh, sel.rotation || 0)); return; }
      }
      const hit = hitTestLayers(pt, state.layers);
      setCursor(hit ? (state.cropLayerId === hit.id ? 'grab' : 'move') : 'default');
      return;
    }

    if (!sel || !dr.orig) return;
    const orig = dr.orig;
    if (dr.mode === 'drag') {
      onMutateLayer(sel.id, { x: Math.round(orig.x + (pt.x - dr.startPt.x)), y: Math.round(orig.y + (pt.y - dr.startPt.y)) });
    } else if (dr.mode === 'rotate') {
      let deg = Math.round(Math.atan2(pt.y - orig.y, pt.x - orig.x) * (180 / Math.PI) + 90);
      for (const s of [0, 45, 90, 135, 180, -45, -90, -135, -180]) if (Math.abs(deg - s) <= 4) { deg = s; break; }
      onMutateLayer(sel.id, { rotation: deg });
    } else if (dr.mode === 'resize') {
      const dlx = toLocalCoords(pt, orig).x - toLocalCoords(dr.startPt, orig).x;
      const dly = toLocalCoords(pt, orig).y - toLocalCoords(dr.startPt, orig).y;
      const h = dr.handle, rad = ((orig.rotation || 0) * Math.PI) / 180, cosR = Math.cos(rad), sinR = Math.sin(rad);

      if (sel.type === 'image' && state.cropLayerId === sel.id) {
        const oc = orig.crop || { t: 0, b: 0, l: 0, r: 0 };
        const fullW = orig.w / Math.max(0.05, 1 - oc.l - oc.r), fullH = orig.h / Math.max(0.05, 1 - oc.t - oc.b);
        let { t: nt, b: nb, l: nl, r: nr } = oc;
        let nw = orig.w, nh = orig.h, sx = 0, sy = 0;
        if (h.includes('n')) { nt = Math.max(0, Math.min(1 - nb - 0.05, oc.t + dly / fullH)); nh = Math.max(24, orig.h - (nt - oc.t) * fullH); sy = (orig.h - nh) / 2; }
        if (h.includes('s')) { nb = Math.max(0, Math.min(1 - nt - 0.05, oc.b - dly / fullH)); nh = Math.max(24, orig.h - (nb - oc.b) * fullH); sy = -(orig.h - nh) / 2; }
        if (h.includes('w')) { nl = Math.max(0, Math.min(1 - nr - 0.05, oc.l + dlx / fullW)); nw = Math.max(30, orig.w - (nl - oc.l) * fullW); sx = (orig.w - nw) / 2; }
        if (h.includes('e')) { nr = Math.max(0, Math.min(1 - nl - 0.05, oc.r - dlx / fullW)); nw = Math.max(30, orig.w - (nr - oc.r) * fullW); sx = -(orig.w - nw) / 2; }
        onMutateLayer(sel.id, { w: Math.round(nw), h: Math.round(nh), x: Math.round(orig.x + sx * cosR - sy * sinR), y: Math.round(orig.y + sx * sinR + sy * cosR), crop: { t: nt, b: nb, l: nl, r: nr } });
      } else {
        let nw = orig.w, nh = orig.h;
        if (h.includes('e')) nw = Math.max(30, orig.w + dlx);
        if (h.includes('w')) nw = Math.max(30, orig.w - dlx);
        if (h.includes('s')) nh = Math.max(24, orig.h + dly);
        if (h.includes('n')) nh = Math.max(24, orig.h - dly);
        if (h.length === 2 && ((sel.type === 'image' && !e.shiftKey) || (sel.type !== 'image' && e.shiftKey))) {
          const ar = orig.w / Math.max(1, orig.h);
          if (Math.abs((nw - orig.w) / orig.w) >= Math.abs((nh - orig.h) / orig.h)) nh = nw / ar; else nw = nh * ar;
        }
        const dw = nw - orig.w, dh = nh - orig.h;
        const sx = h.includes('e') ? dw / 2 : h.includes('w') ? -dw / 2 : 0;
        const sy = h.includes('s') ? dh / 2 : h.includes('n') ? -dh / 2 : 0;
        const patch = { w: Math.round(nw), h: Math.round(nh), x: Math.round(orig.x + sx * cosR - sy * sinR), y: Math.round(orig.y + sx * sinR + sy * cosR) };
        if (sel.type === 'text' && h.length === 2) patch.fontSize = Math.max(14, Math.min(320, Math.round(orig.fontSize * (nw / Math.max(1, orig.w)))));
        onMutateLayer(sel.id, patch);
      }
    }
  };

  const handlePointerUp = () => {
    const dr = dragRef.current;
    if (dr.mode === 'draw' && dr.points && dr.points.length > 2) {
      onAddPathLayer(dr.points);
    } else if (dr.mode && dr.mode !== 'pan') {
      onCommitHistory();
    }
    dragRef.current = { mode: null, handle: null, startPt: null, orig: null, startPan: null, startClient: null, points: null };
    setActiveMode(null);
  };

  const handleDoubleClick = (e) => {
    const pt = clientToCanvas(e.clientX, e.clientY);
    const hit = hitTestLayers(pt, state.layers);
    if (hit && hit.type === 'image' && !hit.locked) onEnterCrop(hit.id);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    const pt = clientToCanvas(e.clientX, e.clientY);
    const hit = hitTestLayers(pt, state.layers);
    if (hit) { onSelectLayer(hit.id); onContextMenuOpen(e.clientX, e.clientY); }
  };

  return (
    <div className="stage-container" ref={stageRef} onWheel={handleWheel}>
      {children}
      <div
        className="canvas-wrap"
        style={{ width: state.canvas.width * viewScale, height: state.canvas.height * viewScale, transform: `translate(${pan.x}px, ${pan.y}px)` }}
      >
        <canvas
          ref={canvasRef}
          width={state.canvas.width}
          height={state.canvas.height}
          style={{ width: '100%', height: '100%', cursor }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
        />
      </div>
    </div>
  );
}
