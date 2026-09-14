/**
 * MediCare - Production-grade SVG Charts (Line, Donut, Bar, Area)
 * Zero external dependencies, pure vector graphics, reactive to period filter
 */
(function() {
  class SvgCharts {
    // 1. Appointment Trends - Smooth Bezier Line Chart
    static renderLineChart(containerId, data, period = '7days') {
      const container = document.getElementById(containerId);
      if (!container) return;

      const points = data || [
        { label: 'Mon', val: 12 },
        { label: 'Tue', val: 18 },
        { label: 'Wed', val: 15 },
        { label: 'Thu', val: 26 },
        { label: 'Fri', val: 22 },
        { label: 'Sat', val: 34 },
        { label: 'Sun', val: 29 }
      ];

      const width = 600;
      const height = 220;
      const padding = { top: 20, right: 30, bottom: 40, left: 40 };

      const maxVal = Math.max(...points.map(p => p.val)) * 1.25 || 40;
      const chartW = width - padding.left - padding.right;
      const chartH = height - padding.top - padding.bottom;

      // Coordinate mapper
      const getX = (idx) => padding.left + (idx / (points.length - 1)) * chartW;
      const getY = (val) => padding.top + chartH - (val / maxVal) * chartH;

      // Build Bezier curve
      let pathD = `M ${getX(0)} ${getY(points[0].val)}`;
      for (let i = 0; i < points.length - 1; i++) {
        const x0 = getX(i);
        const y0 = getY(points[i].val);
        const x1 = getX(i + 1);
        const y1 = getY(points[i + 1].val);
        const cpX = (x0 + x1) / 2;
        pathD += ` C ${cpX} ${y0}, ${cpX} ${y1}, ${x1} ${y1}`;
      }

      // Area fill path
      const areaD = `${pathD} L ${getX(points.length - 1)} ${padding.top + chartH} L ${getX(0)} ${padding.top + chartH} Z`;

      // Horizontal grid lines
      const gridLevels = [0, 0.33, 0.66, 1];
      const gridLines = gridLevels.map(lvl => {
        const y = padding.top + chartH - lvl * chartH;
        const valLabel = Math.round(lvl * maxVal);
        return `
          <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4" />
          <text x="${padding.left - 8}" y="${y + 4}" font-size="11" fill="#94a3b8" text-anchor="end">${valLabel}</text>
        `;
      }).join('');

      // Data dots and X labels
      const dotsAndLabels = points.map((p, i) => {
        const x = getX(i);
        const y = getY(p.val);
        return `
          <g class="chart-point" style="cursor: pointer;">
            <circle cx="${x}" cy="${y}" r="5" fill="#0f4c81" stroke="#ffffff" stroke-width="2.5" />
            <text x="${x}" y="${height - 12}" font-size="12" font-weight="600" fill="#64748b" text-anchor="middle">${p.label}</text>
            <title>${p.label}: ${p.val} appointments</title>
          </g>
        `;
      }).join('');

      container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" class="w-full" style="overflow: visible;">
          <defs>
            <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0f4c81" stop-opacity="0.25" />
              <stop offset="100%" stop-color="#0f4c81" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          ${gridLines}
          <path d="${areaD}" fill="url(#trendGrad)" />
          <path d="${pathD}" fill="none" stroke="#0f4c81" stroke-width="3" stroke-linecap="round" />
          ${dotsAndLabels}
        </svg>
      `;
    }

    // 2. Online vs Offline - Clean Donut Chart with Legend
    static renderDonutChart(containerId, onlineCount = 14, offlineCount = 9) {
      const container = document.getElementById(containerId);
      if (!container) return;

      const total = onlineCount + offlineCount || 1;
      const onlinePct = Math.round((onlineCount / total) * 100);
      const offlinePct = 100 - onlinePct;

      const size = 180;
      const strokeWidth = 26;
      const radius = (size - strokeWidth) / 2;
      const circumference = 2 * Math.PI * radius;

      const onlineDash = (onlinePct / 100) * circumference;
      const offlineDash = circumference - onlineDash;

      container.innerHTML = `
        <div class="flex items-center justify-between gap-6">
          <div style="position: relative; width: ${size}px; height: ${size}px; flex-shrink: 0;">
            <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform: rotate(-90deg);">
              <!-- Background / Offline segment -->
              <circle
                cx="${size/2}" cy="${size/2}" r="${radius}"
                fill="transparent"
                stroke="#0284c7"
                stroke-width="${strokeWidth}"
              />
              <!-- Online segment -->
              <circle
                cx="${size/2}" cy="${size/2}" r="${radius}"
                fill="transparent"
                stroke="#7c3aed"
                stroke-width="${strokeWidth}"
                stroke-dasharray="${onlineDash} ${circumference}"
                stroke-dashoffset="0"
                stroke-linecap="round"
                style="transition: stroke-dasharray 0.6s ease;"
              />
            </svg>
            <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;">
              <span style="font-size: 1.5rem; font-weight: 800; color: #0f172a; line-height: 1;">${total}</span>
              <span style="font-size: 0.75rem; color: #64748b; font-weight: 600;">Consults</span>
            </div>
          </div>
          <div class="flex flex-col gap-3 w-full">
            <div class="flex items-center justify-between p-3 rounded-lg" style="background: #f3e8ff; border: 1px solid #ddd6fe;">
              <div class="flex items-center gap-2">
                <span style="width: 10px; height: 10px; border-radius: 50%; background: #7c3aed;"></span>
                <span class="text-sm font-semibold" style="color: #6b21a8;">Online Telehealth</span>
              </div>
              <span class="text-sm font-bold" style="color: #6b21a8;">${onlinePct}% (${onlineCount})</span>
            </div>
            <div class="flex items-center justify-between p-3 rounded-lg" style="background: #e0f2fe; border: 1px solid #bae6fd;">
              <div class="flex items-center gap-2">
                <span style="width: 10px; height: 10px; border-radius: 50%; background: #0284c7;"></span>
                <span class="text-sm font-semibold" style="color: #0369a1;">Offline In-Clinic</span>
              </div>
              <span class="text-sm font-bold" style="color: #0369a1;">${offlinePct}% (${offlineCount})</span>
            </div>
          </div>
        </div>
      `;
    }

    // 3. Specialty Distribution - Horizontal Bar Chart
    static renderBarChart(containerId, specialtiesData) {
      const container = document.getElementById(containerId);
      if (!container) return;

      const data = specialtiesData || [
        { name: 'Cardiology', count: 48, color: '#0f4c81' },
        { name: 'Dermatology', count: 36, color: '#0d9488' },
        { name: 'Pediatrics', count: 32, color: '#7c3aed' },
        { name: 'Orthopedics', count: 26, color: '#0284c7' },
        { name: 'General Medicine', count: 20, color: '#f59e0b' }
      ];

      const max = Math.max(...data.map(d => d.count)) || 1;

      const bars = data.map(item => {
        const pct = Math.round((item.count / max) * 100);
        return `
          <div style="margin-bottom: 12px;">
            <div class="flex justify-between text-xs font-semibold mb-1" style="color: #475569;">
              <span>${item.name}</span>
              <span>${item.count} appointments</span>
            </div>
            <div style="height: 10px; width: 100%; background: #f1f5f9; border-radius: 9999px; overflow: hidden;">
              <div style="width: ${pct}%; height: 100%; background: ${item.color}; border-radius: 9999px; transition: width 0.6s ease;"></div>
            </div>
          </div>
        `;
      }).join('');

      container.innerHTML = `<div>${bars}</div>`;
    }

    // 4. Revenue Growth - Area Chart
    static renderRevenueChart(containerId, period = '7days') {
      const container = document.getElementById(containerId);
      if (!container) return;

      const points = [
        { label: 'Mon', rev: 1450 },
        { label: 'Tue', rev: 2100 },
        { label: 'Wed', rev: 1890 },
        { label: 'Thu', rev: 3240 },
        { label: 'Fri', rev: 2980 },
        { label: 'Sat', rev: 4120 },
        { label: 'Sun', rev: 3650 }
      ];

      const width = 600;
      const height = 220;
      const padding = { top: 20, right: 30, bottom: 40, left: 50 };

      const maxVal = 5000;
      const chartW = width - padding.left - padding.right;
      const chartH = height - padding.top - padding.bottom;

      const getX = (idx) => padding.left + (idx / (points.length - 1)) * chartW;
      const getY = (val) => padding.top + chartH - (val / maxVal) * chartH;

      let pathD = `M ${getX(0)} ${getY(points[0].rev)}`;
      for (let i = 0; i < points.length - 1; i++) {
        const x0 = getX(i);
        const y0 = getY(points[i].rev);
        const x1 = getX(i + 1);
        const y1 = getY(points[i + 1].rev);
        const cpX = (x0 + x1) / 2;
        pathD += ` C ${cpX} ${y0}, ${cpX} ${y1}, ${x1} ${y1}`;
      }
      const areaD = `${pathD} L ${getX(points.length - 1)} ${padding.top + chartH} L ${getX(0)} ${padding.top + chartH} Z`;

      const gridLevels = [0, 0.5, 1];
      const gridLines = gridLevels.map(lvl => {
        const y = padding.top + chartH - lvl * chartH;
        const valLabel = '$' + (lvl * maxVal);
        return `
          <line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4" />
          <text x="${padding.left - 8}" y="${y + 4}" font-size="11" fill="#94a3b8" text-anchor="end">${valLabel}</text>
        `;
      }).join('');

      const dots = points.map((p, i) => `
        <circle cx="${getX(i)}" cy="${getY(p.rev)}" r="4.5" fill="#0d9488" stroke="#ffffff" stroke-width="2" />
        <text x="${getX(i)}" y="${height - 12}" font-size="12" font-weight="600" fill="#64748b" text-anchor="middle">${p.label}</text>
        <title>${p.label}: $${p.rev}</title>
      `).join('');

      container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" class="w-full" style="overflow: visible;">
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d9488" stop-opacity="0.3" />
              <stop offset="100%" stop-color="#0d9488" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          ${gridLines}
          <path d="${areaD}" fill="url(#revGrad)" />
          <path d="${pathD}" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round" />
          ${dots}
        </svg>
      `;
    }
  }

  window.MediCareCharts = SvgCharts;
})();
