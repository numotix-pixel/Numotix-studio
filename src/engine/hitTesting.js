export function toLocalCoords(pt, layer) {
  const dx = pt.x - layer.x;
  const dy = pt.y - layer.y;
  const rad = -((layer.rotation || 0) * Math.PI) / 180;
  return {
    x: dx * Math.cos(rad) - dy * Math.sin(rad),
    y: dx * Math.sin(rad) + dy * Math.cos(rad),
  };
}

export function hitTestHandles(pt, layer, scale = 1) {
  if (!layer || layer.locked) return null;
  const local = toLocalCoords(pt, layer);
  const hw = layer.w / 2;
  const hh = layer.h / 2;
  const inv = 1 / Math.max(0.15, scale);
  const cornerR = Math.max(18, 22 * inv);
  const rotOffset = Math.max(30, 36 * inv);

  if (Math.hypot(local.x, local.y - (-hh - rotOffset)) <= cornerR) return 'rotate';
  const corners = [
    { id: 'nw', x: -hw, y: -hh }, { id: 'ne', x: hw, y: -hh },
    { id: 'se', x: hw, y: hh }, { id: 'sw', x: -hw, y: hh },
  ];
  for (const h of corners) {
    if (Math.hypot(local.x - h.x, local.y - h.y) <= cornerR) return h.id;
  }
  const barAlongX = Math.min(Math.max(24, 32 * inv), Math.max(12, hw - cornerR * 0.5));
  const barAlongY = Math.min(Math.max(24, 32 * inv), Math.max(12, hh - cornerR * 0.5));
  const barThick = Math.max(16, 20 * inv);
  if (Math.abs(local.x) <= barAlongX && Math.abs(local.y - -hh) <= barThick) return 'n';
  if (Math.abs(local.x) <= barAlongX && Math.abs(local.y - hh) <= barThick) return 's';
  if (Math.abs(local.y) <= barAlongY && Math.abs(local.x - -hw) <= barThick) return 'w';
  if (Math.abs(local.y) <= barAlongY && Math.abs(local.x - hw) <= barThick) return 'e';
  return null;
}

export function hitTestLayers(pt, layers) {
  for (let i = layers.length - 1; i >= 0; i--) {
    const l = layers[i];
    if (!l.visible) continue;
    const local = toLocalCoords(pt, l);
    if (Math.abs(local.x) <= l.w / 2 + 12 && Math.abs(local.y) <= l.h / 2 + 12) return l;
  }
  return null;
}

export function getHandleCursor(handle, rotation = 0) {
  if (handle === 'rotate') return 'grab';
  const base = { e: 0, se: 45, s: 90, sw: 135, w: 180, nw: 225, n: 270, ne: 315 }[handle] ?? 0;
  const a = (((base + rotation) % 180) + 180) % 180;
  if (a < 22.5 || a >= 157.5) return 'ew-resize';
  if (a < 67.5) return 'nwse-resize';
  if (a < 112.5) return 'ns-resize';
  return 'nesw-resize';
}
