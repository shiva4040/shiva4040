// GitHub Plasma 3D Skin v1.5.0 — Heavy Animated Section Banners, Ambient Plasma Particle Stream, 3D Tilt & Snow HUD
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

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const makeBannerHtml = (tag, title, sub, c1, c2) => `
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
        <animate attributeName="r" values="80;112;80" dur="4.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="240" cy="145" r="78" fill="${c2}" fill-opacity="0.16">
        <animate attributeName="cx" values="180;340;180" dur="6.5s" repeatCount="indefinite"/>
      </circle>
      <path fill="${c1}" fill-opacity="0.24">
        <animate attributeName="d" dur="5.5s" repeatCount="indefinite"
          values="M 0 132 C 220 92, 480 162, 740 112 C 860 90, 910 136, 960 108 L 960 175 L 0 175 Z;
                  M 0 110 C 220 156, 480 92, 740 138 C 860 156, 910 96, 960 124 L 960 175 L 0 175 Z;
                  M 0 132 C 220 92, 480 162, 740 112 C 860 90, 910 136, 960 108 L 960 175 L 0 175 Z"/>
      </path>
      <path fill="${c2}" fill-opacity="0.2">
        <animate attributeName="d" dur="7.5s" repeatCount="indefinite"
          values="M 0 144 C 240 168, 500 100, 760 144 C 860 162, 910 112, 960 138 L 960 175 L 0 175 Z;
                  M 0 124 C 240 96, 500 164, 760 116 C 860 96, 910 148, 960 118 L 960 175 L 0 175 Z;
                  M 0 144 C 240 168, 500 100, 760 144 C 860 162, 910 112, 960 138 L 960 175 L 0 175 Z"/>
      </path>
      <g transform="translate(856, 86)">
        <circle r="44" fill="none" stroke="${c1}" stroke-opacity="0.55" stroke-dasharray="8 5">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite"/>
        </circle>
        <circle r="32" fill="none" stroke="${c2}" stroke-opacity="0.5" stroke-dasharray="4 6">
          <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="6s" repeatCount="indefinite"/>
        </circle>
        <polygon points="0,-22 20,0 0,22 -20,0" fill="${c2}" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.8">
          <animateTransform attributeName="transform" type="scale" values="0.92;1.12;0.92" dur="2.6s" repeatCount="indefinite"/>
        </polygon>
      </g>
      <circle cy="34" r="3" fill="${c1}">
        <animate attributeName="cx" values="20;940" dur="4.2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="4.2s" repeatCount="indefinite"/>
      </circle>
      <text x="36" y="46" fill="${c1}" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" letter-spacing="1.6">${esc(tag)}</text>
      <text x="36" y="92" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="32" font-weight="900">${esc(title)}</text>
      <text x="36" y="124" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="14.5">${esc(sub)}</text>
      <rect x="1" y="1" width="958" height="173" rx="20" fill="none" stroke="url(#sbBr)" stroke-width="2"/>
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
      cfg = ['REPOSITORIES UNIVERSE // PLASMA BENTO GRID', `${pathParts[0] || 'GitHub'} Repositories`, 'All public systems transformed into animated 2-column plasma glass cards with 3D tilt.', '#22d3ee', '#ec4899'];
    } else if (tab === 'projects') {
      host = document.querySelector('.Layout-main');
      cfg = ['PROJECTS MATRIX // 3D ROADMAP ENGINE', `${pathParts[0] || 'GitHub'} Projects`, 'Interactive project boards and roadmap views inside the Plasma 3D theme.', '#a855f7', '#fbbf24'];
    } else if (tab === 'packages') {
      host = document.querySelector('.Layout-main');
      cfg = ['PACKAGES & CONTAINERS // ARTIFACT VAULT', `${pathParts[0] || 'GitHub'} Packages`, 'Container registries and published packages framed in animated plasma glass.', '#10b981', '#22d3ee'];
    } else if (tab === 'stars') {
      host = document.querySelector('.Layout-main');
      cfg = ['STARRED CONSTELLATION // CURATED GALAXY', `${pathParts[0] || 'GitHub'} Starred Repositories`, 'Highlighted open-source stars rendered in cosmic plasma Bento cards.', '#f59e0b', '#fb7185'];
    } else if (pathParts.length >= 2 && document.querySelector('.repository-content')) {
      host = document.querySelector('.repository-content');
      cfg = ['REPOSITORY CORE // DEEP PLASMA VIEW', `${pathParts[0]} / ${pathParts[1]}`, 'File tree, code viewer, commits, README, Issues, Actions & Settings unified in Plasma 3D.', '#22d3ee', '#a855f7'];
    } else if (pathParts.length === 1 && !tab && document.querySelector('.js-yearly-contributions') && !document.querySelector('.profile-readme img[src*="v2-hero-fusion"]')) {
      host = document.querySelector('.Layout-main');
      cfg = ['PROFILE OVERVIEW // PLASMA 3D ENGINE', `@${pathParts[0]} · GitHub Overview`, 'Neon contribution calendar, glowing Popular cards, Activity Overview & drifting plasma.', '#22d3ee', '#ec4899'];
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

    // Ambient Plasma Motes + Optional WinterIsComing Snowflakes
    const plasmaMotes = Array.from({ length: 36 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.5 + (i % 3) * 0.8,
      vx: ((i % 5) - 2) * 0.25,
      vy: ((i % 3) - 1) * 0.22 - 0.15,
      col: ['#22d3ee', '#ec4899', '#a855f7', '#34d399'][i % 4],
    }));

    const flakes = Array.from({ length: 110 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.75 + Math.random() * 1.5,
      vx: -0.35 + Math.random() * 0.7,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (skinEnabled) {
        for (const m of plasmaMotes) {
          m.x = (m.x + m.vx + canvas.width) % canvas.width;
          m.y = (m.y + m.vy + canvas.height) % canvas.height;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = m.col;
          ctx.globalAlpha = 0.42;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (snowEnabled) {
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
      }

      requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);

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
