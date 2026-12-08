export function renderLineChart(containerId, points, options = {}) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const color = options.color || '#0EA5E9';
  const unit = options.unit || '';
  const emptyMsg = options.emptyMsg || 'Registra al menos 2 mediciones para ver tu evolución.';
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const labelColor = isLight ? '#0F172A' : '#F1F5F9';
  const axisColor = isLight ? '#64748B' : '#94A3B8';
  const dotBg = isLight ? '#FFFFFF' : '#070B14';

  if (!points || points.length < 2) {
    el.innerHTML = `<div class="h-40 flex items-center justify-center text-sm text-muted text-center px-4">${emptyMsg}</div>`;
    return;
  }

  const w = 360, h = 150, padX = 32, padY = 24;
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
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.2" fill="${dotBg}" stroke="${color}" stroke-width="2.5" />
      ${showLabel ? `<text x="${c.x.toFixed(1)}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" fill="${labelColor}" font-size="10" font-weight="700">${c.value}${unit}</text>` : ''}
      ${(i === 0 || i === coords.length - 1) ? `<text x="${c.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" fill="${axisColor}" font-size="9">${c.label}</text>` : ''}`;
  }).join('');

  el.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" class="w-full h-40 overflow-visible">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.32" />
          <stop offset="100%" stop-color="${color}" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="currentColor" stroke-opacity="0.1" stroke-dasharray="3 3" />
      <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="currentColor" stroke-opacity="0.14" />
      <path d="${areaD}" fill="url(#${gradId})" />
      <path d="${pathD}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" class="chart-line-anim" />
      ${dots}
    </svg>`;
}
