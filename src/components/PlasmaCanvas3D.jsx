import React, { useEffect, useRef } from 'react';

/**
 * Full-viewport 3D Fluid Plasma & Rotating Isometric Cube Canvas.
 */
export function PlasmaCanvas3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: 70 }, (_, i) => ({
      x: (i * 137.5) % window.innerWidth,
      y: (i * 89.3) % window.innerHeight,
      vx: ((i % 7) - 3) * 0.14,
      vy: ((i % 5) - 2) * 0.14,
      r: 1.2 + (i % 3) * 0.9,
      color: ['#22d3ee', '#ec4899', '#8b5cf6', '#34d399', '#fbbf24'][i % 5],
    }));

    const cubeVertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const onMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    let t = 0;
    const draw = () => {
      t += 0.014;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Plasma fluid wave ribbons
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const yBase = h * (0.35 + layer * 0.22);
        for (let x = 0; x <= w; x += 24) {
          const y =
            yBase +
            Math.sin(x * 0.004 + t + layer * 1.4) * 38 +
            Math.cos(x * 0.008 - t * 0.8) * 18 +
            pointerY * 22;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          layer === 0
            ? 'rgba(34, 211, 238, 0.14)'
            : layer === 1
            ? 'rgba(236, 72, 153, 0.11)'
            : 'rgba(139, 92, 246, 0.12)';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      // Drifting particles + constellation links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.65;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Rotating 3D wireframe cube on right background
      const cx = w * 0.82 + pointerX * 26;
      const cy = h * 0.42 + pointerY * 26;
      const scale = Math.min(w, h) * 0.12;
      const ax = t * 0.7 + pointerY * 0.4;
      const ay = t * 0.9 + pointerX * 0.4;

      const proj = cubeVertices.map(([x, y, z]) => {
        const y1 = y * Math.cos(ax) - z * Math.sin(ax);
        const z1 = y * Math.sin(ax) + z * Math.cos(ax);
        const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
        const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
        const d = 3.6 / (3.6 - z2);
        return [cx + x2 * scale * d, cy + y1 * scale * d];
      });

      ctx.strokeStyle = 'rgba(103, 232, 249, 0.24)';
      ctx.lineWidth = 1.4;
      for (const [a, b] of cubeEdges) {
        ctx.beginPath();
        ctx.moveTo(proj[a][0], proj[a][1]);
        ctx.lineTo(proj[b][0], proj[b][1]);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="plasma-canvas-3d" aria-hidden="true" />;
}
