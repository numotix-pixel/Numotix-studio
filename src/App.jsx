import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Type, Square, Image as ImageIcon, Sparkles, Sliders, Palette, Brush, MousePointer2, Hand, Scissors } from 'lucide-react';
import { INITIAL_LAYERS } from './constants/presets';
import TopBar from './components/TopBar';
import StageHud from './components/StageHud';
import CanvasStage from './components/CanvasStage';
import InspectorPanel from './components/InspectorPanel';
import StudiosHubModal from './components/StudiosHubModal';
import CommandPaletteModal from './components/CommandPaletteModal';
import RemoveBgModal from './components/RemoveBgModal';
import LutModal from './components/LutModal';
import DuotoneModal from './components/DuotoneModal';
import PatternModal from './components/PatternModal';
import WatermarkModal from './components/WatermarkModal';
import MeshStudioModal from './components/MeshStudioModal';
import FxLabModal from './components/FxLabModal';
import ChartsModal from './components/ChartsModal';
import BarcodeModal from './components/BarcodeModal';
import QrModal from './components/QrModal';
import TextFxModal from './components/TextFxModal';
import LightFxModal from './components/LightFxModal';
import BadgeModal from './components/BadgeModal';
import FrameModal from './components/FrameModal';
import TemplatesModal from './components/TemplatesModal';
import MockupModal from './components/MockupModal';
import PaletteModal from './components/PaletteModal';
import ResizeModal from './components/ResizeModal';
import ExportModal from './components/ExportModal';

const uid = (p) => `${p}_${Math.random().toString(36).slice(2, 8)}`;

const INITIAL_STATE = {
  canvas: { width: 1080, height: 1080, bgType: 'solid', bgColor: '#0A0A0C', bgColor2: '#1A1F35', bgAngle: 135 },
  mesh: { colors: ['#060A14', '#00D4FF', '#3B82F6', '#7C3AED'], orbs: [{ x: 0.22, y: 0.28 }, { x: 0.78, y: 0.3 }, { x: 0.52, y: 0.78 }], spread: 72, grain: 14 },
  overlays: { safeZone: false, golden: false, crosshair: false },
  layers: INITIAL_LAYERS,
  selectedId: 'txt_hero',
  cropLayerId: null,
};

