// GitHub Plasma 3D Skin v1.4.0 — Animated Section Banners, 2-Col Bento Cards, 3D Tilt & Snow HUD
(() => {
  const TILT_SELECTOR =
    '.pinned-item-list-item, #user-repositories-list > ul > li, .Layout-sidebar .BorderGrid-cell, .timeline-comment, .col-12.d-block.width-full.py-4.border-bottom';

  const THEMES = [
    { name: 'Fusion', a1: '#22d3ee', a2: '#ec4899', a3: '#8b5cf6' },
    { name: 'Cyber', a1: '#38bdf8', a2: '#6366f1', a3: '#2dd4bf' },
    { name: 'Emerald', a1: '#10b981', a2: '#a3e635', a3: '#22d3ee' },
    { name: 'Solar', a1: '#f59e0b', a2: '#fb7185', a3: '#a855f7' },
  ];

  let skinEnabled = localStorage.getItem('shiva_skin') !== '0';
  let tiltEnabled = localStorage.getItem('shiva_tilt') !== '0';
  let snowEnabled = localStorage.getItem('shiva_snow') === '1';
  let themeIdx = Number(localStorage.getItem('shiva_theme_idx') || 0) % THEMES.length;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const makeBannerHtml = (tag, title, sub, c1, c2) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 150" role="img" aria-label="${esc(title)}">
      <defs>
        <linearGradient id="sbBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#050816"/><stop offset="55%" stop-color="#0e0b26"/><stop offset="100%" stop-color="#041220"/>
        </linearGradient>
        <linearGradient id="sbBr" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="960" height="150" fill="url(#sbBg)"/>
      <circle cx="840" cy="75" r="88" fill="${c1}" fill-opacity="0.16">
        <animate attributeName="r" values="76;98;76" dur="5s" repeatCount="indefinite"/>
      </circle>
      <path fill="${c1}" fill-opacity="0.22">
        <animate attributeName="d" dur="6s" repeatCount="indefinite"
          values="M 0 118 C 220 82, 480 142, 740 100 C 860 82, 910 120, 960 96 L 960 150 L 0 150 Z;
                  M 0 100 C 220 138, 480 84, 740 124 C 860 140, 910 88, 960 112 L 960 150 L 0 150 Z;
                  M 0 118 C 220 82, 480 142, 740 100 C 860 82, 910 120, 960 96 L 960 150 L 0 150 Z"/>
      </path>
      <g transform="translate(860, 75)">
        <circle r="34" fill="none" stroke="${c1}" stroke-opacity="0.5" stroke-dasharray="6 4">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="9s" repeatCount="indefinite"/>
        </circle>
        <polygon points="0,-20 18,0 0,20 -18,0" fill="${c2}" fill-opacity="0.65" stroke="#ffffff" stroke-opacity="0.7"/>
      </g>
      <text x="34" y="42" fill="${c1}" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">${esc(tag)}</text>
      <text x="34" y="84" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="30" font-weight="900">${esc(title)}</text>
      <text x="34" y="114" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="14">${esc(sub)}</text>
      <rect x="1" y="1" width="958" height="148" rx="19" fill="none" stroke="url(#sbBr)" stroke-width="2"/>
    </svg>`;

  const injectSectionBanner = () => {
    const existing = document.getElementById('shiva-injected-banner');
    if (!skinEnabled) {
      if (existing) existing.remove();
      return;
    }

    const url = new URL(window.location.href);
    const tab = url.searchParams.get('tab');
    const pathParts = url.pathname.split('/').filter(Boolean);

    let cfg = null;
    let host = null;

    if (tab === 'repositories') {
      host = document.querySelector('#user-repositories-list')?.parentElement || document.querySelector('.Layout-main');
      cfg = ['REPOSITORIES UNIVERSE // PLASMA BENTO GRID', `${pathParts[0] || 'GitHub'} Repositories`, 'All public systems stylized with alternating plasma glass cards & 3D tilt.', '#22d3ee', '#ec4899'];
    } else if (tab === 'projects') {
      host = document.querySelector('.Layout-main');
      cfg = ['PROJECTS MATRIX // 3D ROADMAP ENGINE', `${pathParts[0] || 'GitHub'} Projects`, 'Interactive project boards and roadmap views inside the Plasma 3D theme.', '#a855f7', '#fbbf24'];
    } else if (tab === 'packages') {
      host = document.querySelector('.Layout-main');
      cfg = ['PACKAGES & CONTAINERS // ARTIFACT VAULT', `${pathParts[0] || 'GitHub'} Packages`, 'Container registries and published packages framed in plasma glass.', '#10b981', '#22d3ee'];
    } else if (tab === 'stars') {
      host = document.querySelector('.Layout-main');
      cfg = ['STARRED CONSTELLATION // CURATED GALAXY', `${pathParts[0] || 'GitHub'} Starred Repositories`, 'Highlighted open-source stars rendered in cosmic plasma cards.', '#f59e0b', '#fb7185'];
    } else if (pathParts.length >= 2 && document.querySelector('.repository-content')) {
      host = document.querySelector('.repository-content');
      cfg = ['REPOSITORY CORE // DEEP PLASMA VIEW', `${pathParts[0]} / ${pathParts[1]}`, 'File tree, code viewer, commits, README, Issues, Actions & Settings unified in Plasma 3D.', '#22d3ee', '#a855f7'];
    }

    if (!host || !cfg) {
      if (existing) existing.remove();
      return;
    }

    if (existing && existing.dataset.key === `${url.pathname}${url.search}`) return;
    if (existing) existing.remove();

    const banner = document.createElement('div');
    banner.id = 'shiva-injected-banner';
    banner.className = 'shiva-injected-banner';
    banner.dataset.key = `${url.pathname}${url.search}`;
    banner.innerHTML = makeBannerHtml(...cfg);
    host.prepend(banner);
  };

  const applyTheme = () => {
    document.body.classList.toggle('shiva-plasma-theme', skinEnabled);
    const t = THEMES[themeIdx];
    document.body.style.setProperty('--sp-accent1', t.a1);
    document.body.style.setProperty('--sp-accent2', t.a2);
    document.body.style.setProperty('--sp-accent3', t.a3);
  };

  const applyAll = () => {
    applyTheme();
    injectSectionBanner();
    document.querySelectorAll(TILT_SELECTOR).forEach((card) => {
      if (card.dataset.plasmaBound) return;
      card.dataset.plasmaBound = '1';
      card.addEventListener('mousemove', (e) => {
        if (!skinEnabled || !tiltEnabled) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };

  const setupHud = () => {
    if (document.getElementById('shiva-plasma-bar')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'shiva-snow-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const bar = document.createElement('div');
    bar.id = 'shiva-plasma-bar';

    const skinBtn = document.createElement('button');
    skinBtn.type = 'button';
    skinBtn.className = `shiva-hud-btn ${skinEnabled ? 'active' : ''}`;
    skinBtn.textContent = skinEnabled ? '⚡ Skin: ON' : '⚡ Skin: OFF';

    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'shiva-hud-btn active';
    themeBtn.textContent = `🎨 ${THEMES[themeIdx].name}`;

    const tiltBtn = document.createElement('button');
    tiltBtn.type = 'button';
    tiltBtn.className = `shiva-hud-btn ${tiltEnabled ? 'active' : ''}`;
    tiltBtn.textContent = tiltEnabled ? '3D Tilt: ON' : '3D Tilt: OFF';

    const snowBtn = document.createElement('button');
    snowBtn.type = 'button';
    snowBtn.className = `shiva-hud-btn ${snowEnabled ? 'active' : ''}`;
    snowBtn.textContent = snowEnabled ? '❄️ Snow: ON' : '❄️ Snow: OFF';

    bar.append(skinBtn, themeBtn, tiltBtn, snowBtn);
    document.body.appendChild(bar);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const flakes = Array.from({ length: 110 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.75 + Math.random() * 1.5,
      vx: -0.35 + Math.random() * 0.7,
    }));

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!snowEnabled) return;
      ctx.fillStyle = 'rgba(224, 242, 254, 0.82)';
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > canvas.height) { f.y = -6; f.x = Math.random() * canvas.width; }
        if (f.x > canvas.width) f.x = 0;
        if (f.x < 0) f.x = canvas.width;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    };

    if (snowEnabled) loop();

    skinBtn.addEventListener('click', () => {
      skinEnabled = !skinEnabled;
      localStorage.setItem('shiva_skin', skinEnabled ? '1' : '0');
      skinBtn.classList.toggle('active', skinEnabled);
      skinBtn.textContent = skinEnabled ? '⚡ Skin: ON' : '⚡ Skin: OFF';
      applyAll();
    });

    themeBtn.addEventListener('click', () => {
      themeIdx = (themeIdx + 1) % THEMES.length;
      localStorage.setItem('shiva_theme_idx', String(themeIdx));
      themeBtn.textContent = `🎨 ${THEMES[themeIdx].name}`;
      applyTheme();
    });

    tiltBtn.addEventListener('click', () => {
      tiltEnabled = !tiltEnabled;
      localStorage.setItem('shiva_tilt', tiltEnabled ? '1' : '0');
      tiltBtn.classList.toggle('active', tiltEnabled);
      tiltBtn.textContent = tiltEnabled ? '3D Tilt: ON' : '3D Tilt: OFF';
    });

    snowBtn.addEventListener('click', () => {
      snowEnabled = !snowEnabled;
      localStorage.setItem('shiva_snow', snowEnabled ? '1' : '0');
      snowBtn.classList.toggle('active', snowEnabled);
      snowBtn.textContent = snowEnabled ? '❄️ Snow: ON' : '❄️ Snow: OFF';
      cancelAnimationFrame(rafId);
      if (snowEnabled) loop();
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
  };

  applyAll();
  setupHud();

  ['turbo:load', 'pjax:end', 'popstate'].forEach((evt) => {
    window.addEventListener(evt, () => {
      applyAll();
      setupHud();
    });
  });

  const obs = new MutationObserver(applyAll);
  obs.observe(document.body, { childList: true, subtree: true });
})();
