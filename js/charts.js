export function renderLineChart(containerId, points, options = {}) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const color = options.color || '#38BDF8';
  const unit = options.unit || '';
  const emptyMsg = options.emptyMsg || 'Registra al menos 2 mediciones para ver tu curva.';

  if (!points || points.length < 2) {
    el.innerHTML = `<div class="h-36 flex items-center justify-center text-xs text-slate-500 text-center px-4">${emptyMsg}</div>`;
    return;
  }

  const w = 320, h = 135, padX = 28, padY = 20;
  const vals = points.map(p => p.value);
  let minVal = Math.min(...vals), maxVal = Math.max(...vals);
  if (minVal === maxVal) { minVal -= 1; maxVal += 1; }
  const range = maxVal - minVal;

  const coords = points.map((p, i) => ({
    x: padX + (i / (points.length - 1)) * (w - padX * 2),
    y: h - padY - ((p.value - minVal) / range) * (h - padY * 2),
    ...p
  }));

  const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const areaD = `${pathD} L ${coords[coords.length - 1].x.toFixed(1)} ${h - padY} L ${coords[0].x.toFixed(1)} ${h - padY} Z`;
  const gradId = 'grad_' + containerId;

  const dots = coords.map((c, i) => {
    const showLabel = i === 0 || i === coords.length - 1 || coords.length <= 6;
    return `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.8" fill="#080D18" stroke="${color}" stroke-width="2.2" />
      ${showLabel ? `<text x="${c.x.toFixed(1)}" y="${(c.y - 8).toFixed(1)}" text-anchor="middle" fill="#E2E8F0" font-size="9" font-weight="600">${c.value}${unit}</text>` : ''}
      ${(i === 0 || i === coords.length - 1) ? `<text x="${c.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" fill="#64748B" font-size="8">${c.label}</text>` : ''}`;
  }).join('');

  el.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" class="w-full h-36 overflow-visible">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.32" />
          <stop offset="100%" stop-color="${color}" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3" />
      <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(255,255,255,0.08)" />
      <path d="${areaD}" fill="url(#${gradId})" />
      <path d="${pathD}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="chart-line-anim" />
      ${dots}
    </svg>`;
}
