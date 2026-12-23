export function drawMeshBackground(ctx, width, height, mesh) {
  ctx.save();
  ctx.fillStyle = mesh.colors[0] || '#070B14';
  ctx.fillRect(0, 0, width, height);
  const radius = Math.max(width, height) * ((mesh.spread || 72) / 100);
  for (let i = 0; i < 3; i++) {
    const orb = mesh.orbs[i] || { x: 0.5, y: 0.5 };
    const grad = ctx.createRadialGradient(orb.x * width, orb.y * height, 0, orb.x * width, orb.y * height, radius);
    grad.addColorStop(0, mesh.colors[i + 1] || '#00D4FF');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.globalCompositeOperation = 'source-over';
  if (mesh.grain > 0) {
    const step = Math.max(2, Math.round(Math.min(width, height) / 260));
    ctx.globalAlpha = Math.min(0.22, mesh.grain / 180);
    for (let y = 0; y < height; y += step * 2) {
      for (let x = 0; x < width; x += step * 2) {
        const n = ((x * 73856093) ^ (y * 19349663)) & 255;
        ctx.fillStyle = n > 128 ? '#FFFFFF' : '#000000';
        ctx.fillRect(x, y, step, step);
      }
    }
  }
  ctx.restore();
}

export function drawScene(ctx, state, imageCache, includeOverlays = true, viewScale = 1, activeMode = null) {
  const { width, height, bgType, bgColor, bgColor2, bgAngle } = state.canvas;
  ctx.save();
  ctx.clearRect(0, 0, width, height);

  if (bgType === 'solid') {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);
  } else if (bgType === 'gradient') {
    const rad = ((bgAngle || 135) * Math.PI) / 180;
    const dx = Math.cos(rad) * width * 0.5;
    const dy = Math.sin(rad) * height * 0.5;
    const grad = ctx.createLinearGradient(width / 2 - dx, height / 2 - dy, width / 2 + dx, height / 2 + dy);
    grad.addColorStop(0, bgColor);
    grad.addColorStop(1, bgColor2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  } else if (bgType === 'mesh') {
    drawMeshBackground(ctx, width, height, state.mesh);
  }

  for (const layer of state.layers) {
    if (!layer.visible) continue;
    ctx.save();
    ctx.globalAlpha = layer.opacity ?? 1;
    ctx.globalCompositeOperation = layer.blendMode || 'source-over';
    ctx.translate(layer.x, layer.y);
    ctx.rotate(((layer.rotation || 0) * Math.PI) / 180);
    ctx.scale(layer.flipH ? -1 : 1, layer.flipV ? -1 : 1);

    const hw = layer.w / 2;
    const hh = layer.h / 2;

    if (layer.shadow) {
      ctx.shadowColor = 'rgba(0,0,0,0.58)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 10;
    }

    if (layer.type === 'shape') {
      ctx.fillStyle = layer.fill || '#00D4FF';
      ctx.beginPath();
      if (layer.shape === 'circle') ctx.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
      else ctx.roundRect(-hw, -hh, layer.w, layer.h, layer.radius || 0);
      ctx.fill();
      if ((layer.strokeWidth || 0) > 0) {
        ctx.strokeStyle = layer.stroke || '#FFFFFF';
        ctx.lineWidth = layer.strokeWidth;
        ctx.stroke();
      }
    } else if (layer.type === 'text') {
      const styleStr = layer.italic ? 'italic ' : '';
      const rawText = layer.uppercase ? String(layer.text || '').toUpperCase() : String(layer.text || '');
      ctx.fillStyle = layer.color || '#FFFFFF';
      ctx.font = `${styleStr}${layer.fontWeight || '800'} ${layer.fontSize || 64}px "${layer.fontFamily || 'Inter'}", Cairo, sans-serif`;
      ctx.textAlign = layer.align || 'center';
      ctx.textBaseline = 'middle';
      const lines = rawText.split('\n');
      const lh = (layer.fontSize || 64) * 1.15;
      const startY = -((lines.length - 1) * lh) / 2;
      lines.forEach((line, idx) => {
        const ly = startY + idx * lh;
        ctx.fillText(line, 0, ly);
        if (layer.underline) {
          const tw = ctx.measureText(line).width;
          ctx.fillRect(-tw / 2, ly + (layer.fontSize || 64) * 0.42, tw, Math.max(2, (layer.fontSize || 64) * 0.06));
        }
      });
    } else if (layer.type === 'path' && Array.isArray(layer.points) && layer.points.length > 1) {
      ctx.strokeStyle = layer.color || '#00D4FF';
      ctx.lineWidth = layer.lineWidth || 10;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      layer.points.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    } else if (layer.type === 'image') {
      const img = imageCache.get(layer.src);
      if (img) {
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const cp = layer.crop || { t: 0, b: 0, l: 0, r: 0 };
        const sx = iw * (cp.l || 0);
        const sy = ih * (cp.t || 0);
        const sw = Math.max(4, iw * Math.max(0.02, 1 - (cp.l || 0) - (cp.r || 0)));
        const sh = Math.max(4, ih * Math.max(0.02, 1 - (cp.t || 0) - (cp.b || 0)));
        const br = Math.max(10, Math.round((layer.brightness ?? 100) * (1 + (layer.exposure ?? 0) / 100)));
        const parts = [`brightness(${br}%)`, `contrast(${layer.contrast ?? 100}%)`, `saturate(${layer.saturation ?? 100}%)`];
        if ((layer.warmth || 0) > 0) parts.push(`sepia(${layer.warmth}%)`);
        if ((layer.hue || 0) !== 0) parts.push(`hue-rotate(${layer.hue}deg)`);
        if ((layer.blur || 0) > 0) parts.push(`blur(${layer.blur}px)`);
        ctx.filter = parts.join(' ');
        if ((layer.radius || 0) > 0) {
          ctx.beginPath(); ctx.roundRect(-hw, -hh, layer.w, layer.h, layer.radius); ctx.clip();
        }
        ctx.drawImage(img, sx, sy, sw, sh, -hw, -hh, layer.w, layer.h);
        ctx.filter = 'none';
      }
    }
    ctx.restore();
  }

  if (includeOverlays) {
    const inv = 1 / Math.max(0.15, viewScale);
    if (state.overlays.safeZone) {
      ctx.save();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
      ctx.fillRect(0, 0, width, height * 0.14);
      ctx.fillRect(0, height * 0.78, width, height * 0.22);
      ctx.fillRect(width * 0.84, height * 0.14, width * 0.16, height * 0.64);
      ctx.strokeStyle = '#00D4FF'; ctx.lineWidth = 1.5 * inv; ctx.setLineDash([8 * inv, 6 * inv]);
      ctx.strokeRect(width * 0.04, height * 0.14, width * 0.8, height * 0.64);
      ctx.restore();
    }
    if (state.overlays.golden) {
      ctx.save();
      const phi = 0.61803398875;
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.82)'; ctx.lineWidth = 1.4 * inv;
      ctx.beginPath();
      ctx.moveTo(width * (1 - phi), 0); ctx.lineTo(width * (1 - phi), height);
      ctx.moveTo(width * phi, 0); ctx.lineTo(width * phi, height);
      ctx.moveTo(0, height * (1 - phi)); ctx.lineTo(width, height * (1 - phi));
      ctx.moveTo(0, height * phi); ctx.lineTo(width, height * phi);
      ctx.stroke();
      ctx.restore();
    }
    if (state.overlays.crosshair) {
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.75)'; ctx.lineWidth = 1.2 * inv; ctx.setLineDash([5 * inv, 5 * inv]);
      ctx.beginPath(); ctx.moveTo(width / 2, 0); ctx.lineTo(width / 2, height); ctx.moveTo(0, height / 2); ctx.lineTo(width, height / 2); ctx.stroke();
      ctx.restore();
    }

    const sel = state.layers.find((l) => l.id === state.selectedId);
    if (sel && sel.visible && sel.type !== 'path') {
      const isCrop = state.cropLayerId === sel.id && sel.type === 'image';
      const hw = sel.w / 2, hh = sel.h / 2;
      const hr = Math.max(7, 8.5 * inv), rotOffset = Math.max(30, 36 * inv);
      ctx.save();
      ctx.translate(sel.x, sel.y);
      ctx.rotate(((sel.rotation || 0) * Math.PI) / 180);

      if (isCrop) {
        const img = imageCache.get(sel.src);
        const cp = sel.crop || { t: 0, b: 0, l: 0, r: 0 };
        const fullW = sel.w / Math.max(0.05, 1 - (cp.l || 0) - (cp.r || 0));
        const fullH = sel.h / Math.max(0.05, 1 - (cp.t || 0) - (cp.b || 0));
        if (img) {
          ctx.save();
          ctx.globalAlpha = 0.28;
          if (sel.flipH || sel.flipV) ctx.scale(sel.flipH ? -1 : 1, sel.flipV ? -1 : 1);
          ctx.drawImage(img, -hw - (cp.l || 0) * fullW, -hh - (cp.t || 0) * fullH, fullW, fullH);
          ctx.restore();
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = inv;
        ctx.beginPath();
        ctx.moveTo(-hw + sel.w / 3, -hh); ctx.lineTo(-hw + sel.w / 3, hh);
        ctx.moveTo(-hw + (sel.w * 2) / 3, -hh); ctx.lineTo(-hw + (sel.w * 2) / 3, hh);
        ctx.moveTo(-hw, -hh + sel.h / 3); ctx.lineTo(hw, -hh + sel.h / 3);
        ctx.moveTo(-hw, -hh + (sel.h * 2) / 3); ctx.lineTo(hw, -hh + (sel.h * 2) / 3);
        ctx.stroke();
      }

      ctx.strokeStyle = isCrop ? '#00D4FF' : '#0A84FF';
      ctx.lineWidth = Math.max(1.8, 2.2 * inv);
      ctx.strokeRect(-hw, -hh, sel.w, sel.h);

      if (!sel.locked) {
        ctx.beginPath(); ctx.moveTo(0, -hh); ctx.lineTo(0, -hh - rotOffset); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, -hh - rotOffset, hr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].forEach(([x, y]) => {
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, hr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
        [[0, -hh, 28 * inv, 7 * inv], [0, hh, 28 * inv, 7 * inv], [-hw, 0, 7 * inv, 28 * inv], [hw, 0, 7 * inv, 28 * inv]].forEach(([x, y, pw, ph]) => {
          ctx.fillStyle = isCrop ? '#00D4FF' : '#FFFFFF';
          ctx.beginPath(); ctx.roundRect(x - pw / 2, y - ph / 2, pw, ph, 4 * inv); ctx.fill(); ctx.stroke();
        });
      }

      if (activeMode === 'resize' || activeMode === 'rotate' || isCrop) {
        const label = activeMode === 'rotate' ? `${Math.round(sel.rotation || 0)}°` : `${Math.round(sel.w)} × ${Math.round(sel.h)} px`;
        ctx.font = `700 ${Math.max(11, 12 * inv)}px Inter, sans-serif`;
        const tw = ctx.measureText(label).width + 18 * inv;
        const th = 22 * inv;
        ctx.fillStyle = isCrop ? '#00D4FF' : 'rgba(10,12,18,0.88)';
        ctx.beginPath(); ctx.roundRect(-tw / 2, hh + 14 * inv, tw, th, 99 * inv); ctx.fill();
        ctx.fillStyle = isCrop ? '#061018' : '#FFFFFF';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, hh + 14 * inv + th / 2);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}
