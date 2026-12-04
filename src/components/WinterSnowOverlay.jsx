import React, { useEffect, useRef, useState } from 'react';

/**
 * WinterIsComing (github.com/shivamprasad1001/winter-is-coming-gnome) inspired
 * 3-layer parallax snowfall, box-top snow pile accumulation, fairy lights, and live flow controls.
 */
const LAYERS = [
  { sizeMin: 1.8, sizeMax: 3.0, speedMin: 24, speedMax: 42, alphaMin: 0.35, alphaMax: 0.55, swayMin: 6, swayMax: 12, wind: 0.55 },
  { sizeMin: 3.0, sizeMax: 4.8, speedMin: 44, speedMax: 72, alphaMin: 0.62, alphaMax: 0.85, swayMin: 10, swayMax: 18, wind: 0.85 },
  { sizeMin: 4.8, sizeMax: 7.2, speedMin: 74, speedMax: 112, alphaMin: 0.85, alphaMax: 1.0, swayMin: 14, swayMax: 26, wind: 1.15 },
];

const BULB_COLORS = ['#22d3ee', '#ec4899', '#a855f7', '#34d399', '#fbbf24'];
const SPREAD = [[0, 1.0], [-1, 0.75], [1, 0.75], [-2, 0.45], [2, 0.45], [-3, 0.2], [3, 0.2]];
const COL_W = 4;

function rnd(a, b) {
  return a + Math.random() * (b - a);
}

