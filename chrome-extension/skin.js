// GitHub Plasma 3D Skin v2.0.0 — Heavy 3D Hypercube + Plasma Waves + WinterIsComing Box Snow & Fairy Lights
(() => {
  const BOX_SELECTOR =
    '.pinned-item-list-item, #user-repositories-list > ul > li, .js-yearly-contributions .border, .activity-overview-box, .h-card, .repository-content .Box, .shiva-injected-banner, .blankslate';
  const TILT_SELECTOR =
    '.pinned-item-list-item, #user-repositories-list > ul > li, .Layout-sidebar .BorderGrid-cell, .timeline-comment, .col-12.d-block.width-full.py-4.border-bottom';

  const THEMES = [
    { name: 'Fusion', a1: '#22d3ee', a2: '#ec4899', a3: '#8b5cf6' },
    { name: 'Cyber', a1: '#38bdf8', a2: '#6366f1', a3: '#2dd4bf' },
    { name: 'Emerald', a1: '#10b981', a2: '#a3e635', a3: '#22d3ee' },
    { name: 'Solar', a1: '#f59e0b', a2: '#fb7185', a3: '#a855f7' },
  ];

  const BULB_COLORS = ['#22d3ee', '#ec4899', '#a855f7', '#34d399', '#fbbf24'];
  const SNOW_LAYERS = [
    { sizeMin: 1.8, sizeMax: 3.0, speedMin: 24, speedMax: 42, alphaMin: 0.35, alphaMax: 0.55, swayMin: 6, swayMax: 12, wind: 0.55 },
    { sizeMin: 3.0, sizeMax: 4.8, speedMin: 44, speedMax: 72, alphaMin: 0.62, alphaMax: 0.85, swayMin: 10, swayMax: 18, wind: 0.85 },
    { sizeMin: 4.8, sizeMax: 7.2, speedMin: 74, speedMax: 112, alphaMin: 0.85, alphaMax: 1.0, swayMin: 14, swayMax: 26, wind: 1.15 },
  ];
  const SPREAD = [[0, 1.0], [-1, 0.75], [1, 0.75], [-2, 0.45], [2, 0.45], [-3, 0.2], [3, 0.2]];
  const COL_W = 4;

  let skinEnabled = localStorage.getItem('shiva_skin') !== '0';
  let tiltEnabled = localStorage.getItem('shiva_tilt') !== '0';
  let snowEnabled = localStorage.getItem('shiva_snow') !== '0';
  let boxAccum = localStorage.getItem('shiva_accum') !== '0';
  let fairyLights = localStorage.getItem('shiva_lights') !== '0';
  let snowDensity = Number(localStorage.getItem('shiva_density') || 160);
  let windForce = Number(localStorage.getItem('shiva_wind') || 24);
  let snowSpeed = Number(localStorage.getItem('shiva_speed') || 1.2);
  let themeIdx = Number(localStorage.getItem('shiva_theme_idx') || 0) % THEMES.length;
  let clearSnowFlag = false;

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
        <animate attributeName="r" values="80;112;80" dur="4s" repeatCount="indefinite"/>
      </circle>
      <circle cx="240" cy="145" r="78" fill="${c2}" fill-opacity="0.16">
        <animate attributeName="cx" values="180;360;180" dur="6s" repeatCount="indefinite"/>
      </circle>
      <path fill="${c1}" fill-opacity="0.24">
        <animate attributeName="d" dur="5s" repeatCount="indefinite"
          values="M 0 132 C 220 92, 480 162, 740 112 C 860 90, 910 136, 960 108 L 960 175 L 0 175 Z;
                  M 0 110 C 220 156, 480 92, 740 138 C 860 156, 910 96, 960 124 L 960 175 L 0 175 Z;
                  M 0 132 C 220 92, 480 162, 740 112 C 860 90, 910 136, 960 108 L 960 175 L 0 175 Z"/>
      </path>
      <path fill="${c2}" fill-opacity="0.2">
        <animate attributeName="d" dur="7s" repeatCount="indefinite"
          values="M 0 144 C 240 168, 500 100, 760 144 C 860 162, 910 112, 960 138 L 960 175 L 0 175 Z;
                  M 0 124 C 240 96, 500 164, 760 116 C 860 96, 910 148, 960 118 L 960 175 L 0 175 Z;
                  M 0 144 C 240 168, 500 100, 760 144 C 860 162, 910 112, 960 138 L 960 175 L 0 175 Z"/>
      </path>
      <g transform="translate(856, 86)">
        <circle r="46" fill="none" stroke="${c1}" stroke-opacity="0.58" stroke-dasharray="8 5">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="7.5s" repeatCount="indefinite"/>
        </circle>
        <circle r="33" fill="none" stroke="${c2}" stroke-opacity="0.52" stroke-dasharray="4 6">
          <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="5.5s" repeatCount="indefinite"/>
        </circle>
        <polygon points="0,-24 22,0 0,24 -22,0" fill="${c2}" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.85">
          <animateTransform attributeName="transform" type="scale" values="0.9;1.14;0.9" dur="2.4s" repeatCount="indefinite"/>
        </polygon>
      </g>
      <circle cy="34" r="3.2" fill="${c1}">
        <animate attributeName="cx" values="20;940" dur="3.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="3.8s" repeatCount="indefinite"/>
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
      cfg = ['REPOSITORIES UNIVERSE // PLASMA BENTO GRID', `${pathParts[0] || 'GitHub'} Repositories`, 'All public systems rendered in animated 2-column plasma Bento cards with 3D tilt.', '#22d3ee', '#ec4899'];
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
      cfg = ['PROFILE OVERVIEW // PLASMA 3D ENGINE', `@${pathParts[0]} · GitHub Overview`, 'Neon contribution calendar, glowing Popular cards, Activity Overview & 3D backdrop.', '#22d3ee', '#ec4899'];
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
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };

  const setupEngines = () => {
    if (document.getElementById('shiva-plasma-dock')) return;

    // 1. Fixed Background 3D Hypercube + Plasma Waves + Constellation Canvas
    const bgCanvas = document.createElement('canvas');
    bgCanvas.id = 'shiva-bg-canvas';
    document.body.appendChild(bgCanvas);
    const bgCtx = bgCanvas.getContext('2d');

    // 2. Fixed Foreground WinterIsComing Snow + Box Piles + Fairy Lights Canvas
    const snowCanvas = document.createElement('canvas');
    snowCanvas.id = 'shiva-snow-canvas';
    document.body.appendChild(snowCanvas);
    const snowCtx = snowCanvas.getContext('2d');

    // 3. Control Dock
    const dock = document.createElement('div');
    dock.id = 'shiva-plasma-dock';

    const panel = document.createElement('div');
    panel.id = 'shiva-plasma-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
      <div style="font-weight:800;color:#67e8f9;display:flex;justify-content:space-between;">
        <span>❄️ Winter &amp; 3D Controls</span>
      </div>
      <label><span>Box Snow Accumulation</span><input type="checkbox" id="sp-accum" ${boxAccum ? 'checked' : ''}></label>
      <label><span>Box Fairy Lights</span><input type="checkbox" id="sp-lights" ${fairyLights ? 'checked' : ''}></label>
      <label><span>Density (<b id="sp-dens-v">${snowDensity}</b>)</span><input type="range" id="sp-dens" min="40" max="320" step="20" value="${snowDensity}"></label>
      <label><span>Wind (<b id="sp-wind-v">${windForce}</b>)</span><input type="range" id="sp-wind" min="-120" max="120" step="8" value="${windForce}"></label>
      <label><span>Speed (<b id="sp-spd-v">${snowSpeed.toFixed(1)}x</b>)</span><input type="range" id="sp-spd" min="0.5" max="2.5" step="0.1" value="${snowSpeed}"></label>
      <button type="button" id="sp-shake" class="shiva-hud-btn active" style="width:100%;padding:6px;">Shake Snow Off Boxes</button>
    `;

    const bar = document.createElement('div');
    bar.id = 'shiva-plasma-bar';

    const skinBtn = document.createElement('button');
    skinBtn.type = 'button';
    skinBtn.className = `shiva-hud-btn ${skinEnabled ? 'active' : ''}`;
    skinBtn.textContent = skinEnabled ? '⚡ 3D Skin: ON' : '⚡ 3D Skin: OFF';

    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'shiva-hud-btn active';
    themeBtn.textContent = `🎨 ${THEMES[themeIdx].name}`;

    const snowBtn = document.createElement('button');
    snowBtn.type = 'button';
    snowBtn.className = `shiva-hud-btn ${snowEnabled ? 'active' : ''}`;
    snowBtn.textContent = snowEnabled ? '❄️ Snow: ON' : '❄️ Snow: OFF';

    const gearBtn = document.createElement('button');
    gearBtn.type = 'button';
    gearBtn.className = 'shiva-hud-btn';
    gearBtn.textContent = '⚙️';

    bar.append(skinBtn, themeBtn, snowBtn, gearBtn);
    dock.append(panel, bar);
    document.body.appendChild(dock);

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
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
      snowCanvas.width = window.innerWidth;
      snowCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // 3D Hypercube Geometry
    const cubeVerts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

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

      if (skinEnabled) {
        // 3 Flowing Plasma Wave Ribbons
        for (let layer = 0; layer < 3; layer++) {
          bgCtx.beginPath();
          const yBase = h * (0.28 + layer * 0.24);
          for (let x = 0; x <= w; x += 28) {
            const y =
              yBase +
              Math.sin(x * 0.004 + t * 1.4 + layer * 1.4) * 40 +
              Math.cos(x * 0.008 - t * 1.1) * 18 +
              pointerY * 22;
            if (x === 0) bgCtx.moveTo(x, y);
            else bgCtx.lineTo(x, y);
          }
          bgCtx.strokeStyle =
            layer === 0
              ? 'rgba(34, 211, 238, 0.22)'
              : layer === 1
              ? 'rgba(236, 72, 153, 0.18)'
              : 'rgba(139, 92, 246, 0.2)';
          bgCtx.lineWidth = 2.4;
          bgCtx.stroke();
        }

        // Constellation Particles & Connections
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

        // Rotating 3D Hypercube in Background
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

      // WinterIsComing Box-Top Snow Physics & Fairy Lights
      if (snowEnabled) {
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
                    if (ci >= 0 && ci < pile.cols) {
                      pile.h[ci] = Math.min(pile.caps[ci], pile.h[ci] + 0.55 * SPREAD[k][1]);
                    }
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
            // Mouse sweep disturbs piled snow along box top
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

    skinBtn.addEventListener('click', () => {
      skinEnabled = !skinEnabled;
      localStorage.setItem('shiva_skin', skinEnabled ? '1' : '0');
      skinBtn.classList.toggle('active', skinEnabled);
      skinBtn.textContent = skinEnabled ? '⚡ 3D Skin: ON' : '⚡ 3D Skin: OFF';
      applyAll();
    });

    themeBtn.addEventListener('click', () => {
      themeIdx = (themeIdx + 1) % THEMES.length;
      localStorage.setItem('shiva_theme_idx', String(themeIdx));
      themeBtn.textContent = `🎨 ${THEMES[themeIdx].name}`;
      applyTheme();
    });

    snowBtn.addEventListener('click', () => {
      snowEnabled = !snowEnabled;
      localStorage.setItem('shiva_snow', snowEnabled ? '1' : '0');
      snowBtn.classList.toggle('active', snowEnabled);
      snowBtn.textContent = snowEnabled ? '❄️ Snow: ON' : '❄️ Snow: OFF';
    });

    gearBtn.addEventListener('click', () => {
      panel.style.display = panel.style.display === 'none' ? 'grid' : 'none';
    });

    panel.querySelector('#sp-accum').addEventListener('change', (e) => {
      boxAccum = e.target.checked;
      localStorage.setItem('shiva_accum', boxAccum ? '1' : '0');
    });
    panel.querySelector('#sp-lights').addEventListener('change', (e) => {
      fairyLights = e.target.checked;
      localStorage.setItem('shiva_lights', fairyLights ? '1' : '0');
    });
    panel.querySelector('#sp-dens').addEventListener('input', (e) => {
      snowDensity = Number(e.target.value);
      localStorage.setItem('shiva_density', String(snowDensity));
      panel.querySelector('#sp-dens-v').textContent = String(snowDensity);
    });
    panel.querySelector('#sp-wind').addEventListener('input', (e) => {
      windForce = Number(e.target.value);
      localStorage.setItem('shiva_wind', String(windForce));
      panel.querySelector('#sp-wind-v').textContent = String(windForce);
    });
    panel.querySelector('#sp-spd').addEventListener('input', (e) => {
      snowSpeed = Number(e.target.value);
      localStorage.setItem('shiva_speed', String(snowSpeed));
      panel.querySelector('#sp-spd-v').textContent = `${snowSpeed.toFixed(1)}x`;
    });
    panel.querySelector('#sp-shake').addEventListener('click', () => {
      clearSnowFlag = true;
    });
  };

  applyAll();
  setupEngines();

  ['turbo:load', 'pjax:end', 'popstate'].forEach((evt) => {
    window.addEventListener(evt, () => {
      applyAll();
      setupEngines();
    });
  });

  const obs = new MutationObserver(applyAll);
  obs.observe(document.body, { childList: true, subtree: true });
})();
