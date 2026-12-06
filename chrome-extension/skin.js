// GitHub Plasma 3D Skin & Theme Center v2.5.3
// Default: Restored v2.0.0 Plasma 3D + WinterIsComing Box Snow, plus Change Themes Menu Bar Studio with 7 Distinct Archetypes
(() => {
  const BOX_SELECTOR =
    '.pinned-item-list-item, #user-repositories-list > ul > li, .js-yearly-contributions .border, .activity-overview-box, .h-card, .repository-content .Box, .shiva-injected-banner, .blankslate';
  const TILT_SELECTOR =
    '.pinned-item-list-item, #user-repositories-list > ul > li, .Layout-sidebar .BorderGrid-cell, .timeline-comment, .col-12.d-block.width-full.py-4.border-bottom';

  const THEMES = [
    {
      id: 'plasma-classic',
      name: 'Plasma 3D (Yours)',
      cls: '',
      bg: '#03050d',
      s1: 'rgba(11, 16, 36, 0.9)',
      s2: 'rgba(18, 10, 36, 0.88)',
      a1: '#22d3ee',
      a2: '#ec4899',
      a3: '#8b5cf6',
      text: '#f8fafc',
      muted: '#94a3b8',
      border: 'rgba(34, 211, 238, 0.48)',
      radius: '18px',
      font: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      hfont: '"Space Grotesk", "Segoe UI", sans-serif',
      bg3d: true,
      snow: true,
      tilt: true,
    },
    {
      id: 'arctic-frost',
      name: 'Arctic Frosted',
      cls: 'theme-arctic',
      bg: '#061526',
      s1: 'rgba(14, 34, 58, 0.76)',
      s2: 'rgba(8, 22, 42, 0.82)',
      a1: '#7dd3fc',
      a2: '#a5f3fc',
      a3: '#38bdf8',
      text: '#f0f9ff',
      muted: '#bae6fd',
      border: 'rgba(125, 211, 252, 0.45)',
      radius: '20px',
      font: '"Plus Jakarta Sans", -apple-system, sans-serif',
      hfont: '"Space Grotesk", sans-serif',
      bg3d: false,
      snow: true,
      tilt: true,
    },
    {
      id: 'retro-pop',
      name: 'Retro Pop Zine',
      cls: 'theme-pop-zine',
      bg: '#f7f2e7',
      s1: '#ffffff',
      s2: '#fef9c3',
      a1: '#ef4444',
      a2: '#2563eb',
      a3: '#facc15',
      text: '#111111',
      muted: '#3f3f46',
      border: '#111111',
      radius: '10px',
      font: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      hfont: '"Space Grotesk", "Arial Black", sans-serif',
      bg3d: false,
      snow: false,
      tilt: false,
    },
    {
      id: 'retro-amber',
      name: 'Retro Amber Arcade',
      cls: 'theme-retro-amber',
      bg: '#110b02',
      s1: '#160e03',
      s2: '#1d1204',
      a1: '#ffb000',
      a2: '#ff6b35',
      a3: '#33ff00',
      text: '#fffbeb',
      muted: '#fcd34d',
      border: '#ffb000',
      radius: '6px',
      font: '"JetBrains Mono", "Courier New", monospace',
      hfont: '"JetBrains Mono", "Courier New", monospace',
      bg3d: false,
      snow: false,
      tilt: false,
    },
    {
      id: 'retro-crt',
      name: 'Retro CRT Matrix',
      cls: 'theme-crt',
      bg: '#020803',
      s1: '#041207',
      s2: '#06180a',
      a1: '#22c55e',
      a2: '#84cc16',
      a3: '#10b981',
      text: '#dcfce7',
      muted: '#86efac',
      border: 'rgba(34, 197, 94, 0.55)',
      radius: '2px',
      font: '"JetBrains Mono", "Courier New", monospace',
      hfont: '"JetBrains Mono", "Courier New", monospace',
      bg3d: false,
      snow: false,
      tilt: false,
    },
    {
      id: 'editorial-ivory',
      name: 'Editorial Ivory',
      cls: 'theme-editorial',
      bg: '#f6f3eb',
      s1: '#ffffff',
      s2: '#faf8f2',
      a1: '#2563eb',
      a2: '#0f172a',
      a3: '#d97706',
      text: '#18181b',
      muted: '#52525b',
      border: '#18181b',
      radius: '6px',
      font: '"Plus Jakarta Sans", -apple-system, sans-serif',
      hfont: 'Georgia, "Times New Roman", serif',
      bg3d: false,
      snow: false,
      tilt: false,
    },
    {
      id: 'obsidian-linear',
      name: 'Obsidian Linear',
      cls: 'theme-obsidian-linear',
      bg: '#08090e',
      s1: 'rgba(13, 16, 26, 0.88)',
      s2: 'rgba(17, 21, 34, 0.92)',
      a1: '#6366f1',
      a2: '#38bdf8',
      a3: '#818cf8',
      text: '#f8fafc',
      muted: '#94a3b8',
      border: 'rgba(148, 163, 184, 0.24)',
      radius: '12px',
      font: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif',
      hfont: '"Inter", "Space Grotesk", sans-serif',
      bg3d: true,
      snow: true,
      tilt: false,
    },
    {
      id: 'linear-dark',
      name: 'Linear Carbon',
      cls: 'theme-linear',
      bg: '#09090b',
      s1: '#111115',
      s2: '#141419',
      a1: '#6366f1',
      a2: '#38bdf8',
      a3: '#818cf8',
      text: '#f4f4f5',
      muted: '#a1a1aa',
      border: 'rgba(255, 255, 255, 0.12)',
      radius: '12px',
      font: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif',
      hfont: '"Inter", sans-serif',
      bg3d: false,
      snow: false,
      tilt: false,
    },
    {
      id: 'solar-cyber',
      name: 'Solar Flare HUD',
      cls: '',
      bg: '#120703',
      s1: 'rgba(34, 15, 7, 0.92)',
      s2: 'rgba(32, 10, 18, 0.9)',
      a1: '#f59e0b',
      a2: '#fb7185',
      a3: '#ea580c',
      text: '#fffbeb',
      muted: '#fcd34d',
      border: 'rgba(245, 158, 11, 0.5)',
      radius: '14px',
      font: '"Space Grotesk", sans-serif',
      hfont: '"Space Grotesk", sans-serif',
      bg3d: true,
      snow: false,
      tilt: true,
    },
    {
      id: 'native-github',
      name: 'GitHub Stock',
      cls: 'native-off',
      bg: '',
      s1: '',
      s2: '',
      a1: '#2f81f7',
      a2: '#2f81f7',
      a3: '#2f81f7',
      text: '',
      muted: '',
      border: '',
      radius: '6px',
      font: '',
      hfont: '',
      bg3d: false,
      snow: false,
      tilt: false,
    },
  ];

  const FONT_MAP = {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: '"Space Grotesk", "Segoe UI", sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: '"JetBrains Mono", "Courier New", monospace',
  };

  const SNOW_LAYERS = [
    { sizeMin: 1.8, sizeMax: 3.0, speedMin: 24, speedMax: 42, alphaMin: 0.35, alphaMax: 0.55, swayMin: 6, swayMax: 12, wind: 0.55 },
    { sizeMin: 3.0, sizeMax: 4.8, speedMin: 44, speedMax: 72, alphaMin: 0.62, alphaMax: 0.85, swayMin: 10, swayMax: 18, wind: 0.85 },
    { sizeMin: 4.8, sizeMax: 7.2, speedMin: 74, speedMax: 112, alphaMin: 0.85, alphaMax: 1.0, swayMin: 14, swayMax: 26, wind: 1.15 },
  ];
  const BULB_COLORS = ['#22d3ee', '#ec4899', '#a855f7', '#34d399', '#fbbf24'];
  const SPREAD = [[0, 1.0], [-1, 0.75], [1, 0.75], [-2, 0.45], [2, 0.45], [-3, 0.2], [3, 0.2]];
  const COL_W = 4;

  // Defaults match v2.0.0 ("plasma-classic")
  let themeId = localStorage.getItem('sp22_tpl') || 'plasma-classic';
  let customMode = localStorage.getItem('sp22_custom') === '1';
  let customBg = localStorage.getItem('sp22_c_bg') || '#03050d';
  let customSurf = localStorage.getItem('sp22_c_surf') || '#0b1024';
  let customAcc = localStorage.getItem('sp22_c_acc') || '#22d3ee';
  let customAcc2 = localStorage.getItem('sp22_c_acc2') || '#ec4899';
  let customFont = localStorage.getItem('sp22_c_font') || 'display';
  let customRadius = localStorage.getItem('sp22_c_rad') || '18px';

  let bg3dEnabled = localStorage.getItem('sp22_3d') !== '0';
  let tiltEnabled = localStorage.getItem('sp22_tilt') !== '0';
  let snowEnabled = localStorage.getItem('sp22_snow') !== '0';
  let boxAccum = localStorage.getItem('sp22_accum') !== '0';
  let fairyLights = localStorage.getItem('sp22_lights') !== '0';
  let snowDensity = Number(localStorage.getItem('sp22_dens') || 160);
  let windForce = Number(localStorage.getItem('sp22_wind') || 24);
  let snowSpeed = Number(localStorage.getItem('sp22_spd') || 1.2);
  let clearSnowFlag = false;

  const save = () => {
    localStorage.setItem('sp22_tpl', themeId);
    localStorage.setItem('sp22_custom', customMode ? '1' : '0');
    localStorage.setItem('sp22_c_bg', customBg);
    localStorage.setItem('sp22_c_surf', customSurf);
    localStorage.setItem('sp22_c_acc', customAcc);
    localStorage.setItem('sp22_c_acc2', customAcc2);
    localStorage.setItem('sp22_c_font', customFont);
    localStorage.setItem('sp22_c_rad', customRadius);
    localStorage.setItem('sp22_3d', bg3dEnabled ? '1' : '0');
    localStorage.setItem('sp22_tilt', tiltEnabled ? '1' : '0');
    localStorage.setItem('sp22_snow', snowEnabled ? '1' : '0');
    localStorage.setItem('sp22_accum', boxAccum ? '1' : '0');
    localStorage.setItem('sp22_lights', fairyLights ? '1' : '0');
    localStorage.setItem('sp22_dens', String(snowDensity));
    localStorage.setItem('sp22_wind', String(windForce));
    localStorage.setItem('sp22_spd', String(snowSpeed));
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const activeTheme = () => THEMES.find((t) => t.id === themeId) || THEMES[0];

  const ORIG_COLOR_MODE = document.documentElement.getAttribute('data-color-mode') || 'auto';
  const isHexLight = (hex) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return false;
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b > 155;
  };

  const applyTheme = () => {
    const t = activeTheme();
    const isOff = !customMode && t.id === 'native-github';
    const html = document.documentElement;

    document.body.classList.remove('theme-arctic', 'theme-crt', 'theme-editorial', 'theme-linear', 'theme-obsidian-linear', 'theme-retro-amber', 'theme-pop-zine');
    document.body.classList.toggle('shiva-plasma-theme', !isOff);
    if (isOff) {
      if (html.getAttribute('data-color-mode') !== ORIG_COLOR_MODE) {
        html.setAttribute('data-color-mode', ORIG_COLOR_MODE);
      }
      return;
    }

    const isLight = customMode ? isHexLight(customBg) : (t.id === 'retro-pop' || t.id === 'editorial-ivory');
    const targetMode = isLight ? 'light' : 'dark';
    if (html.getAttribute('data-color-mode') !== targetMode) {
      html.setAttribute('data-color-mode', targetMode);
    }
    document.querySelectorAll('#__primerPortalRoot__ [data-color-mode], [data-portal-root] [data-color-mode]').forEach((el) => {
      if (el.getAttribute('data-color-mode') !== targetMode) {
        el.setAttribute('data-color-mode', targetMode);
      }
    });

    if (!customMode && t.cls) document.body.classList.add(t.cls);

    const b = document.body.style;
    if (customMode) {
      b.setProperty('--sp-bg', customBg);
      b.setProperty('--sp-surface', customSurf);
      b.setProperty('--sp-surface-2', customSurf);
      b.setProperty('--sp-accent1', customAcc);
      b.setProperty('--sp-accent2', customAcc2);
      b.setProperty('--sp-accent3', customAcc);
      b.setProperty('--sp-text', isLight ? '#18181b' : '#f8fafc');
      b.setProperty('--sp-muted', isLight ? '#52525b' : '#94a3b8');
      b.setProperty('--sp-border', customAcc);
      b.setProperty('--sp-radius', customRadius);
      b.setProperty('--sp-font', FONT_MAP[customFont] || FONT_MAP.sans);
      b.setProperty('--sp-heading-font', FONT_MAP[customFont] || FONT_MAP.display);
    } else {
      b.setProperty('--sp-bg', t.bg);
      b.setProperty('--sp-surface', t.s1);
      b.setProperty('--sp-surface-2', t.s2);
      b.setProperty('--sp-accent1', t.a1);
      b.setProperty('--sp-accent2', t.a2);
      b.setProperty('--sp-accent3', t.a3);
      b.setProperty('--sp-text', t.text);
      b.setProperty('--sp-muted', t.muted);
      b.setProperty('--sp-border', t.border);
      b.setProperty('--sp-radius', t.radius);
      b.setProperty('--sp-font', t.font);
      b.setProperty('--sp-heading-font', t.hfont);
    }
  };

  const makePopZineBannerHtml = (tag, title, sub) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 190" role="img" aria-label="${esc(title)}">
      <rect width="960" height="190" fill="#f7f2e7"/>
      <!-- Yellow Top Tape Strip -->
      <rect x="0" y="0" width="960" height="28" fill="#facc15"/>
      <line x1="0" y1="28" x2="960" y2="28" stroke="#111111" stroke-width="2.5"/>
      <text x="24" y="19" fill="#111111" font-family="ui-monospace, monospace" font-size="11.5" font-weight="800" letter-spacing="1.2">
        ★ ${esc(tag)} ★ NEO-BRUTALIST RETRO POP ★ BUILT FOR GITHUB ★
        <animate attributeName="x" values="24;140;24" dur="8s" repeatCount="indefinite"/>
      </text>
      <!-- Diagonal Red & Blue Streetwear Ribbons on Right -->
      <polygon points="680,28 960,155 960,190 610,28" fill="#ef4444" stroke="#111111" stroke-width="2"/>
      <polygon points="780,28 960,108 960,145 710,28" fill="#2563eb" stroke="#111111" stroke-width="2"/>
      <!-- Tilted Yellow Sticker Badge -->
      <g transform="translate(745, 78) rotate(-6)">
        <rect width="166" height="44" rx="6" fill="#facc15" stroke="#111111" stroke-width="2.5"/>
        <text x="83" y="28" text-anchor="middle" fill="#111111" font-family="'Arial Black', sans-serif" font-size="16" font-weight="900">RETRO POP ★</text>
      </g>
      <text x="34" y="88" fill="#111111" font-family="'Arial Black', 'Space Grotesk', sans-serif" font-size="34" font-weight="900">${esc(title)}</text>
      <rect x="34" y="102" width="185" height="28" rx="4" fill="#ef4444" stroke="#111111" stroke-width="2"/>
      <text x="126" y="120" text-anchor="middle" fill="#ffffff" font-family="ui-monospace, monospace" font-size="11.5" font-weight="800">CUSTOM ZINE MODE</text>
      <text x="34" y="156" fill="#27272a" font-family="'Segoe UI', sans-serif" font-size="14.5" font-weight="600">${esc(sub)}</text>
    </svg>`;

  const makeObsidianBannerHtml = (tag, title) => {
    const shortTag = String(tag || 'GITHUB').split('/')[0].trim().split(/\s+/)[0] || 'GITHUB';
    const cleanTitle = String(title || 'GitHub').replace(/\s+/g, ' ').trim();
    return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 94" role="img" aria-label="${esc(cleanTitle)}">
      <rect width="960" height="94" rx="12" fill="#0b0e17"/>
      <text x="26" y="34" fill="#818cf8" font-family="ui-monospace, SFMono-Regular, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">${esc(shortTag)}</text>
      <text x="26" y="66" fill="#f8fafc" font-family="-apple-system, BlinkMacSystemFont, 'Inter', sans-serif" font-size="24" font-weight="800">${esc(cleanTitle)}</text>
      <g transform="translate(788, 28)">
        <rect width="144" height="32" rx="16" fill="#111827" stroke="rgba(148, 163, 184, 0.35)" stroke-width="1"/>
        <circle cx="20" cy="16" r="4.5" fill="#38bdf8"/>
        <text x="32" y="20" fill="#e2e8f0" font-family="-apple-system, BlinkMacSystemFont, 'Inter', sans-serif" font-size="12" font-weight="600">Obsidian Linear</text>
      </g>
    </svg>`;
  };

  const makeBannerHtml = (tag, title, sub, c1, c2) => {
    if (!customMode && themeId === 'retro-pop') return makePopZineBannerHtml(tag, title, sub);
    if (!customMode && themeId === 'obsidian-linear') return makeObsidianBannerHtml(tag, title);
    return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 175" role="img" aria-label="${esc(title)}">
      <defs>
        <linearGradient id="sbBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#050816"/><stop offset="55%" stop-color="#0e0b26"/><stop offset="100%" stop-color="#041220"/>
        </linearGradient>
        <linearGradient id="sbBr" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${c1}"/><stop offset="50%" stop-color="${c2}"/><stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
      </defs>
      <rect width="960" height="175" fill="url(#sbBg)"/>
      <circle cx="820" cy="86" r="100" fill="${c1}" fill-opacity="0.18">
        <animate attributeName="r" values="80;112;80" dur="4s" repeatCount="indefinite"/>
      </circle>
      <path fill="${c1}" fill-opacity="0.24">
        <animate attributeName="d" dur="5s" repeatCount="indefinite"
          values="M 0 132 C 220 92, 480 162, 740 112 C 860 90, 910 136, 960 108 L 960 175 L 0 175 Z;
                  M 0 110 C 220 156, 480 92, 740 138 C 860 156, 910 96, 960 124 L 960 175 L 0 175 Z;
                  M 0 132 C 220 92, 480 162, 740 112 C 860 90, 910 136, 960 108 L 960 175 L 0 175 Z"/>
      </path>
      <g transform="translate(856, 86)">
        <circle r="46" fill="none" stroke="${c1}" stroke-opacity="0.58" stroke-dasharray="8 5">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="7.5s" repeatCount="indefinite"/>
        </circle>
        <polygon points="0,-24 22,0 0,24 -22,0" fill="${c2}" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.85">
          <animateTransform attributeName="transform" type="scale" values="0.9;1.14;0.9" dur="2.4s" repeatCount="indefinite"/>
        </polygon>
      </g>
      <text x="36" y="46" fill="${c1}" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">${esc(tag)}</text>
      <text x="36" y="92" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="32" font-weight="900">${esc(title)}</text>
      <text x="36" y="124" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="14.5">${esc(sub)}</text>
      <rect x="1" y="1" width="958" height="173" rx="20" fill="none" stroke="url(#sbBr)" stroke-width="2"/>
    </svg>`;
  };

  const injectSectionBanner = () => {
    const existing = document.getElementById('shiva-injected-banner');
    const isOff = !customMode && themeId === 'native-github';
    if (isOff) {
      if (existing) existing.remove();
      return;
    }

    const url = new URL(window.location.href);
    const tab = url.searchParams.get('tab');
    const parts = url.pathname.split('/').filter(Boolean);
    const t = activeTheme();
    const c1 = customMode ? customAcc : t.a1;
    const c2 = customMode ? customAcc2 : t.a2;

    let cfg = null;
    let host = null;

    if (url.pathname.startsWith('/notifications')) {
      host = document.querySelector('.PageLayout-content') || document.querySelector('.js-notifications-container') || document.querySelector('main .container-xl');
      cfg = ['NOTIFICATION CENTER // INBOX', 'GitHub Notifications', 'Triage alerts, mentions, reviews & activity styled cleanly inside your active theme.', c1, c2];
    } else if (tab === 'repositories') {
      host = document.querySelector('#user-repositories-list')?.parentElement || document.querySelector('.Layout-main');
      cfg = ['REPOSITORIES UNIVERSE // BENTO GRID', `${parts[0] || 'GitHub'} Repositories`, 'All repositories styled with live theme cards, 3D tilt & custom typography.', c1, c2];
    } else if (tab === 'projects') {
      host = document.querySelector('.Layout-main');
      cfg = ['PROJECTS MATRIX // ROADMAP', `${parts[0] || 'GitHub'} Projects`, 'Project boards and tracking views styled inside your active theme.', c1, c2];
    } else if (tab === 'packages') {
      host = document.querySelector('.Layout-main');
      cfg = ['PACKAGES & CONTAINERS // VAULT', `${parts[0] || 'GitHub'} Packages`, 'Published packages and container artifacts styled inside your active theme.', c1, c2];
    } else if (tab === 'stars') {
      host = document.querySelector('.Layout-main');
      cfg = ['STARRED CONSTELLATION // GALAXY', `${parts[0] || 'GitHub'} Starred Repositories`, 'Curated open-source stars rendered in matching Bento cards.', c1, c2];
    } else if (parts.length >= 2 && document.querySelector('.repository-content')) {
      host = document.querySelector('.repository-content');
      cfg = ['REPOSITORY CORE // DEEP VIEW', `${parts[0]} / ${parts[1]}`, 'File tree, code viewer, commits, README, Issues, Actions & Settings unified.', c1, c2];
    } else if (parts.length === 1 && !tab && document.querySelector('.js-yearly-contributions') && !document.querySelector('.profile-readme img[src*="v2-hero-fusion"]')) {
      host = document.querySelector('.Layout-main');
      cfg = ['PROFILE OVERVIEW // THEME ENGINE', `@${parts[0]} · GitHub Overview`, 'Contribution calendar, Popular cards, Activity Overview & 3D canvas.', c1, c2];
    }

    if (!host || !cfg) {
      if (existing) existing.remove();
      return;
    }

    const key = `${url.pathname}${url.search}:${themeId}:${customMode ? customAcc : '0'}`;
    if (existing && existing.dataset.key === key) return;
    if (existing) existing.remove();

    const banner = document.createElement('div');
    banner.id = 'shiva-injected-banner';
    banner.className = 'shiva-injected-banner';
    banner.dataset.key = key;
    banner.innerHTML = makeBannerHtml(...cfg);
    host.prepend(banner);
  };

  const injectMenuBarButton = () => {
    if (document.getElementById('ghstudio-menubar-btn')) return;
    const target =
      document.querySelector('.AppHeader-actions') ||
      document.querySelector('.AppHeader-globalBar-end') ||
      document.querySelector('.UnderlineNav-actions');
    if (!target) return;

    const btn = document.createElement('button');
    btn.id = 'ghstudio-menubar-btn';
    btn.type = 'button';
    btn.className = 'ghstudio-menubar-btn';
    btn.innerHTML = `<span class="ghstudio-swatch-dot"></span><span>Themes</span>`;
    btn.addEventListener('click', () => {
      const panel = document.getElementById('shiva-theme-panel');
      const dock = document.getElementById('shiva-plasma-dock');
      if (!panel) return;
      panel.classList.toggle('open');
      const isOpen = panel.classList.contains('open');
      dock?.classList.toggle('open', isOpen);
      dock?.querySelector('.sp-dock-themes')?.classList.toggle('active', isOpen);
    });
    target.prepend(btn);
  };

  const applyAll = () => {
    applyTheme();
    injectMenuBarButton();
    injectSectionBanner();
    document.querySelectorAll(TILT_SELECTOR).forEach((card) => {
      if (card.dataset.plasmaBound) return;
      card.dataset.plasmaBound = '1';
      card.addEventListener('mousemove', (e) => {
        if ((!customMode && themeId === 'native-github') || !tiltEnabled) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };

  const setupEngines = () => {
    if (document.getElementById('shiva-plasma-dock')) return;

    const bgCanvas = document.createElement('canvas');
    bgCanvas.id = 'shiva-bg-canvas';
    document.body.appendChild(bgCanvas);
    const bgCtx = bgCanvas.getContext('2d');

    const snowCanvas = document.createElement('canvas');
    snowCanvas.id = 'shiva-snow-canvas';
    document.body.appendChild(snowCanvas);
    const snowCtx = snowCanvas.getContext('2d');

    const dock = document.createElement('div');
    dock.id = 'shiva-plasma-dock';

    const panel = document.createElement('div');
    panel.id = 'shiva-theme-panel';

    const tplMarkup = THEMES.map(
      (t) => `
      <button type="button" class="sp-tpl-card ${!customMode && themeId === t.id ? 'active' : ''}" data-tpl="${t.id}">
        <span class="sp-tpl-swatch" style="background:${t.id === 'native-github' ? '#d4d4d8' : `linear-gradient(135deg,${t.bg || '#111'} 50%,${t.a1} 50%)`}"></span>
        <span>${t.name}</span>
      </button>`
    ).join('');

    panel.innerHTML = `
      <div class="sp-header">
        <div class="sp-brand">
          <span class="sp-reg-mark" aria-hidden="true"></span>
          <span class="sp-title">THEME STUDIO</span>
          <span class="sp-rev">ED. 2.5</span>
        </div>
        <button type="button" class="sp-close-btn" id="sp-close" aria-label="Close Studio">×</button>
      </div>

      <div class="sp-tabs" role="tablist">
        <button type="button" class="sp-tab active" data-tab="presets">01 · Presets</button>
        <button type="button" class="sp-tab" data-tab="custom">02 · Custom</button>
        <button type="button" class="sp-tab" data-tab="fx">03 · FX &amp; Snow</button>
      </div>

      <div class="sp-body">
        <div class="sp-pane active" data-pane="presets">
          <div class="sp-sec-label">Colorways &amp; Layouts</div>
          <div class="sp-tpl-grid">${tplMarkup}</div>
        </div>

        <div class="sp-pane" data-pane="custom">
          <div class="sp-sec-label">Ink &amp; Paper Palette</div>
          <div class="sp-box">
            <div class="sp-color-grid">
              <label class="sp-color-chip"><span>Canvas</span><input type="color" id="sp-c-bg" value="${customBg}"></label>
              <label class="sp-color-chip"><span>Surface</span><input type="color" id="sp-c-surf" value="${customSurf}"></label>
              <label class="sp-color-chip"><span>Primary</span><input type="color" id="sp-c-acc" value="${customAcc}"></label>
              <label class="sp-color-chip"><span>Secondary</span><input type="color" id="sp-c-acc2" value="${customAcc2}"></label>
            </div>
            <label class="sp-row">
              <span>Typeface</span>
              <select id="sp-c-font" class="sp-select">
                <option value="display" ${customFont === 'display' ? 'selected' : ''}>Space Grotesk</option>
                <option value="sans" ${customFont === 'sans' ? 'selected' : ''}>Clean Sans</option>
                <option value="serif" ${customFont === 'serif' ? 'selected' : ''}>Editorial Serif</option>
                <option value="mono" ${customFont === 'mono' ? 'selected' : ''}>JetBrains Mono</option>
              </select>
            </label>
            <label class="sp-row">
              <span>Corner Radius</span>
              <select id="sp-c-rad" class="sp-select">
                <option value="2px" ${customRadius === '2px' ? 'selected' : ''}>Sharp (2px)</option>
                <option value="12px" ${customRadius === '12px' ? 'selected' : ''}>Balanced (12px)</option>
                <option value="18px" ${customRadius === '18px' ? 'selected' : ''}>Rounded (18px)</option>
              </select>
            </label>
          </div>
        </div>

        <div class="sp-pane" data-pane="fx">
          <div class="sp-sec-label">Atmosphere &amp; Motion</div>
          <div class="sp-box">
            <label class="sp-row"><span>3D Wireframe Canvas</span><input type="checkbox" class="sp-switch" id="sp-3d" ${bg3dEnabled ? 'checked' : ''}></label>
            <label class="sp-row"><span>Card Hover Tilt</span><input type="checkbox" class="sp-switch" id="sp-tilt" ${tiltEnabled ? 'checked' : ''}></label>
            <label class="sp-row"><span>Winter Snowfall</span><input type="checkbox" class="sp-switch" id="sp-snow" ${snowEnabled ? 'checked' : ''}></label>
            <label class="sp-row"><span>Box Snow Piles</span><input type="checkbox" class="sp-switch" id="sp-accum" ${boxAccum ? 'checked' : ''}></label>
            <label class="sp-row"><span>Box Edge Lights</span><input type="checkbox" class="sp-switch" id="sp-lights" ${fairyLights ? 'checked' : ''}></label>
          </div>
          <div class="sp-box" style="margin-top:8px;">
            <label class="sp-row"><span>Density <b id="sp-dens-v" class="sp-val">${snowDensity}</b></span><input type="range" class="sp-slider" id="sp-dens" min="40" max="320" step="20" value="${snowDensity}"></label>
            <label class="sp-row"><span>Wind <b id="sp-wind-v" class="sp-val">${windForce}</b></span><input type="range" class="sp-slider" id="sp-wind" min="-120" max="120" step="8" value="${windForce}"></label>
            <label class="sp-row"><span>Speed <b id="sp-spd-v" class="sp-val">${snowSpeed.toFixed(1)}x</b></span><input type="range" class="sp-slider" id="sp-spd" min="0.5" max="2.5" step="0.1" value="${snowSpeed}"></label>
            <button type="button" id="sp-shake" class="sp-action-btn">Clear Accumulated Snow</button>
          </div>
        </div>
      </div>
    `;

    const bar = document.createElement('div');
    bar.id = 'shiva-plasma-bar';

    const themesBtn = document.createElement('button');
    themesBtn.type = 'button';
    themesBtn.className = 'shiva-hud-btn sp-dock-themes';
    themesBtn.innerHTML = `<span class="sp-mini-dot"></span><span>Themes</span>`;

    const snowBtn = document.createElement('button');
    snowBtn.type = 'button';
    snowBtn.className = `shiva-hud-btn ${snowEnabled ? 'active' : ''}`;
    snowBtn.textContent = snowEnabled ? 'Snow On' : 'Snow Off';

    const fxBtn = document.createElement('button');
    fxBtn.type = 'button';
    fxBtn.className = `shiva-hud-btn sp-dock-fx ${bg3dEnabled ? 'active' : ''}`;
    fxBtn.textContent = bg3dEnabled ? '3D On' : '3D Off';

    bar.append(themesBtn, snowBtn, fxBtn);
    dock.append(panel, bar);
    document.body.appendChild(dock);

    const syncDockState = () => {
      dock.classList.toggle('open', panel.classList.contains('open'));
      themesBtn.classList.toggle('active', panel.classList.contains('open'));
    };

    const refreshPanelState = () => {
      panel.querySelectorAll('.sp-tpl-card').forEach((c) => {
        c.classList.toggle('active', !customMode && c.dataset.tpl === themeId);
      });
      panel.querySelector('#sp-3d').checked = bg3dEnabled;
      panel.querySelector('#sp-tilt').checked = tiltEnabled;
      panel.querySelector('#sp-snow').checked = snowEnabled;
      snowBtn.classList.toggle('active', snowEnabled);
      snowBtn.textContent = snowEnabled ? 'Snow On' : 'Snow Off';
      fxBtn.classList.toggle('active', bg3dEnabled);
      fxBtn.textContent = bg3dEnabled ? '3D On' : '3D Off';
      syncDockState();
      save();
      applyAll();
    };

    panel.querySelectorAll('.sp-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const target = tabBtn.dataset.tab;
        panel.querySelectorAll('.sp-tab').forEach((b) => b.classList.toggle('active', b === tabBtn));
        panel.querySelectorAll('.sp-pane').forEach((p) => p.classList.toggle('active', p.dataset.pane === target));
      });
    });

    themesBtn.addEventListener('click', () => { panel.classList.toggle('open'); syncDockState(); });
    panel.querySelector('#sp-close').addEventListener('click', () => { panel.classList.remove('open'); syncDockState(); });

    snowBtn.addEventListener('click', () => { snowEnabled = !snowEnabled; refreshPanelState(); });
    fxBtn.addEventListener('click', () => { bg3dEnabled = !bg3dEnabled; refreshPanelState(); });

    panel.querySelectorAll('.sp-tpl-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        themeId = btn.dataset.tpl;
        customMode = false;
        const t = activeTheme();
        bg3dEnabled = t.bg3d;
        snowEnabled = t.snow;
        tiltEnabled = t.tilt;
        refreshPanelState();
      });
    });

    ['#sp-c-bg', '#sp-c-surf', '#sp-c-acc', '#sp-c-acc2', '#sp-c-font', '#sp-c-rad'].forEach((sel) => {
      panel.querySelector(sel).addEventListener('input', () => {
        customMode = true;
        customBg = panel.querySelector('#sp-c-bg').value;
        customSurf = panel.querySelector('#sp-c-surf').value;
        customAcc = panel.querySelector('#sp-c-acc').value;
        customAcc2 = panel.querySelector('#sp-c-acc2').value;
        customFont = panel.querySelector('#sp-c-font').value;
        customRadius = panel.querySelector('#sp-c-rad').value;
        refreshPanelState();
      });
    });

    panel.querySelector('#sp-3d').addEventListener('change', (e) => { bg3dEnabled = e.target.checked; refreshPanelState(); });
    panel.querySelector('#sp-tilt').addEventListener('change', (e) => { tiltEnabled = e.target.checked; refreshPanelState(); });
    panel.querySelector('#sp-snow').addEventListener('change', (e) => { snowEnabled = e.target.checked; refreshPanelState(); });
    panel.querySelector('#sp-accum').addEventListener('change', (e) => { boxAccum = e.target.checked; refreshPanelState(); });
    panel.querySelector('#sp-lights').addEventListener('change', (e) => { fairyLights = e.target.checked; refreshPanelState(); });
    panel.querySelector('#sp-dens').addEventListener('input', (e) => {
      snowDensity = Number(e.target.value);
      panel.querySelector('#sp-dens-v').textContent = String(snowDensity);
      save();
    });
    panel.querySelector('#sp-wind').addEventListener('input', (e) => {
      windForce = Number(e.target.value);
      panel.querySelector('#sp-wind-v').textContent = String(windForce);
      save();
    });
    panel.querySelector('#sp-spd').addEventListener('input', (e) => {
      snowSpeed = Number(e.target.value);
      panel.querySelector('#sp-spd-v').textContent = `${snowSpeed.toFixed(1)}x`;
      save();
    });
    panel.querySelector('#sp-shake').addEventListener('click', () => { clearSnowFlag = true; });

    let pointerX = 0;
    let pointerY = 0;
    let mouseAbsX = -9999;
    let mouseAbsY = -9999;
    window.addEventListener('pointermove', (e) => {
      mouseAbsX = e.clientX;
      mouseAbsY = e.clientY;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    const resize = () => {
      bgCanvas.width = snowCanvas.width = window.innerWidth;
      bgCanvas.height = snowCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cubeVerts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const cubeEdges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const motes = Array.from({ length: 58 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: ((i % 7) - 3) * 0.28,
      vy: ((i % 5) - 2) * 0.25,
      r: 1.6 + (i % 3) * 0.9,
      col: ['#22d3ee', '#ec4899', '#a855f7', '#34d399', '#fbbf24'][i % 5],
    }));

    const rnd = (a, b) => a + Math.random() * (b - a);
    const makeFlake = (randomY = false) => {
      const L = SNOW_LAYERS[Math.floor(Math.random() * SNOW_LAYERS.length)];
      return {
        x: rnd(0, window.innerWidth),
        y: randomY ? rnd(0, window.innerHeight) : rnd(-40, -4),
        vy: rnd(L.speedMin, L.speedMax),
        size: rnd(L.sizeMin, L.sizeMax),
        alpha: rnd(L.alphaMin, L.alphaMax),
        swayAmp: rnd(L.swayMin, L.swayMax),
        swayFreq: rnd(0.8, 1.8),
        phase: rnd(0, Math.PI * 2),
        windFactor: L.wind,
      };
    };
    const flakes = Array.from({ length: 320 }, () => makeFlake(true));
    let boxPiles = new Map();

    const syncBoxPiles = () => {
      const els = document.querySelectorAll(BOX_SELECTOR);
      const next = new Map();
      els.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        if (r.width < 80 || r.bottom < 0 || r.top > window.innerHeight) return;
        const key = el.dataset.spSnowId || (el.dataset.spSnowId = `b-${idx}`);
        const cols = Math.max(4, Math.ceil(r.width / COL_W));
        let pile = boxPiles.get(key);
        if (!pile || pile.cols !== cols) {
          const h = new Float32Array(cols);
          const maxH = 13;
          const caps = new Float32Array(cols);
          for (let i = 0; i < cols; i++) {
            const edge = Math.min(i + 0.5, cols - i - 0.5) * COL_W;
            caps[i] = maxH * Math.sqrt(Math.min(1, edge / (maxH * 2.2)));
          }
          pile = { cols, h, caps, rect: r };
        } else {
          pile.rect = r;
        }
        next.set(key, pile);
      });
      boxPiles = next;
    };

    let last = performance.now();
    let t = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      const w = bgCanvas.width;
      const h = bgCanvas.height;
      bgCtx.clearRect(0, 0, w, h);
      snowCtx.clearRect(0, 0, w, h);

      const isOff = !customMode && themeId === 'native-github';
      if (!isOff && bg3dEnabled) {
        for (let layer = 0; layer < 3; layer++) {
          bgCtx.beginPath();
          const yBase = h * (0.28 + layer * 0.24);
          for (let x = 0; x <= w; x += 28) {
            const y = yBase + Math.sin(x * 0.004 + t * 1.4 + layer * 1.4) * 40 + Math.cos(x * 0.008 - t * 1.1) * 18 + pointerY * 22;
            if (x === 0) bgCtx.moveTo(x, y);
            else bgCtx.lineTo(x, y);
          }
          bgCtx.strokeStyle = layer === 0 ? 'rgba(34,211,238,0.22)' : layer === 1 ? 'rgba(236,72,153,0.18)' : 'rgba(139,92,246,0.2)';
          bgCtx.lineWidth = 2.4;
          bgCtx.stroke();
        }

        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.x = (m.x + m.vx + w) % w;
          m.y = (m.y + m.vy + h) % h;
          bgCtx.beginPath();
          bgCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          bgCtx.fillStyle = m.col;
          bgCtx.globalAlpha = 0.72;
          bgCtx.fill();
          for (let j = i + 1; j < motes.length; j++) {
            const m2 = motes[j];
            const dist = Math.hypot(m.x - m2.x, m.y - m2.y);
            if (dist < 115) {
              bgCtx.beginPath();
              bgCtx.moveTo(m.x, m.y);
              bgCtx.lineTo(m2.x, m2.y);
              bgCtx.strokeStyle = m.col;
              bgCtx.globalAlpha = (1 - dist / 115) * 0.22;
              bgCtx.lineWidth = 1;
              bgCtx.stroke();
            }
          }
        }
        bgCtx.globalAlpha = 1;

        const cx = w * 0.88 + pointerX * 24;
        const cy = h * 0.36 + pointerY * 24;
        const sc = Math.min(w, h) * 0.095;
        const ax = t * 0.8 + pointerY * 0.45;
        const ay = t * 1.1 + pointerX * 0.45;
        const proj = cubeVerts.map(([x, y, z]) => {
          const y1 = y * Math.cos(ax) - z * Math.sin(ax);
          const z1 = y * Math.sin(ax) + z * Math.cos(ax);
          const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
          const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
          const d = 3.5 / (3.5 - z2);
          return [cx + x2 * sc * d, cy + y1 * sc * d];
        });
        bgCtx.strokeStyle = 'rgba(103, 232, 249, 0.38)';
        bgCtx.lineWidth = 1.6;
        for (const [a, b] of cubeEdges) {
          bgCtx.beginPath();
          bgCtx.moveTo(proj[a][0], proj[a][1]);
          bgCtx.lineTo(proj[b][0], proj[b][1]);
          bgCtx.stroke();
        }
      }

      if (clearSnowFlag) {
        boxPiles.clear();
        clearSnowFlag = false;
      }

      if (!isOff && snowEnabled) {
        syncBoxPiles();
        const activeFlakes = Math.min(flakes.length, snowDensity);

        if (fairyLights) {
          boxPiles.forEach((pile) => {
            const r = pile.rect;
            let bIdx = 0;
            for (let bx = r.left + 20; bx <= r.right - 20; bx += 34) {
              const col = BULB_COLORS[bIdx % BULB_COLORS.length];
              const pulse = 0.55 + 0.45 * Math.sin(t * 3.4 + bIdx * 0.9);
              const by = r.top + 2 + Math.sin((bx - r.left) * 0.05) * 2;
              snowCtx.beginPath();
              snowCtx.arc(bx, by, 6.5, 0, Math.PI * 2);
              snowCtx.fillStyle = col;
              snowCtx.globalAlpha = 0.18 * pulse;
              snowCtx.fill();

              snowCtx.beginPath();
              snowCtx.arc(bx, by, 2.2, 0, Math.PI * 2);
              snowCtx.fillStyle = col;
              snowCtx.globalAlpha = 0.65 + 0.35 * pulse;
              snowCtx.fill();
              bIdx++;
            }
          });
          snowCtx.globalAlpha = 1;
        }

        for (let i = 0; i < activeFlakes; i++) {
          const f = flakes[i];
          const sway = Math.cos(t * f.swayFreq + f.phase) * f.swayAmp;
          f.x += (windForce * f.windFactor + sway) * dt;
          f.y += f.vy * snowSpeed * dt;
          if (f.x < -10) f.x = w + 10;
          if (f.x > w + 10) f.x = -10;

          if (boxAccum) {
            let landed = false;
            boxPiles.forEach((pile) => {
              if (landed) return;
              const r = pile.rect;
              if (f.x >= r.left + 8 && f.x <= r.right - 8 && f.y >= r.top - 4 && f.y <= r.top + 7) {
                const c = Math.floor((f.x - r.left) / COL_W);
                if (c >= 0 && c < pile.cols) {
                  for (let k = 0; k < SPREAD.length; k++) {
                    const ci = c + SPREAD[k][0];
                    if (ci >= 0 && ci < pile.cols) pile.h[ci] = Math.min(pile.caps[ci], pile.h[ci] + 0.55 * SPREAD[k][1]);
                  }
                  landed = true;
                }
              }
            });
            if (landed) Object.assign(f, makeFlake(false));
          }

          if (f.y > h + 12) Object.assign(f, makeFlake(false));

          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.size * 0.5, 0, Math.PI * 2);
          snowCtx.fillStyle = '#e0f2fe';
          snowCtx.globalAlpha = f.alpha;
          snowCtx.fill();
        }
        snowCtx.globalAlpha = 1;

        if (boxAccum) {
          boxPiles.forEach((pile) => {
            const r = pile.rect;
            if (mouseAbsY >= r.top - 16 && mouseAbsY <= r.top + 12 && mouseAbsX >= r.left && mouseAbsX <= r.right) {
              const mc = Math.floor((mouseAbsX - r.left) / COL_W);
              for (let d = -4; d <= 4; d++) {
                const ci = mc + d;
                if (ci >= 0 && ci < pile.cols) pile.h[ci] = Math.max(0, pile.h[ci] - 1.2);
              }
            }
            snowCtx.beginPath();
            snowCtx.moveTo(r.left + 14, r.top + 1);
            for (let c = 0; c < pile.cols; c++) {
              const px = r.left + (c + 0.5) * COL_W;
              if (px < r.left + 14 || px > r.right - 14) continue;
              snowCtx.lineTo(px, r.top + 1 - pile.h[c]);
            }
            snowCtx.lineTo(r.right - 14, r.top + 1);
            snowCtx.closePath();
            snowCtx.fillStyle = 'rgba(224, 242, 254, 0.85)';
            snowCtx.fill();
          });
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  applyAll();
  setupEngines();
  ['turbo:load', 'pjax:end', 'popstate'].forEach((evt) => window.addEventListener(evt, () => { applyAll(); setupEngines(); }));
  new MutationObserver(applyAll).observe(document.body, { childList: true, subtree: true });
})();