export function WinterSnowOverlay() {
  const canvasRef = useRef(null);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [amount, setAmount] = useState(180);
  const [wind, setWind] = useState(28);
  const [speed, setSpeed] = useState(1.25);
  const [accumulateOnBoxes, setAccumulateOnBoxes] = useState(true);
  const [fairyLights, setFairyLights] = useState(true);

  const settingsRef = useRef({ enabled, amount, wind, speed, accumulateOnBoxes, fairyLights });
  const clearSignalRef = useRef(false);

  useEffect(() => {
    settingsRef.current = { enabled, amount, wind, speed, accumulateOnBoxes, fairyLights };
  }, [enabled, amount, wind, speed, accumulateOnBoxes, fairyLights]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const makeFlake = (randomY = false) => {
      const layerIdx = Math.floor(Math.random() * LAYERS.length);
      const L = LAYERS[layerIdx];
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

    let flakes = Array.from({ length: 320 }, () => makeFlake(true));
    let boxPiles = new Map();

    const syncBoxPiles = () => {
      const els = document.querySelectorAll('.fusion-box, .fusion-topbar');
      const next = new Map();
      els.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        if (r.width < 60 || r.bottom < 0 || r.top > window.innerHeight) return;
        const key = el.dataset.snowId || (el.dataset.snowId = `box-${idx}`);
        const cols = Math.max(4, Math.ceil(r.width / COL_W));
        let pile = boxPiles.get(key);
        if (!pile || pile.cols !== cols) {
          const h = new Float32Array(cols);
          const maxH = 14;
          const caps = new Float32Array(cols);
          for (let i = 0; i < cols; i++) {
            const edgeDist = Math.min(i + 0.5, cols - i - 0.5) * COL_W;
            caps[i] = maxH * Math.sqrt(Math.min(1, edgeDist / (maxH * 2.2)));
          }
          pile = { cols, h, caps, rect: r };
        } else {
          pile.rect = r;
        }
        next.set(key, pile);
      });
      boxPiles = next;
    };

    let lastTime = performance.now();
    let t = 0;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      t += dt;

      const s = settingsRef.current;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (clearSignalRef.current) {
        boxPiles.clear();
        clearSignalRef.current = false;
      }

      if (s.enabled) {
        syncBoxPiles();
        const activeCount = Math.min(flakes.length, s.amount);

        // Draw twinkling fairy lights along top edge of every visible box
        if (s.fairyLights) {
          boxPiles.forEach((pile) => {
            const r = pile.rect;
            const startX = r.left + 18;
            const endX = r.right - 18;
            const spacing = 32;
            let bulbIdx = 0;
            for (let bx = startX; bx <= endX; bx += spacing) {
              const col = BULB_COLORS[bulbIdx % BULB_COLORS.length];
              const pulse = 0.55 + 0.45 * Math.sin(t * 3.2 + bulbIdx * 0.9);
              const by = r.top + 2 + Math.sin((bx - startX) * 0.05) * 2;
              ctx.beginPath();
              ctx.arc(bx, by, 7, 0, Math.PI * 2);
              ctx.fillStyle = col;
              ctx.globalAlpha = 0.18 * pulse;
              ctx.fill();

              ctx.beginPath();
              ctx.arc(bx, by, 2.3, 0, Math.PI * 2);
              ctx.fillStyle = col;
              ctx.globalAlpha = 0.65 + 0.35 * pulse;
              ctx.fill();
              bulbIdx++;
            }
          });
          ctx.globalAlpha = 1;
        }

        // Update and draw snowflakes + accumulate on box top edges
        for (let i = 0; i < activeCount; i++) {
          const f = flakes[i];
          const sway = Math.cos(t * f.swayFreq + f.phase) * f.swayAmp;
          f.x += (s.wind * f.windFactor + sway) * dt;
          f.y += f.vy * s.speed * dt;

          if (f.x < -10) f.x = w + 10;
          if (f.x > w + 10) f.x = -10;

          if (s.accumulateOnBoxes) {
            let landed = false;
            boxPiles.forEach((pile) => {
              if (landed) return;
              const r = pile.rect;
              if (f.x >= r.left + 6 && f.x <= r.right - 6 && f.y >= r.top - 4 && f.y <= r.top + 8) {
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
            if (landed) {
              Object.assign(f, makeFlake(false));
            }
          }

          if (f.y > h + 12) {
            Object.assign(f, makeFlake(false));
          }

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = '#e0f2fe';
          ctx.globalAlpha = f.alpha;
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Render soft snow drifts resting on top of every box
        if (s.accumulateOnBoxes) {
          boxPiles.forEach((pile) => {
            const r = pile.rect;
            ctx.beginPath();
            ctx.moveTo(r.left + 12, r.top + 1);
            for (let c = 0; c < pile.cols; c++) {
              const px = r.left + (c + 0.5) * COL_W;
              if (px < r.left + 12 || px > r.right - 12) continue;
              ctx.lineTo(px, r.top + 1 - pile.h[c]);
            }
            ctx.lineTo(r.right - 12, r.top + 1);
            ctx.closePath();
            ctx.fillStyle = 'rgba(224, 242, 254, 0.86)';
            ctx.fill();
          });
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="winter-snow-canvas" aria-hidden="true" />

      <div className="winter-dock">
        {controlsOpen && (
          <div className="winter-control-panel">
            <div className="winter-panel-head">
              <span>❄️ WinterIsComing Flow</span>
              <a
                href="https://github.com/shivamprasad1001/winter-is-coming-gnome"
                target="_blank"
                rel="noreferrer"
                className="winter-src-link"
              >
                Source ↗
              </a>
            </div>

            <label className="winter-row">
              <span>Snow Flow</span>
              <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
            </label>

            <label className="winter-row">
              <span>Accumulate on Boxes</span>
              <input
                type="checkbox"
                checked={accumulateOnBoxes}
                onChange={(e) => setAccumulateOnBoxes(e.target.checked)}
              />
            </label>

            <label className="winter-row">
              <span>Box Fairy Lights</span>
              <input type="checkbox" checked={fairyLights} onChange={(e) => setFairyLights(e.target.checked)} />
            </label>

            <label className="winter-slider-row">
              <span>Density ({amount} flakes)</span>
              <input type="range" min="40" max="320" step="20" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            </label>

            <label className="winter-slider-row">
              <span>Wind Flow ({wind})</span>
              <input type="range" min="-120" max="120" step="8" value={wind} onChange={(e) => setWind(Number(e.target.value))} />
            </label>

            <label className="winter-slider-row">
              <span>Fall Speed ({speed.toFixed(2)}x)</span>
              <input type="range" min="0.5" max="2.5" step="0.1" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
            </label>

            <button
              type="button"
              className="winter-clear-btn"
              onClick={() => {
                clearSignalRef.current = true;
              }}
            >
              Shake Snow Off Boxes
            </button>
          </div>
        )}

        <button
          type="button"
          className="winter-toggle-pill"
          onClick={() => setControlsOpen((v) => !v)}
        >
          {enabled ? '❄️ Snow Flow: ON' : '❄️ Snow Flow: OFF'} · Controls
        </button>
      </div>
    </>
  );
}
