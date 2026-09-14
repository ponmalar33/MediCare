/**
 * MediCare Healthcare SaaS - Crisp SVG Icon Library
 */
(function() {
  const svgWrapper = (path, size = 20, className = '') => `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-icon ${className}">
      ${path}
    </svg>
  `;

  const Icons = {
    // Brand Logo: Modern medical cross + heart
    logo: (size = 28) => `
      <svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="url(#brandGrad)" />
        <path d="M20 10V30M10 20H30" stroke="white" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M14 26C15 28 17 29.5 20 29.5C23 29.5 25 28 26 26" stroke="#ccfbf1" stroke-width="2" stroke-linecap="round"/>
        <defs>
          <linearGradient id="brandGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stop-color="#0f4c81" />
            <stop offset="1" stop-color="#0d9488" />
          </linearGradient>
        </defs>
      </svg>
    `,

    // Stethoscope
    stethoscope: (size = 20) => svgWrapper(`
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/>
      <circle cx="20" cy="10" r="2"/>
    `, size),

    // Video / Telehealth
    video: (size = 20) => svgWrapper(`
      <polygon points="23 7 16 12 23 17 23 7"/>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
    `, size),

    // Clinic / Building
    building: (size = 20) => svgWrapper(`
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
      <path d="M9 22v-4h6v4"/>
      <path d="M8 6h.01"/>
      <path d="M16 6h.01"/>
      <path d="M8 10h.01"/>
      <path d="M16 10h.01"/>
      <path d="M8 14h.01"/>
      <path d="M16 14h.01"/>
    `, size),

    // Calendar
    calendar: (size = 20) => svgWrapper(`
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    `, size),

    // Clock
    clock: (size = 20) => svgWrapper(`
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    `, size),

    // User
    user: (size = 20) => svgWrapper(`
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    `, size),

    // Star
    star: (size = 18, filled = true) => `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? '#f59e0b' : 'none'}" stroke="${filled ? '#f59e0b' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    `,

    // Shield Check
    shieldCheck: (size = 20) => svgWrapper(`
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="m9 12 2 2 4-4"/>
    `, size),

    // Check Circle
    checkCircle: (size = 20) => svgWrapper(`
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    `, size),

    // Check
    check: (size = 20) => svgWrapper(`
      <polyline points="20 6 9 17 4 12"/>
    `, size),

    // Alert Circle
    alertCircle: (size = 20) => svgWrapper(`
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    `, size),

    // X Circle
    xCircle: (size = 20) => svgWrapper(`
      <circle cx="12" cy="12" r="10"/>
      <line x1="15" y1="9" x2="9" y2="15"/>
      <line x1="9" y1="9" x2="15" y2="15"/>
    `, size),

    // Search
    search: (size = 20) => svgWrapper(`
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    `, size),

    // Filter
    filter: (size = 20) => svgWrapper(`
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
    `, size),

    // Bell / Notification
    bell: (size = 20) => svgWrapper(`
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    `, size),

    // Arrow Right
    arrowRight: (size = 20) => svgWrapper(`
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    `, size),

    // Chevron Right
    chevronRight: (size = 20) => svgWrapper(`
      <polyline points="9 18 15 12 9 6"/>
    `, size),

    // Chevron Left
    chevronLeft: (size = 20) => svgWrapper(`
      <polyline points="15 18 9 12 15 6"/>
    `, size),

    // Close
    x: (size = 20) => svgWrapper(`
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    `, size),

    // Eye / EyeOff
    eye: (size = 20) => svgWrapper(`
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    `, size),
    eyeOff: (size = 20) => svgWrapper(`
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    `, size),

    // Lock
    lock: (size = 20) => svgWrapper(`
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    `, size),

    // Map Pin
    mapPin: (size = 20) => svgWrapper(`
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    `, size),

    // Phone
    phone: (size = 20) => svgWrapper(`
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    `, size),

    // Mail
    mail: (size = 20) => svgWrapper(`
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    `, size),

    // Activity / Pulse ECG
    activity: (size = 20) => svgWrapper(`
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    `, size),

    // Trending Up
    trendingUp: (size = 20) => svgWrapper(`
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    `, size),

    // Dollar
    dollarSign: (size = 20) => svgWrapper(`
      <line x1="12" y1="1" x2="12" y2="23"/>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    `, size),

    // LogOut
    logOut: (size = 20) => svgWrapper(`
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    `, size),

    // Specialties Icons
    heartPulse: (size = 24) => svgWrapper(`
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>
    `, size),

    sparkles: (size = 24) => svgWrapper(`
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
    `, size),

    brain: (size = 24) => svgWrapper(`
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-5.04z"/>
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-5.04z"/>
    `, size),

    baby: (size = 24) => svgWrapper(`
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 15h8"/>
      <path d="M9 9h.01"/>
      <path d="M15 9h.01"/>
    `, size),

    bone: (size = 24) => svgWrapper(`
      <path d="M17 10c.7-.7 1.69-1 2.5-1a2.5 2.5 0 1 1 0 5c-.81 0-1.8-.3-2.5-1L7 20c-.7.7-1.69 1-2.5 1a2.5 2.5 0 1 1 0-5c.81 0 1.8.3 2.5 1z"/>
    `, size),

    smile: (size = 24) => svgWrapper(`
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
      <line x1="9" y1="9" x2="9.01" y2="9"/>
      <line x1="15" y1="9" x2="15.01" y2="9"/>
    `, size),

    ear: (size = 24) => svgWrapper(`
      <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/>
      <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 0 4 0"/>
    `, size),

    // Video room simulation controls
    mic: (size = 20) => svgWrapper(`
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
      <line x1="12" y1="19" x2="12" y2="23"/>
      <line x1="8" y1="23" x2="16" y2="23"/>
    `, size),

    phoneOff: (size = 20) => svgWrapper(`
      <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    `, size),

    messageSquare: (size = 20) => svgWrapper(`
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    `, size),

    fileText: (size = 20) => svgWrapper(`
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    `, size)
  };

  // Wrap in Proxy to provide an unbreakable fallback SVG for any unknown icon name
  window.MediCareIcons = new Proxy(Icons, {
    get(target, prop) {
      if (prop in target) {
        return target[prop];
      }
      return (size = 20) => svgWrapper('<circle cx="12" cy="12" r="9"/>', size);
    }
  });
})();
