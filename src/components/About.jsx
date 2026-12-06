import React from 'react';

/**
 * Editorial About Section & Technical Taxonomy Matrix grounded in Shiva's GitHub profile.
 */
export function About() {
  const handleMouseMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="section-wrapper" id="about">
      <div className="section-container">
        {/* Asymmetric 12-Column Section Header */}
        <div className="section-header-grid">
          <div className="section-header-main">
            <span className="section-category-tag">Profile &amp; Stack</span>
            <h2 className="section-title">About Shiva</h2>
            <p className="section-description">
              Developer and applied AI builder from India (github.com/shiva4040), shipping open-source systems across AI, web, and Android.
            </p>
          </div>
          <div className="section-header-metric">
            <div className="metric-pill">
              <span className="metric-value">15+</span>
              <span className="metric-label">Public Repos</span>
            </div>
          </div>
        </div>

        <div className="about-editorial-grid">
          {/* Left Column: Narrative Bio in Frosted Glass Bento Plate (Spans 7 cols) */}
          <div
            className="about-bio-column has-spotlight"
            style={{
              background: 'var(--glass-tier-panel-bg)',
              backdropFilter: 'var(--glass-tier-panel-blur)',
              WebkitBackdropFilter: 'var(--glass-tier-panel-blur)',
              border: 'var(--glass-tier-panel-border)',
              boxShadow: 'var(--glass-tier-panel-shadow)',
              borderRadius: '28px',
              padding: 'clamp(28px, 4vw, 44px)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseMove={handleMouseMove}
          >
            <div className="glass-spotlight-layer" aria-hidden="true" />
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="mono-tag" style={{ color: 'var(--accent-azure)', fontSize: '0.74rem' }}>
                PROFILE OVERVIEW
              </span>
            </div>

            <p className="bio-lead">
              I am Shiva (shiva4040), an India-based developer and applied AI builder focused on turning ideas into working, end-to-end software.
            </p>
            <p className="bio-para">
              My repositories span modular Python AI pipelines (AXION), React-based financial analytics (FinAIOS), Manifest V3 browser extensions (github-plasma-3d-skin), and real-time location and Android automation apps (Beacon, Task-scheduling).
            </p>
            <p className="bio-para">
              I prioritize practical, self-contained engineering — from offline-ready Flask security tools to Dockerized AI workflows — keeping every project reproducible, cleanly structured, and open on GitHub.
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
              <span className="metric-pill" style={{ background: 'rgba(37, 99, 235, 0.08)', color: 'var(--accent-azure)' }}>
                <span className="metric-label" style={{ color: 'var(--accent-azure)', fontWeight: 600 }}>INDIA · SHIVA4040</span>
              </span>
              <span className="metric-pill" style={{ background: 'rgba(99, 102, 241, 0.08)', color: 'var(--accent-indigo)' }}>
                <span className="metric-label" style={{ color: 'var(--accent-indigo)', fontWeight: 600 }}>OPEN SOURCE BUILDER</span>
              </span>
            </div>
          </div>

          {/* Right Column: Structured Taxonomy with Glass Cards (Spans 5 cols) */}
          <div className="taxonomy-stack">
            <div className="taxonomy-glass-card has-spotlight" onMouseMove={handleMouseMove}>
              <div className="glass-spotlight-layer" aria-hidden="true" />
              <div className="taxonomy-category-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
                <span>AI &amp; Backend</span>
              </div>
              <div className="taxonomy-pills-wrap">
                <span className="skill-tag">Python</span>
                <span className="skill-tag">Flask</span>
                <span className="skill-tag">NumPy</span>
                <span className="skill-tag">Cognitive Pipelines</span>
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">REST APIs</span>
              </div>
            </div>

            <div className="taxonomy-glass-card has-spotlight" onMouseMove={handleMouseMove}>
              <div className="glass-spotlight-layer" aria-hidden="true" />
              <div className="taxonomy-category-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
                <span>Frontend &amp; Extensions</span>
              </div>
              <div className="taxonomy-pills-wrap">
                <span className="skill-tag">React</span>
                <span className="skill-tag">Vite</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">Tailwind CSS</span>
                <span className="skill-tag">Recharts</span>
                <span className="skill-tag">Manifest V3</span>
              </div>
            </div>

            <div className="taxonomy-glass-card has-spotlight" onMouseMove={handleMouseMove}>
              <div className="glass-spotlight-layer" aria-hidden="true" />
              <div className="taxonomy-category-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span>Mobile &amp; Tooling</span>
              </div>
              <div className="taxonomy-pills-wrap">
                <span className="skill-tag">Kotlin</span>
                <span className="skill-tag">Android SDK</span>
                <span className="skill-tag">Gradle</span>
                <span className="skill-tag">Git &amp; GitHub</span>
                <span className="skill-tag">Linux</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
