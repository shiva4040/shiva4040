import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/profileData';

/**
 * Interactive 3D Isometric Contribution City + Animated Activity Overview Radar.
 */
export function ContributionCity3D() {
  const { user, weeks } = PROFILE_DATA;
  const [hoveredCell, setHoveredCell] = useState(null);

  const originX = 120;
  const originY = 175;
  const dxW = 14;
  const dyW = 6.2;
  const dxD = 14.5;
  const dyD = -6.8;
  const tw = 6.4;
  const th = 3.2;

  const palette = (count) => {
    if (count === 0) return ['#172038', '#0d1324', '#121a2f'];
    if (count <= 2) return ['#2dd4bf', '#0d9488', '#0f766e'];
    if (count <= 5) return ['#38bdf8', '#0284c7', '#0369a1'];
    if (count <= 10) return ['#a78bfa', '#6d28d9', '#5b21b6'];
    return ['#fb7185', '#e11d48', '#be123c'];
  };

  return (
    <section className="fusion-box fusion-box-skyline">
      <div className="fusion-box-header">
        <div>
          <span className="fusion-tag tag-teal">◈ 3D ACTIVITY &amp; CONTRIBUTION CITY</span>
          <h2 className="fusion-heading">
            {user.totalContributions} Contributions Across an Interactive 3D Skyline
          </h2>
          <p className="fusion-sub">
            Hover any isometric tower to inspect commit density. Paired with a live Activity Overview radar.
          </p>
        </div>
        {hoveredCell ? (
          <div className="fusion-pill-live">
            Week {hoveredCell.w + 1} · Day {hoveredCell.d + 1}: <strong>{hoveredCell.cnt} commits</strong>
          </div>
        ) : (
          <div className="fusion-pill-live">26-Week Live Isometric Mesh</div>
        )}
      </div>

      <div className="skyline-grid-split">
        {/* Animated Activity Overview Radar */}
        <div className="fusion-subcard radar-card">
          <span className="fusion-mini-label">ANIMATED ACTIVITY OVERVIEW</span>
          <svg viewBox="0 0 260 250" className="radar-svg" role="img" aria-label="Animated Activity Overview">
            <circle cx="130" cy="122" r="78" fill="none" stroke="rgba(148,163,184,0.22)" />
            <circle cx="130" cy="122" r="50" fill="none" stroke="rgba(148,163,184,0.18)" strokeDasharray="4 4" />
            <line x1="130" y1="36" x2="130" y2="208" stroke="rgba(148,163,184,0.3)" />
            <line x1="44" y1="122" x2="216" y2="122" stroke="rgba(148,163,184,0.3)" />
            <g className="radar-sweep-rot">
              <line x1="130" y1="122" x2="130" y2="44" stroke="#22d3ee" strokeWidth="2.2" />
            </g>
            <polygon
              points="130,48 168,122 130,152 94,122"
              fill="rgba(45, 212, 191, 0.32)"
              stroke="#22d3ee"
              strokeWidth="2.2"
              className="radar-poly-pulse"
            />
            <text x="130" y="24" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
              COMMITS ({user.commits + user.privateContributions})
            </text>
            <text x="220" y="126" textAnchor="start" fill="#c4b5fd" fontSize="10" fontWeight="700">
              REPOS ({user.publicRepos})
            </text>
            <text x="130" y="226" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="700">
              PRs ({user.prs})
            </text>
            <text x="40" y="126" textAnchor="end" fill="#fda4af" fontSize="10" fontWeight="700">
              ISSUES ({user.issues})
            </text>
          </svg>
        </div>

        {/* Interactive 3D Isometric Skyline */}
        <div className="fusion-subcard skyline-canvas-card">
          <svg viewBox="0 0 600 320" className="skyline-svg" role="img" aria-label="3D Contribution Skyline">
            {weeks.map((days, wIdx) =>
              [...days].reverse().map((cnt, revIdx) => {
                const dIdx = days.length - 1 - revIdx;
                const cx = originX + wIdx * dxW + dIdx * dxD;
                const cy = originY + wIdx * dyW + dIdx * dyD;
                const h = cnt === 0 ? 4 : Math.min(92, 10 + Math.sqrt(cnt) * 16);
                const ty = cy - h;
                const [tc, lc, rc] = palette(cnt);
                return (
                  <g
                    key={`${wIdx}-${dIdx}`}
                    className={cnt > 0 ? 'tower-float' : ''}
                    style={{ animationDelay: `${(wIdx * 0.05).toFixed(2)}s` }}
                    onMouseEnter={() => setHoveredCell({ w: wIdx, d: dIdx, cnt })}
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    <polygon points={`${cx - tw},${ty} ${cx},${ty + th} ${cx},${cy + th} ${cx - tw},${cy}`} fill={lc} />
                    <polygon points={`${cx},${ty + th} ${cx + tw},${ty} ${cx + tw},${cy} ${cx},${cy + th}`} fill={rc} />
                    <polygon
                      points={`${cx},${ty - th} ${cx + tw},${ty} ${cx},${ty + th} ${cx - tw},${ty}`}
                      fill={tc}
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="0.5"
                    />
                  </g>
                );
              })
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}