export default function App() {
  const [state, setState] = useState(INITIAL_STATE);
  const [history, setHistory] = useState([INITIAL_STATE]);
  const [histIdx, setHistIdx] = useState(0);
  const [workspace, setWorkspace] = useState('pixelforge');
  const [showTools, setShowTools] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [lang, setLang] = useState('ar');
  const [zoom, setZoom] = useState(1);
  const [toolMode, setToolMode] = useState('select');
  const [brushColor, setBrushColor] = useState('#00D4FF');
  const [brushSize, setBrushSize] = useState(10);
  const [customFonts, setCustomFonts] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [ctxMenu, setCtxMenu] = useState(null);
  const [copiedStyle, setCopiedStyle] = useState(null);
  const [toast, setToast] = useState('');
  const imageCacheRef = useRef(new Map());
  const fileInputRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 2300);
  }, []);

  const commitState = useCallback((next) => {
    setState(next);
    setHistory((prev) => {
      const updated = [...prev.slice(0, histIdx + 1), next].slice(-50);
      setHistIdx(updated.length - 1);
      return updated;
    });
  }, [histIdx]);

  const undo = useCallback(() => {
    if (histIdx <= 0) return;
    const i = histIdx - 1; setHistIdx(i); setState({ ...history[i], cropLayerId: null });
  }, [histIdx, history]);

  const redo = useCallback(() => {
    if (histIdx >= history.length - 1) return;
    const i = histIdx + 1; setHistIdx(i); setState({ ...history[i], cropLayerId: null });
  }, [histIdx, history]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName?.toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setActiveModal('cmd'); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
      else if (e.key === 'Escape') { setCtxMenu(null); setActiveModal(null); if (state.cropLayerId) setState((s) => ({ ...s, cropLayerId: null })); }
      else if (e.key.toLowerCase() === 'h') setToolMode((m) => (m === 'pan' ? 'select' : 'pan'));
      else if (e.key.toLowerCase() === 'b') setToolMode('draw');
      else if (e.key.toLowerCase() === 'v') setToolMode('select');
      else if (e.key === 'Tab') { e.preventDefault(); setShowTools((v) => !v); }
      else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) && state.selectedId) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        setState((s) => ({
          ...s,
          layers: s.layers.map((l) => l.id !== s.selectedId ? l : {
            ...l,
            x: l.x + (e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0),
            y: l.y + (e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0),
          }),
        }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo, state.cropLayerId, state.selectedId]);

  const addImageLayerFromSrc = useCallback((src, name, w = 520, h = 520, blendMode = 'source-over') => {
    const img = new Image();
    img.onload = () => {
      imageCacheRef.current.set(src, img);
      const maxDim = Math.min(state.canvas.width, state.canvas.height) * 0.85;
      const sc = Math.min(1, maxDim / Math.max(w, h));
      const layer = {
        id: uid('img'), type: 'image', name, src,
        x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2),
        w: Math.round(w * sc), h: Math.round(h * sc),
        rotation: 0, opacity: 1, brightness: 100, contrast: 100, saturation: 100, exposure: 0, warmth: 0, hue: 0, blur: 0, radius: 0,
        flipH: false, flipV: false, blendMode, visible: true, locked: false, crop: { t: 0, b: 0, l: 0, r: 0 },
      };
      commitState({ ...state, layers: [...state.layers, layer], selectedId: layer.id });
      showToast(lang === 'ar' ? `تمت إضافة ${name}` : `Added ${name}`);
    };
    img.src = src;
  }, [state, commitState, showToast, lang]);

  const handlePhotoFile = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const tmp = new Image();
      tmp.onload = () => addImageLayerFromSrc(reader.result, file.name.replace(/\.[^.]+$/, ''), tmp.naturalWidth, tmp.naturalHeight);
      tmp.src = reader.result;
    };
    reader.readAsDataURL(file); e.target.value = '';
  };

  const handleUploadFonts = async (e) => {
    const files = Array.from(e.target.files || []);
    const added = [];
    for (const f of files) {
      try {
        const fam = f.name.replace(/\.[^.]+$/, '').replace(/[^\w\u0600-\u06FF\s-]/g, '').trim() || `Font_${Date.now()}`;
        const buf = await f.arrayBuffer();
        const face = new FontFace(fam, buf);
        await face.load();
        document.fonts.add(face);
        added.push(fam);
      } catch {}
    }
    if (added.length) {
      setCustomFonts((prev) => [...new Set([...prev, ...added])]);
      showToast(lang === 'ar' ? `تم رفع ${added.length} خط` : `Loaded ${added.length} font(s)`);
    }
    e.target.value = '';
  };

  const selectedLayer = state.layers.find((l) => l.id === state.selectedId) || null;
  const targetImageLayer = selectedLayer?.type === 'image' ? selectedLayer : [...state.layers].reverse().find((l) => l.type === 'image');

  const updateLayer = (id, patch, commit = false) => {
    const next = { ...state, layers: state.layers.map((l) => (l.id === id ? { ...l, ...patch } : l)) };
    commit ? commitState(next) : setState(next);
  };

  const replaceImageSrc = (id, dataUrl) => {
    const img = new Image();
    img.onload = () => { imageCacheRef.current.set(dataUrl, img); updateLayer(id, { src: dataUrl }, true); showToast('Effect applied'); };
    img.src = dataUrl;
  };

  const deleteLayer = (id) => {
    const nextLayers = state.layers.filter((l) => l.id !== id);
    commitState({ ...state, layers: nextLayers, selectedId: nextLayers[nextLayers.length - 1]?.id || null, cropLayerId: null });
  };

  const duplicateSelected = () => {
    if (!selectedLayer) return;
    const copy = { ...selectedLayer, id: uid(selectedLayer.type), name: `${selectedLayer.name} Copy`, x: selectedLayer.x + 28, y: selectedLayer.y + 28 };
    commitState({ ...state, layers: [...state.layers, copy], selectedId: copy.id });
  };

  const moveOrder = (dir) => {
    if (!selectedLayer) return;
    const idx = state.layers.findIndex((l) => l.id === selectedLayer.id);
    const to = idx + dir;
    if (idx < 0 || to < 0 || to >= state.layers.length) return;
    const next = [...state.layers]; [next[idx], next[to]] = [next[to], next[idx]];
    commitState({ ...state, layers: next });
  };

  const applyCropRatio = (ratio) => {
    if (!selectedLayer || selectedLayer.type !== 'image') return;
    if (!ratio) { showToast('Free crop active'); return; }
    const oc = selectedLayer.crop || { t: 0, b: 0, l: 0, r: 0 };
    const fullW = selectedLayer.w / Math.max(0.05, 1 - oc.l - oc.r), fullH = selectedLayer.h / Math.max(0.05, 1 - oc.t - oc.b);
    let tw = fullW, th = fullW / ratio;
    if (th > fullH) { th = fullH; tw = fullH * ratio; }
    const nl = Math.max(0, (1 - tw / fullW) / 2), nt = Math.max(0, (1 - th / fullH) / 2);
    updateLayer(selectedLayer.id, { w: Math.round(tw), h: Math.round(th), crop: { t: nt, b: nt, l: nl, r: nl } }, true);
  };

  return (
    <div className="app-shell" dir={lang === 'ar' ? 'rtl' : 'ltr'} onClick={() => ctxMenu && setCtxMenu(null)}>
      <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhotoFile} />

      <TopBar
        workspace={workspace} setWorkspace={(w) => { setWorkspace(w); setShowPanel(true); }}
        showTools={showTools} setShowTools={setShowTools}
        showPanel={showPanel} setShowPanel={setShowPanel}
        lang={lang} setLang={setLang}
        onUploadPhoto={() => fileInputRef.current?.click()}
        onOpenModal={setActiveModal}
      />

      <main className="workspace-main">
        {showTools && (
          <nav className="tools-rail">
            <button className={`tool-btn ${toolMode === 'select' ? 'active' : ''}`} onClick={() => setToolMode('select')}><MousePointer2 size={16} /><span>Select</span></button>
            <button className={`tool-btn ${toolMode === 'pan' ? 'active' : ''}`} onClick={() => setToolMode('pan')}><Hand size={16} /><span>Pan</span></button>
            <button className={`tool-btn ${toolMode === 'draw' ? 'active' : ''}`} onClick={() => setToolMode('draw')}><Brush size={16} /><span>Draw</span></button>
            <button className="tool-btn" onClick={() => fileInputRef.current?.click()}><ImageIcon size={16} /><span>Photo</span></button>
            <button className="tool-btn" onClick={() => {
              const l = { id: uid('txt'), type: 'text', name: 'New Title', text: lang === 'ar' ? 'عنوان جديد' : 'NEW TITLE', x: state.canvas.width / 2, y: state.canvas.height / 2, w: 540, h: 90, fontSize: 64, fontFamily: 'Cairo', fontWeight: '800', color: '#FFFFFF', align: 'center', rotation: 0, opacity: 1, shadow: true, blendMode: 'source-over', visible: true, locked: false };
              commitState({ ...state, layers: [...state.layers, l], selectedId: l.id });
            }}><Type size={16} /><span>Text</span></button>
            <button className="tool-btn" onClick={() => {
              const l = { id: uid('shp'), type: 'shape', shape: 'rect', name: 'Card', x: state.canvas.width / 2, y: state.canvas.height / 2, w: 340, h: 200, fill: brushColor, stroke: 'transparent', strokeWidth: 0, radius: 24, rotation: 0, opacity: 0.9, blendMode: 'source-over', visible: true, locked: false };
              commitState({ ...state, layers: [...state.layers, l], selectedId: l.id });
            }}><Square size={16} /><span>Shape</span></button>
            <button className="tool-btn" onClick={() => setActiveModal('removebg')}><Scissors size={16} /><span>Cut BG</span></button>
            <button className="tool-btn" onClick={() => setActiveModal('mesh')}><Palette size={16} /><span>Mesh</span></button>
            <button className="tool-btn" onClick={() => setActiveModal('fx')}><Sliders size={16} /><span>FX</span></button>
            <button className="tool-btn" onClick={() => setActiveModal('hub')}><Sparkles size={16} /><span>Hub</span></button>
            {toolMode === 'draw' && (
              <div style={{ width: '100%', paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <input type="color" value={brushColor} onChange={(e) => setBrushColor(e.target.value)} style={{ height: 26 }} />
                <input type="range" min="3" max="42" value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} />
              </div>
            )}
          </nav>
        )}

        <CanvasStage
          state={state} imageCache={imageCacheRef.current} zoom={zoom} setZoom={setZoom}
          toolMode={toolMode} brushColor={brushColor} brushSize={brushSize}
          onSelectLayer={(id) => setState((s) => ({ ...s, selectedId: id, cropLayerId: s.cropLayerId === id ? id : null }))}
          onMutateLayer={(id, patch) => updateLayer(id, patch, false)}
          onAddPathLayer={(points) => commitState({ ...state, layers: [...state.layers, { id: uid('path'), type: 'path', name: 'Brush Stroke', points, color: brushColor, lineWidth: brushSize, x: 0, y: 0, w: state.canvas.width, h: state.canvas.height, rotation: 0, opacity: 1, visible: true, locked: false }] })}
          onCommitHistory={() => commitState(state)}
          onEnterCrop={(id) => setState((s) => ({ ...s, selectedId: id, cropLayerId: id }))}
          onContextMenuOpen={(x, y) => setCtxMenu({ x, y })}
        >
          <StageHud
            lang={lang} canUndo={histIdx > 0} canRedo={histIdx < history.length - 1}
            historyStep={histIdx + 1} historyTotal={history.length} onUndo={undo} onRedo={redo}
            zoom={zoom} setZoom={setZoom} onFit={() => setZoom(1)} toolMode={toolMode} setToolMode={setToolMode}
            onOpenHub={() => setActiveModal('hub')}
            selectedLayer={selectedLayer} cropLayerId={state.cropLayerId}
            onToggleCrop={() => selectedLayer?.type === 'image' && setState((s) => ({ ...s, cropLayerId: s.cropLayerId ? null : selectedLayer.id }))}
            onCropRatio={applyCropRatio}
            onCropReset={() => selectedLayer && updateLayer(selectedLayer.id, { crop: { t: 0, b: 0, l: 0, r: 0 } }, true)}
            onCropDone={() => { setState((s) => ({ ...s, cropLayerId: null })); commitState({ ...state, cropLayerId: null }); }}
            onCenter={() => selectedLayer && updateLayer(selectedLayer.id, { x: Math.round(state.canvas.width / 2), y: Math.round(state.canvas.height / 2) }, true)}
            onDuplicate={duplicateSelected} onBringForward={() => moveOrder(1)}
            onToggleLock={() => selectedLayer && updateLayer(selectedLayer.id, { locked: !selectedLayer.locked }, true)}
            onDelete={() => selectedLayer && deleteLayer(selectedLayer.id)}
          />
        </CanvasStage>

        {showPanel && (
          <InspectorPanel
            state={state} selectedLayer={selectedLayer} customFonts={customFonts} onUploadFonts={handleUploadFonts}
            onSelect={(id) => setState((s) => ({ ...s, selectedId: id }))} onUpdateLayer={updateLayer} onDeleteLayer={deleteLayer}
            onAddText={() => {
              const l = { id: uid('txt'), type: 'text', name: 'Headline', text: lang === 'ar' ? 'نص احترافي' : 'PRO TITLE', x: state.canvas.width / 2, y: state.canvas.height / 2, w: 540, h: 90, fontSize: 64, fontFamily: 'Cairo', fontWeight: '800', color: '#FFFFFF', align: 'center', rotation: 0, opacity: 1, shadow: true, blendMode: 'source-over', visible: true, locked: false };
              commitState({ ...state, layers: [...state.layers, l], selectedId: l.id });
            }}
            onAddShape={() => {
              const l = { id: uid('shp'), type: 'shape', shape: 'rect', name: 'Accent Card', x: state.canvas.width / 2, y: state.canvas.height / 2, w: 320, h: 180, fill: '#00D4FF', stroke: 'transparent', strokeWidth: 0, radius: 22, rotation: 0, opacity: 0.9, blendMode: 'source-over', visible: true, locked: false };
              commitState({ ...state, layers: [...state.layers, l], selectedId: l.id });
            }}
            onStampLogo={() => addImageLayerFromSrc('./numotix-logo-full.png', 'NUMOTIX Logo', 360, 369)}
            onToggleOverlay={(k, v) => setState((s) => ({ ...s, overlays: { ...s.overlays, [k]: v } }))}
            onAutoEnhance={() => targetImageLayer && updateLayer(targetImageLayer.id, { exposure: 6, brightness: 104, contrast: 114, saturation: 116 }, true)}
          />
        )}
      </main>

      {ctxMenu && selectedLayer && (
        <div className="ctx-menu" style={{ left: Math.min(ctxMenu.x, window.innerWidth - 205), top: Math.min(ctxMenu.y, window.innerHeight - 260) }} onClick={(e) => e.stopPropagation()}>
          <button className="ctx-item" onClick={() => { duplicateSelected(); setCtxMenu(null); }}>Duplicate</button>
          <button className="ctx-item" onClick={() => { setCopiedStyle({ opacity: selectedLayer.opacity, blendMode: selectedLayer.blendMode, shadow: selectedLayer.shadow, color: selectedLayer.color, fill: selectedLayer.fill }); showToast('Style copied'); setCtxMenu(null); }}>Copy Style</button>
          <button className="ctx-item" onClick={() => { if (copiedStyle) updateLayer(selectedLayer.id, copiedStyle, true); setCtxMenu(null); }}>Paste Style</button>
          <button className="ctx-item" onClick={() => { moveOrder(1); setCtxMenu(null); }}>Bring Forward</button>
          <button className="ctx-item" onClick={() => { moveOrder(-1); setCtxMenu(null); }}>Send Backward</button>
          <button className="ctx-item" onClick={() => { updateLayer(selectedLayer.id, { flipH: !selectedLayer.flipH }, true); setCtxMenu(null); }}>Flip Horizontal</button>
          <button className="ctx-item danger" onClick={() => { deleteLayer(selectedLayer.id); setCtxMenu(null); }}>Delete Layer</button>
        </div>
      )}

      {activeModal === 'hub' && <StudiosHubModal onClose={() => setActiveModal(null)} onSelect={setActiveModal} onStampLogo={() => addImageLayerFromSrc('./numotix-logo-full.png', 'NUMOTIX Logo', 360, 369)} />}
      {activeModal === 'cmd' && <CommandPaletteModal onClose={() => setActiveModal(null)} onSelect={setActiveModal} />}
      {activeModal === 'removebg' && <RemoveBgModal targetLayer={targetImageLayer} imageCache={imageCacheRef.current} onClose={() => setActiveModal(null)} onApplyDataUrl={replaceImageSrc} />}
      {activeModal === 'lut' && <LutModal targetLayer={targetImageLayer} onClose={() => setActiveModal(null)} onApplyLut={(l) => targetImageLayer && updateLayer(targetImageLayer.id, { brightness: l.b, contrast: l.c, saturation: l.s, hue: l.h, warmth: l.w }, true)} />}
      {activeModal === 'duotone' && <DuotoneModal targetLayer={targetImageLayer} imageCache={imageCacheRef.current} onClose={() => setActiveModal(null)} onApplyDataUrl={replaceImageSrc} />}
      {activeModal === 'pattern' && <PatternModal canvasSize={state.canvas} onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'watermark' && <WatermarkModal canvasSize={state.canvas} onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'mesh' && <MeshStudioModal mesh={state.mesh} onClose={() => setActiveModal(null)} onApplyBg={(m) => commitState({ ...state, mesh: m, canvas: { ...state.canvas, bgType: 'mesh' } })} />}
      {activeModal === 'fx' && <FxLabModal targetLayer={targetImageLayer} imageCache={imageCacheRef.current} onClose={() => setActiveModal(null)} onApplyDataUrl={replaceImageSrc} />}
      {activeModal === 'charts' && <ChartsModal onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'barcode' && <BarcodeModal onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'qr' && <QrModal onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'textfx' && <TextFxModal onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'light' && <LightFxModal canvasSize={state.canvas} onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'badge' && <BadgeModal onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'frame' && <FrameModal canvasSize={state.canvas} onClose={() => setActiveModal(null)} onAddImageLayer={addImageLayerFromSrc} />}
      {activeModal === 'templates' && <TemplatesModal onClose={() => setActiveModal(null)} onApplyTemplate={(t) => {
        const W = state.canvas.width, H = state.canvas.height;
        commitState({
          ...state,
          canvas: { ...state.canvas, bgType: 'gradient', bgColor: t.bg1, bgColor2: t.bg2, bgAngle: 145 },
          layers: [
            { id: uid('shp'), type: 'shape', shape: 'circle', name: 'Glow', x: W / 2, y: H * 0.45, w: W * 0.62, h: W * 0.62, fill: t.accent, stroke: 'transparent', strokeWidth: 0, radius: 0, rotation: 0, opacity: 0.14, blendMode: 'screen', visible: true, locked: false },
            { id: uid('txt'), type: 'text', name: 'Headline', text: t.title, x: W / 2, y: H * 0.42, w: W * 0.85, h: H * 0.18, fontSize: Math.round(W * 0.08), fontFamily: 'Cairo', fontWeight: '900', color: '#FFFFFF', align: 'center', rotation: 0, opacity: 1, shadow: true, blendMode: 'source-over', visible: true, locked: false },
            { id: uid('txt'), type: 'text', name: 'Subtitle', text: t.sub, x: W / 2, y: H * 0.58, w: W * 0.8, h: H * 0.1, fontSize: Math.round(W * 0.032), fontFamily: 'Cairo', fontWeight: '500', color: '#CBD5E1', align: 'center', rotation: 0, opacity: 0.92, shadow: false, blendMode: 'source-over', visible: true, locked: false },
            { id: uid('shp'), type: 'shape', shape: 'rect', name: 'CTA BG', x: W / 2, y: H * 0.74, w: W * 0.34, h: H * 0.08, fill: t.accent, stroke: 'transparent', strokeWidth: 0, radius: 999, rotation: 0, opacity: 1, blendMode: 'source-over', visible: true, locked: false },
            { id: uid('txt'), type: 'text', name: 'CTA', text: t.cta, x: W / 2, y: H * 0.74, w: W * 0.32, h: H * 0.06, fontSize: Math.round(W * 0.028), fontFamily: 'Cairo', fontWeight: '800', color: '#061018', align: 'center', rotation: 0, opacity: 1, shadow: false, blendMode: 'source-over', visible: true, locked: false },
          ],
          selectedId: null,
        });
      }} />}
      {activeModal === 'mockup' && <MockupModal state={state} imageCache={imageCacheRef.current} onClose={() => setActiveModal(null)} />}
      {activeModal === 'palette' && <PaletteModal onClose={() => setActiveModal(null)} onApplyBg={(hex) => commitState({ ...state, canvas: { ...state.canvas, bgType: 'solid', bgColor: hex } })} onApplyLayerColor={(hex) => selectedLayer && updateLayer(selectedLayer.id, selectedLayer.type === 'text' ? { color: hex } : { fill: hex }, true)} />}
      {activeModal === 'resize' && <ResizeModal canvas={state.canvas} onClose={() => setActiveModal(null)} onResize={(nw, nh, autoFit) => {
        const ow = state.canvas.width, oh = state.canvas.height, sc = Math.min(nw / ow, nh / oh);
        const nextLayers = autoFit ? state.layers.map((l) => ({ ...l, x: Math.round((l.x / ow) * nw), y: Math.round((l.y / oh) * nh), w: Math.max(24, Math.round(l.w * sc)), h: Math.max(20, Math.round(l.h * sc)), ...(l.fontSize ? { fontSize: Math.max(12, Math.round(l.fontSize * sc)) } : {}) })) : state.layers;
        commitState({ ...state, canvas: { ...state.canvas, width: nw, height: nh }, layers: nextLayers });
        showToast(`Resized to ${nw} × ${nh}`);
      }} />}
      {activeModal === 'export' && <ExportModal state={state} imageCache={imageCacheRef.current} onClose={() => setActiveModal(null)} onToast={showToast} />}

      {toast && <div className="toast-pill">{toast}</div>}
    </div>
  );
}
