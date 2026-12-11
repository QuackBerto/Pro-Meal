export function renderLineChart(containerId, points, options = {}) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const color = options.color || '#10B981';
  const unit = options.unit || '';
  const emptyMsg = options.emptyMsg || 'Registra al menos 2 mediciones para ver tu evolución.';
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const labelColor = isLight ? '#0F172A' : '#F8FAFC';
  const axisColor = isLight ? '#64748B' : '#94A3B8';
  const dotBg = isLight ? '#FFFFFF' : '#12151F';

  if (!points || points.length < 2) {
    el.innerHTML = `<div class="h-44 flex flex-col items-center justify-center gap-2 text-xs text-muted text-center px-6"><div class="w-10 h-10 rounded-2xl card-soft flex items-center justify-center opacity-70"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg></div><span>${emptyMsg}</span></div>`;
    return;
  }

  const w = 380, h = 160, padX = 34, padY = 26;
  const vals = points.map(p => p.value);
  let minVal = Math.min(...vals), maxVal = Math.max(...vals);
  if (minVal === maxVal) { minVal -= 1; maxVal += 1; }
  const range = maxVal - minVal;

  const coords = points.map((p, i) => ({
    x: padX + (i / (points.length - 1)) * (w - padX * 2),
    y: h - padY - ((p.value - minVal) / range) * (h - padY * 2),
    ...p
  }));

  // Smooth quadratic Bezier curve
  let pathD = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const cx = ((prev.x + curr.x) / 2).toFixed(1);
    pathD += ` Q ${cx} ${prev.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }

  const areaD = `${pathD} L ${coords[coords.length - 1].x.toFixed(1)} ${h - padY} L ${coords[0].x.toFixed(1)} ${h - padY} Z`;
  const gradId = 'grad_' + containerId;

  const dots = coords.map((c, i) => {
    const showLabel = i === 0 || i === coords.length - 1 || coords.length <= 6;
    return `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="${dotBg}" stroke="${color}" stroke-width="2.5" />
      ${showLabel ? `<text x="${c.x.toFixed(1)}" y="${(c.y - 11).toFixed(1)}" text-anchor="middle" fill="${labelColor}" font-size="10.5" font-weight="700">${c.value}${unit}</text>` : ''}
      ${(i === 0 || i === coords.length - 1) ? `<text x="${c.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" fill="${axisColor}" font-size="9.5" font-weight="600">${c.label}</text>` : ''}`;
  }).join('');

  el.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" class="w-full h-44 overflow-visible">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.28" />
          <stop offset="100%" stop-color="${color}" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="currentColor" stroke-opacity="0.08" stroke-dasharray="3 3" />
      <line x1="${padX}" y1="${((padY + (h - padY)) / 2).toFixed(1)}" x2="${w - padX}" y2="${((padY + (h - padY)) / 2).toFixed(1)}" stroke="currentColor" stroke-opacity="0.06" stroke-dasharray="3 3" />
      <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="currentColor" stroke-opacity="0.12" />
      <path d="${areaD}" fill="url(#${gradId})" />
      <path d="${pathD}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="chart-line-anim" />
      ${dots}
    </svg>`;
}
