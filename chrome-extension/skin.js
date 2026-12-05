// GitHub Plasma 3D Skin v1.3.0 — Universal GitHub Skin with Theme Presets, 3D Tilt & Winter Snow HUD
(() => {
  const TILT_SELECTOR =
    '.pinned-item-list-item, #user-repositories-list > ul > li, .Layout-sidebar .BorderGrid-cell, .timeline-comment';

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

  const applyTheme = () => {
    document.body.classList.toggle('shiva-plasma-theme', skinEnabled);
    const t = THEMES[themeIdx];
    document.body.style.setProperty('--sp-accent1', t.a1);
    document.body.style.setProperty('--sp-accent2', t.a2);
    document.body.style.setProperty('--sp-accent3', t.a3);
  };

  const applyAll = () => {
    applyTheme();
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
      applyTheme();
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
