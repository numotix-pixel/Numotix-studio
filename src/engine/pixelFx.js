export function applyPixelFx(srcImg, fxType, amt = 45) {
  const w = srcImg.naturalWidth || srcImg.width;
  const h = srcImg.naturalHeight || srcImg.height;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d'); c.drawImage(srcImg, 0, 0, w, h);
  const t = Math.max(0.05, Math.min(1, amt / 100));

  if (fxType === 'pixel') {
    const block = Math.max(3, Math.round(Math.min(w, h) * 0.006 + t * Math.min(w, h) * 0.055));
    const sw = Math.max(4, Math.round(w / block)), sh = Math.max(4, Math.round(h / block));
    const tmp = document.createElement('canvas'); tmp.width = sw; tmp.height = sh;
    tmp.getContext('2d').drawImage(srcImg, 0, 0, sw, sh);
    c.imageSmoothingEnabled = false; c.clearRect(0, 0, w, h); c.drawImage(tmp, 0, 0, sw, sh, 0, 0, w, h);
    return cv;
  }

  const imgData = c.getImageData(0, 0, w, h);
  const src = new Uint8ClampedArray(imgData.data);
  const dst = imgData.data;

  if (fxType === 'chromatic') {
    const shift = Math.max(2, Math.round(w * 0.032 * t));
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        const i = (row + x) * 4;
        dst[i] = src[(row + Math.min(w - 1, x + shift)) * 4];
        dst[i + 2] = src[(row + Math.max(0, x - shift)) * 4 + 2];
      }
    }
  } else if (fxType === 'glitch') {
    const slices = Math.max(5, Math.round(8 + t * 22)), maxShift = Math.round(w * 0.14 * t);
    for (let s = 0; s < slices; s++) {
      const sy = Math.floor((((s * 7919) % 1000) / 1000) * h);
      const sh = Math.max(4, Math.floor(h * (0.015 + ((s * 3571) % 100) / 2500)));
      const dx = Math.round(((((s * 4219) % 200) / 100) - 1) * maxShift);
      for (let y = sy; y < Math.min(h, sy + sh); y++) {
        const row = y * w;
        for (let x = 0; x < w; x++) {
          const nx = (x + dx + w) % w, i = (row + x) * 4;
          dst[i] = src[(row + nx) * 4];
          dst[i + 1] = src[(row + ((nx + 3) % w)) * 4 + 1];
          dst[i + 2] = src[(row + ((nx - 3 + w) % w)) * 4 + 2];
        }
      }
    }
  } else if (fxType === 'halftone') {
    const cell = Math.max(5, Math.round(6 + t * 14));
    c.fillStyle = '#0A0D14'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const i = (Math.min(h - 1, y + (cell >> 1)) * w + Math.min(w - 1, x + (cell >> 1))) * 4;
        const [r, g, b, a] = [src[i], src[i + 1], src[i + 2], src[i + 3]];
        if (a < 20) continue;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        c.fillStyle = `rgb(${r},${g},${b})`;
        c.beginPath(); c.arc(x + cell / 2, y + cell / 2, cell * 0.48 * (0.2 + 0.8 * lum), 0, Math.PI * 2); c.fill();
      }
    }
    return cv;
  } else if (fxType === 'emboss') {
    const str = 1 + t * 2.4;
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = (y * w + x) * 4, tl = ((y - 1) * w + (x - 1)) * 4, br = ((y + 1) * w + (x + 1)) * 4;
        for (let ch = 0; ch < 3; ch++) dst[i + ch] = Math.max(0, Math.min(255, 128 + (src[br + ch] - src[tl + ch]) * str));
      }
    }
  } else if (fxType === 'posterize') {
    const step = 255 / Math.max(1, Math.round(12 - t * 9) - 1);
    for (let i = 0; i < dst.length; i += 4) {
      dst[i] = Math.round(Math.round(src[i] / step) * step);
      dst[i + 1] = Math.round(Math.round(src[i + 1] / step) * step);
      dst[i + 2] = Math.round(Math.round(src[i + 2] / step) * step);
    }
  } else if (fxType === 'solarize') {
    const th = Math.round(220 - t * 140);
    for (let i = 0; i < dst.length; i += 4) {
      dst[i] = src[i] > th ? 255 - src[i] : src[i];
      dst[i + 1] = src[i + 1] > th ? 255 - src[i + 1] : src[i + 1];
      dst[i + 2] = src[i + 2] > th ? 255 - src[i + 2] : src[i + 2];
    }
  } else if (fxType === 'invert') {
    for (let i = 0; i < dst.length; i += 4) {
      dst[i] = Math.round(src[i] * (1 - t) + (255 - src[i]) * t);
      dst[i + 1] = Math.round(src[i + 1] * (1 - t) + (255 - src[i + 1]) * t);
      dst[i + 2] = Math.round(src[i + 2] * (1 - t) + (255 - src[i + 2]) * t);
    }
  }
  c.putImageData(imgData, 0, 0);
  return cv;
}

export function applyDuotone(srcImg, darkHex, lightHex) {
  const w = srcImg.naturalWidth || srcImg.width, h = srcImg.naturalHeight || srcImg.height;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d'); c.drawImage(srcImg, 0, 0, w, h);
  const parse = (hex) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  const [dr, dg, db] = parse(darkHex), [lr, lg, lb] = parse(lightHex);
  const id = c.getImageData(0, 0, w, h), d = id.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] === 0) continue;
    const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
    d[i] = Math.round(dr + (lr - dr) * lum);
    d[i + 1] = Math.round(dg + (lg - dg) * lum);
    d[i + 2] = Math.round(db + (lb - db) * lum);
  }
  c.putImageData(id, 0, 0);
  return cv;
}

export function removeBackgroundBorderBfs(srcImg, tolerance = 34, feather = 18) {
  const w = srcImg.naturalWidth || srcImg.width, h = srcImg.naturalHeight || srcImg.height;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d'); c.drawImage(srcImg, 0, 0, w, h);
  const id = c.getImageData(0, 0, w, h), d = id.data;

  // Sample average border color from 4 corners
  const sample = (x, y) => { const i = (y * w + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
  const corners = [sample(0, 0), sample(w - 1, 0), sample(0, h - 1), sample(w - 1, h - 1)];
  const bgR = corners.reduce((s, p) => s + p[0], 0) / 4;
  const bgG = corners.reduce((s, p) => s + p[1], 0) / 4;
  const bgB = corners.reduce((s, p) => s + p[2], 0) / 4;

  const dist = (i) => Math.hypot(d[i] - bgR, d[i + 1] - bgG, d[i + 2] - bgB);
  const visited = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y++) { stack.push(y * w, y * w + (w - 1)); }

  const hardT = tolerance * 1.4;
  const softT = hardT + feather * 1.5;

  while (stack.length) {
    const idx = stack.pop();
    if (visited[idx]) continue;
    visited[idx] = 1;
    const pi = idx * 4;
    const dd = dist(pi);
    if (dd <= softT) {
      d[pi + 3] = dd <= hardT ? 0 : Math.round(((dd - hardT) / Math.max(1, feather * 1.5)) * 255);
      const x = idx % w, y = (idx / w) | 0;
      if (x > 0 && !visited[idx - 1]) stack.push(idx - 1);
      if (x < w - 1 && !visited[idx + 1]) stack.push(idx + 1);
      if (y > 0 && !visited[idx - w]) stack.push(idx - w);
      if (y < h - 1 && !visited[idx + w]) stack.push(idx + w);
    }
  }
  c.putImageData(id, 0, 0);
  return cv;
}
