// GitHub Theme Studio Pro v2.1.0 — Menu Bar 'Change Themes', 8 Pro Templates, Customizer & Optional Effects
(() => {
  const TEMPLATES = [
    {
      id: 'obsidian-linear',
      name: 'Obsidian Linear',
      bg: '#09090b',
      surface: '#111115',
      surfaceHover: '#18181f',
      border: 'rgba(255,255,255,0.1)',
      borderHover: 'rgba(99,102,241,0.55)',
      accent: '#6366f1',
      accent2: '#22d3ee',
      text: '#f4f4f5',
      muted: '#a1a1aa',
      radius: '14px',
      font: '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif',
      headingFont: '"Space Grotesk", "Inter", sans-serif',
    },
    {
      id: 'vercel-minimal',
      name: 'Vercel Minimal',
      bg: '#000000',
      surface: '#0a0a0a',
      surfaceHover: '#141414',
      border: 'rgba(255,255,255,0.12)',
      borderHover: 'rgba(255,255,255,0.35)',
      accent: '#0070f3',
      accent2: '#38bdf8',
      text: '#ededed',
      muted: '#888888',
      radius: '10px',
      font: '-apple-system, BlinkMacSystemFont, "Geist", "Inter", sans-serif',
      headingFont: '"Geist", "Inter", sans-serif',
    },
    {
      id: 'tokyo-night',
      name: 'Tokyo Night Pro',
      bg: '#16161e',
      surface: '#1f2335',
      surfaceHover: '#292e42',
      border: 'rgba(122,162,247,0.18)',
      borderHover: 'rgba(122,162,247,0.55)',
      accent: '#7aa2f7',
      accent2: '#73daca',
      text: '#c0caf5',
      muted: '#7982a9',
      radius: '14px',
      font: '"Inter", -apple-system, sans-serif',
      headingFont: '"Space Grotesk", sans-serif',
    },
    {
      id: 'catppuccin',
      name: 'Catppuccin Mocha',
      bg: '#181825',
      surface: '#1e1e2e',
      surfaceHover: '#313244',
      border: 'rgba(180,190,254,0.16)',
      borderHover: 'rgba(203,166,247,0.55)',
      accent: '#cba6f7',
      accent2: '#fab387',
      text: '#cdd6f4',
      muted: '#a6adc8',
      radius: '16px',
      font: '"Inter", -apple-system, sans-serif',
      headingFont: '"Plus Jakarta Sans", sans-serif',
    },
    {
      id: 'nord-frost',
      name: 'Nordic Frost',
      bg: '#242933',
      surface: '#2e3440',
      surfaceHover: '#3b4252',
      border: 'rgba(136,192,208,0.18)',
      borderHover: 'rgba(136,192,208,0.55)',
      accent: '#88c0d0',
      accent2: '#81a1c1',
      text: '#eceff4',
      muted: '#aeb8cb',
      radius: '12px',
      font: '"Inter", -apple-system, sans-serif',
      headingFont: '"Space Grotesk", sans-serif',
    },
    {
      id: 'editorial-light',
      name: 'Editorial Ivory',
      bg: '#f6f5f1',
      surface: '#ffffff',
      surfaceHover: '#fafaf8',
      border: 'rgba(24,24,27,0.1)',
      borderHover: 'rgba(37,99,235,0.45)',
      accent: '#2563eb',
      accent2: '#0d9488',
      text: '#18181b',
      muted: '#52525b',
      radius: '12px',
      font: '"Plus Jakarta Sans", -apple-system, sans-serif',
      headingFont: 'Georgia, "Instrument Serif", serif',
    },
    {
      id: 'emerald-mono',
      name: 'Emerald Terminal',
      bg: '#040b0a',
      surface: '#091513',
      surfaceHover: '#0f221f',
      border: 'rgba(16,185,129,0.2)',
      borderHover: 'rgba(52,211,153,0.55)',
      accent: '#10b981',
      accent2: '#34d399',
      text: '#ecfdf5',
      muted: '#6ee7b7',
      radius: '10px',
      font: '"JetBrains Mono", ui-monospace, monospace',
      headingFont: '"JetBrains Mono", ui-monospace, monospace',
    },
    {
      id: 'plasma-fusion',
      name: 'Plasma Fusion',
      bg: '#050814',
      surface: '#0c1124',
      surfaceHover: '#141b38',
      border: 'rgba(34,211,238,0.24)',
      borderHover: 'rgba(236,72,153,0.6)',
      accent: '#22d3ee',
      accent2: '#ec4899',
      text: '#f8fafc',
      muted: '#94a3b8',
      radius: '18px',
      font: '"Plus Jakarta Sans", -apple-system, sans-serif',
      headingFont: '"Space Grotesk", sans-serif',
    },
  ];

  const FONT_PRESETS = {
    sans: '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif',
    serif: 'Georgia, "Instrument Serif", "Times New Roman", serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    display: '"Space Grotesk", "Trebuchet MS", sans-serif',
  };

  const state = {
    enabled: localStorage.getItem('ghs_enabled') !== '0',
    templateId: localStorage.getItem('ghs_tpl') || 'obsidian-linear',
    customMode: localStorage.getItem('ghs_custom') === '1',
    customBg: localStorage.getItem('ghs_c_bg') || '#09090b',
    customSurface: localStorage.getItem('ghs_c_surf') || '#111115',
    customAccent: localStorage.getItem('ghs_c_acc') || '#6366f1',
    customFont: localStorage.getItem('ghs_c_font') || 'sans',
    customRadius: localStorage.getItem('ghs_c_rad') || '14px',
    showStrip: localStorage.getItem('ghs_strip') !== '0',
    show3dBg: localStorage.getItem('ghs_3dbg') === '1',
    snowOn: localStorage.getItem('ghs_snow') === '1',
    snowDensity: Number(localStorage.getItem('ghs_snow_d') || 110),
  };

  const saveState = () => {
    localStorage.setItem('ghs_enabled', state.enabled ? '1' : '0');
    localStorage.setItem('ghs_tpl', state.templateId);
    localStorage.setItem('ghs_custom', state.customMode ? '1' : '0');
    localStorage.setItem('ghs_c_bg', state.customBg);
    localStorage.setItem('ghs_c_surf', state.customSurface);
    localStorage.setItem('ghs_c_acc', state.customAccent);
    localStorage.setItem('ghs_c_font', state.customFont);
    localStorage.setItem('ghs_c_rad', state.customRadius);
    localStorage.setItem('ghs_strip', state.showStrip ? '1' : '0');
    localStorage.setItem('ghs_3dbg', state.show3dBg ? '1' : '0');
    localStorage.setItem('ghs_snow', state.snowOn ? '1' : '0');
    localStorage.setItem('ghs_snow_d', String(state.snowDensity));
  };

  const applyTokens = () => {
    document.body.classList.toggle('ghstudio-active', state.enabled);
    if (!state.enabled) return;

    const tpl = TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
    const b = document.body.style;

    if (state.customMode) {
      b.setProperty('--gs-bg', state.customBg);
      b.setProperty('--gs-surface', state.customSurface);
      b.setProperty('--gs-surface-hover', state.customSurface);
      b.setProperty('--gs-border', 'rgba(255,255,255,0.12)');
      b.setProperty('--gs-border-hover', state.customAccent);
      b.setProperty('--gs-accent', state.customAccent);
      b.setProperty('--gs-accent2', state.customAccent);
      b.setProperty('--gs-text', '#f4f4f5');
      b.setProperty('--gs-muted', '#a1a1aa');
      b.setProperty('--gs-radius', state.customRadius);
      b.setProperty('--gs-font', FONT_PRESETS[state.customFont] || FONT_PRESETS.sans);
      b.setProperty('--gs-heading-font', FONT_PRESETS[state.customFont] || FONT_PRESETS.display);
    } else {
      b.setProperty('--gs-bg', tpl.bg);
      b.setProperty('--gs-surface', tpl.surface);
      b.setProperty('--gs-surface-hover', tpl.surfaceHover);
      b.setProperty('--gs-border', tpl.border);
      b.setProperty('--gs-border-hover', tpl.borderHover);
      b.setProperty('--gs-accent', tpl.accent);
      b.setProperty('--gs-accent2', tpl.accent2);
      b.setProperty('--gs-text', tpl.text);
      b.setProperty('--gs-muted', tpl.muted);
      b.setProperty('--gs-radius', tpl.radius);
      b.setProperty('--gs-font', tpl.font);
      b.setProperty('--gs-heading-font', tpl.headingFont);
    }
  };

  const injectSectionStrip = () => {
    const old = document.getElementById('ghstudio-section-strip');
    if (!state.enabled || !state.showStrip) {
      if (old) old.remove();
      return;
    }

    const url = new URL(window.location.href);
    const tab = url.searchParams.get('tab');
    const parts = url.pathname.split('/').filter(Boolean);
    let tag = '';
    let title = '';
    let host = null;

    if (tab === 'repositories') {
      host = document.querySelector('#user-repositories-list')?.parentElement || document.querySelector('.Layout-main');
      tag = 'REPOSITORIES';
      title = `${parts[0] || 'GitHub'} · Repositories`;
    } else if (tab === 'projects') {
      host = document.querySelector('.Layout-main');
      tag = 'PROJECTS';
      title = `${parts[0] || 'GitHub'} · Projects`;
    } else if (tab === 'packages') {
      host = document.querySelector('.Layout-main');
      tag = 'PACKAGES';
      title = `${parts[0] || 'GitHub'} · Packages`;
    } else if (tab === 'stars') {
      host = document.querySelector('.Layout-main');
      tag = 'STARRED';
      title = `${parts[0] || 'GitHub'} · Stars`;
    } else if (parts.length >= 2 && document.querySelector('.repository-content')) {
      host = document.querySelector('.repository-content');
      tag = 'REPOSITORY';
      title = `${parts[0]} / ${parts[1]}`;
    }

    if (!host || !title) {
      if (old) old.remove();
      return;
    }

    const key = `${url.pathname}${url.search}`;
    if (old && old.dataset.key === key) return;
    if (old) old.remove();

    const tpl = TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
    const strip = document.createElement('div');
    strip.id = 'ghstudio-section-strip';
    strip.className = 'ghstudio-section-strip';
    strip.dataset.key = key;
    strip.innerHTML = `
      <div>
        <div class="ghstudio-strip-tag">${tag}</div>
        <div class="ghstudio-strip-title">${title}</div>
      </div>
      <button type="button" class="ghstudio-menubar-btn" id="ghstudio-strip-btn">
        <span class="ghstudio-swatch-dot"></span>
        <span>${state.customMode ? 'Custom Theme' : tpl.name}</span>
      </button>
    `;
    host.prepend(strip);
    strip.querySelector('#ghstudio-strip-btn').addEventListener('click', () => {
      document.getElementById('ghstudio-panel')?.classList.toggle('open');
    });
  };

  // Inject 'Change Themes' button right into GitHub's top Menu Bar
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
    btn.innerHTML = `<span class="ghstudio-swatch-dot"></span><span>Change Themes</span>`;
    btn.addEventListener('click', () => {
      document.getElementById('ghstudio-panel')?.classList.toggle('open');
    });
    target.prepend(btn);
  };

  const setupStudioUI = () => {
    if (document.getElementById('ghstudio-dock')) return;

    const bgCanvas = document.createElement('canvas');
    bgCanvas.id = 'shiva-bg-canvas';
    document.body.appendChild(bgCanvas);
    const bgCtx = bgCanvas.getContext('2d');

    const snowCanvas = document.createElement('canvas');
    snowCanvas.id = 'shiva-snow-canvas';
    document.body.appendChild(snowCanvas);
    const snowCtx = snowCanvas.getContext('2d');

    const dock = document.createElement('div');
    dock.id = 'ghstudio-dock';

    const panel = document.createElement('div');
    panel.id = 'ghstudio-panel';

    const tplButtons = TEMPLATES.map(
      (t) => `
      <button type="button" class="ghstudio-tpl-card ${!state.customMode && state.templateId === t.id ? 'active' : ''}" data-tpl="${t.id}">
        <span class="ghstudio-tpl-swatch" style="background:linear-gradient(135deg,${t.bg} 45%,${t.accent})"></span>
        <span>${t.name}</span>
      </button>`
    ).join('');

    panel.innerHTML = `
      <div class="ghstudio-panel-head">
        <span class="ghstudio-panel-title">Change Themes · Studio</span>
        <button type="button" class="ghstudio-btn" id="ghs-close">✕</button>
      </div>

      <div>
        <div class="ghstudio-section-label">Curated Pro Templates</div>
        <div class="ghstudio-templates-grid">${tplButtons}</div>
      </div>

      <div class="ghstudio-custom-grid">
        <div class="ghstudio-section-label" style="margin:0;">Customize Your Theme</div>
        <label class="ghstudio-row"><span>Background</span><input type="color" id="ghs-bg" value="${state.customBg}"></label>
        <label class="ghstudio-row"><span>Card Surface</span><input type="color" id="ghs-surf" value="${state.customSurface}"></label>
        <label class="ghstudio-row"><span>Accent Color</span><input type="color" id="ghs-acc" value="${state.customAccent}"></label>
        <label class="ghstudio-row">
          <span>Typography</span>
          <select id="ghs-font" class="ghstudio-select">
            <option value="sans" ${state.customFont === 'sans' ? 'selected' : ''}>Inter / Sans</option>
            <option value="display" ${state.customFont === 'display' ? 'selected' : ''}>Space Grotesk</option>
            <option value="serif" ${state.customFont === 'serif' ? 'selected' : ''}>Editorial Serif</option>
            <option value="mono" ${state.customFont === 'mono' ? 'selected' : ''}>JetBrains Mono</option>
          </select>
        </label>
        <label class="ghstudio-row">
          <span>Card Corners</span>
          <select id="ghs-rad" class="ghstudio-select">
            <option value="8px" ${state.customRadius === '8px' ? 'selected' : ''}>Crisp (8px)</option>
            <option value="14px" ${state.customRadius === '14px' ? 'selected' : ''}>Balanced (14px)</option>
            <option value="20px" ${state.customRadius === '20px' ? 'selected' : ''}>Soft (20px)</option>
          </select>
        </label>
      </div>

      <div class="ghstudio-custom-grid">
        <div class="ghstudio-section-label" style="margin:0;">Optional Visuals</div>
        <label class="ghstudio-row"><span>Theme Active</span><input type="checkbox" id="ghs-en" ${state.enabled ? 'checked' : ''}></label>
        <label class="ghstudio-row"><span>Section Header Strip</span><input type="checkbox" id="ghs-strip" ${state.showStrip ? 'checked' : ''}></label>
        <label class="ghstudio-row"><span>Subtle 3D Wireframe Bg</span><input type="checkbox" id="ghs-3d" ${state.show3dBg ? 'checked' : ''}></label>
        <label class="ghstudio-row"><span>Winter Snowfall</span><input type="checkbox" id="ghs-snow" ${state.snowOn ? 'checked' : ''}></label>
      </div>
    `;

    const bar = document.createElement('div');
    bar.className = 'ghstudio-pill-bar';
    bar.innerHTML = `
      <button type="button" class="ghstudio-btn active" id="ghs-open-btn">🎨 Change Themes</button>
      <button type="button" class="ghstudio-btn ${state.snowOn ? 'active' : ''}" id="ghs-quick-snow">${state.snowOn ? '❄️ Snow: ON' : '❄️ Snow: OFF'}</button>
    `;

    dock.append(panel, bar);
    document.body.appendChild(dock);

    const syncUI = () => {
      panel.querySelectorAll('.ghstudio-tpl-card').forEach((c) => {
        c.classList.toggle('active', !state.customMode && c.dataset.tpl === state.templateId);
      });
      const qs = bar.querySelector('#ghs-quick-snow');
      qs.classList.toggle('active', state.snowOn);
      qs.textContent = state.snowOn ? '❄️ Snow: ON' : '❄️ Snow: OFF';
      applyTokens();
      injectSectionStrip();
      const sb = document.getElementById('ghstudio-strip-btn');
      if (sb) {
        const tpl = TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
        sb.querySelector('span:last-child').textContent = state.customMode ? 'Custom Theme' : tpl.name;
      }
      saveState();
    };

    bar.querySelector('#ghs-open-btn').addEventListener('click', () => panel.classList.toggle('open'));
    panel.querySelector('#ghs-close').addEventListener('click', () => panel.classList.remove('open'));
    bar.querySelector('#ghs-quick-snow').addEventListener('click', () => {
      state.snowOn = !state.snowOn;
      panel.querySelector('#ghs-snow').checked = state.snowOn;
      syncUI();
    });

    panel.querySelectorAll('.ghstudio-tpl-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.templateId = card.dataset.tpl;
        state.customMode = false;
        state.enabled = true;
        panel.querySelector('#ghs-en').checked = true;
        syncUI();
      });
    });

    ['#ghs-bg', '#ghs-surf', '#ghs-acc', '#ghs-font', '#ghs-rad'].forEach((sel) => {
      panel.querySelector(sel).addEventListener('input', () => {
        state.customMode = true;
        state.customBg = panel.querySelector('#ghs-bg').value;
        state.customSurface = panel.querySelector('#ghs-surf').value;
        state.customAccent = panel.querySelector('#ghs-acc').value;
        state.customFont = panel.querySelector('#ghs-font').value;
        state.customRadius = panel.querySelector('#ghs-rad').value;
        syncUI();
      });
    });

    panel.querySelector('#ghs-en').addEventListener('change', (e) => { state.enabled = e.target.checked; syncUI(); });
    panel.querySelector('#ghs-strip').addEventListener('change', (e) => { state.showStrip = e.target.checked; syncUI(); });
    panel.querySelector('#ghs-3d').addEventListener('change', (e) => { state.show3dBg = e.target.checked; syncUI(); });
    panel.querySelector('#ghs-snow').addEventListener('change', (e) => { state.snowOn = e.target.checked; syncUI(); });

    // Optional restrained 3D wireframe + Winter snowfall loop
    const resize = () => {
      bgCanvas.width = snowCanvas.width = window.innerWidth;
      bgCanvas.height = snowCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cubeVerts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
    const cubeEdges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    const flakes = Array.from({ length: 120 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.2,
      vy: 0.65 + Math.random() * 1.2,
      vx: -0.25 + Math.random() * 0.5,
    }));

    let t = 0;
    const loop = () => {
      t += 0.012;
      const w = bgCanvas.width;
      const h = bgCanvas.height;
      bgCtx.clearRect(0, 0, w, h);
      snowCtx.clearRect(0, 0, w, h);

      if (state.enabled && state.show3dBg) {
        const cx = w * 0.88;
        const cy = h * 0.34;
        const sc = Math.min(w, h) * 0.085;
        const proj = cubeVerts.map(([x, y, z]) => {
          const y1 = y * Math.cos(t * 0.6) - z * Math.sin(t * 0.6);
          const z1 = y * Math.sin(t * 0.6) + z * Math.cos(t * 0.6);
          const x2 = x * Math.cos(t * 0.8) + z1 * Math.sin(t * 0.8);
          const z2 = -x * Math.sin(t * 0.8) + z1 * Math.cos(t * 0.8);
          const d = 3.6 / (3.6 - z2);
          return [cx + x2 * sc * d, cy + y1 * sc * d];
        });
        bgCtx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
        bgCtx.lineWidth = 1.2;
        for (const [a, b] of cubeEdges) {
          bgCtx.beginPath();
          bgCtx.moveTo(proj[a][0], proj[a][1]);
          bgCtx.lineTo(proj[b][0], proj[b][1]);
          bgCtx.stroke();
        }
      }

      if (state.snowOn) {
        snowCtx.fillStyle = 'rgba(224, 242, 254, 0.78)';
        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx;
          if (f.y > h) { f.y = -6; f.x = Math.random() * w; }
          if (f.x > w) f.x = 0;
          if (f.x < 0) f.x = w;
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          snowCtx.fill();
        }
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  };

  const boot = () => {
    applyTokens();
    injectMenuBarButton();
    injectSectionStrip();
    setupStudioUI();
  };

  boot();
  ['turbo:load', 'pjax:end', 'popstate'].forEach((evt) => window.addEventListener(evt, boot));
  new MutationObserver(() => {
    injectMenuBarButton();
    injectSectionStrip();
  }).observe(document.body, { childList: true, subtree: true });
})();
