// Shiva4040 Plasma 3D Skin v1.1.0: 3D card tilt + optional WinterIsComing snow overlay on GitHub
(() => {
  const applyTilt = () => {
    document
      .querySelectorAll('.pinned-item-list-item, #user-repositories-list > ul > li')
      .forEach((card) => {
        if (card.dataset.plasmaBound) return;
        card.dataset.plasmaBound = '1';
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
  };

  // Optional gentle WinterIsComing snow toggle pill
  const setupSnow = () => {
    if (document.getElementById('shiva-plasma-hud')) return;
    let snowOn = false;
    let rafId = 0;

    const canvas = document.createElement('canvas');
    canvas.id = 'shiva-snow-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const hud = document.createElement('button');
    hud.id = 'shiva-plasma-hud';
    hud.type = 'button';
    hud.textContent = '✨ Plasma 3D Active · ❄️ Snow: OFF';
    document.body.appendChild(hud);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const flakes = Array.from({ length: 90 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.7 + Math.random() * 1.4,
      vx: -0.3 + Math.random() * 0.6,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!snowOn) return;
      ctx.fillStyle = 'rgba(224, 242, 254, 0.8)';
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > canvas.height) { f.y = -6; f.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    };

    hud.addEventListener('click', () => {
      snowOn = !snowOn;
      hud.textContent = snowOn ? '✨ Plasma 3D Active · ❄️ Snow: ON' : '✨ Plasma 3D Active · ❄️ Snow: OFF';
      cancelAnimationFrame(rafId);
      if (snowOn) loop();
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
  };

  applyTilt();
  setupSnow();
  const obs = new MutationObserver(applyTilt);
  obs.observe(document.body, { childList: true, subtree: true });
})();
