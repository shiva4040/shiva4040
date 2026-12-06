import React from 'react';

const FOCUS_DOMAINS = [
  {
    id: '01',
    code: 'AI Systems · AXION',
    badge: 'Core Domain',
    title: 'Cognitive Pipelines & AI Automation',
    desc: 'Designing modular cognitive pipelines, structured transfer engines, and automated reasoning workflows in Python with reproducible benchmark suites and Dockerized deployment.',
    math: 'AXION · Python · Cognitive Pipelines · Docker',
    tags: ['Cognitive Pipelines', 'AI Automation', 'Python']
  },
  {
    id: '02',
    code: 'FinTech AI · FinAIOS',
    badge: 'Live on Vercel',
    title: 'AI-Powered Financial Interfaces',
    desc: 'Building interactive financial management interfaces with React, Vite, Tailwind CSS, Recharts, CSV import pipelines, and an integrated AI financial assistant.',
    math: 'FinAIOS · React · Vite · Recharts',
    tags: ['React', 'Tailwind CSS', 'Recharts']
  },
  {
    id: '03',
    code: 'Mobile & Telemetry',
    badge: 'Loca & Tab A9',
    title: 'Real-Time Location & Touchless Automation',
    desc: 'Engineering real-time family safety, live telemetry, and WebSocket location sharing (Loca) alongside touchless Kotlin task scheduling for Android (Task-scheduling).',
    math: 'Loca · Task-scheduling · Kotlin · Node.js',
    tags: ['Kotlin', 'Jetpack Compose', 'WebSockets']
  },
  {
    id: '04',
    code: 'UI & Local Security',
    badge: 'Web · Flask',
    title: 'Browser 3D Glass UI & Offline Vaults',
    desc: 'Crafting Manifest V3 browser extensions with fluid plasma glass UI and 3D tilt physics (github-plasma-3d-skin), plus offline-ready local credential vaults in Flask.',
    math: 'Plasma 3D Skin · Password Manager · Flask',
    tags: ['Manifest V3', 'CSS3', 'Flask']
  }
];

/**
 * Editorial Focus Section with High-Impact Bento Grid & Interactive Glass Spotlight.
 */
export function Research() {
  const handleMouseMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const featured = FOCUS_DOMAINS[0];
  const supporting = FOCUS_DOMAINS.slice(1);

  return (
    <section className="section-wrapper" id="research">
      <div className="section-container">
        {/* Asymmetric 12-Column Section Header */}
        <div className="section-header-grid">
          <div className="section-header-main">
            <span className="section-category-tag">Core Focus</span>
            <h2 className="section-title">What I Build &amp; Explore</h2>
            <p className="section-description">
              Applied AI architectures, full-stack web platforms, browser extensions, and mobile automation systems built across my GitHub repositories.
            </p>
          </div>
          <div className="section-header-metric">
            <div className="metric-pill">
              <span className="metric-value">04</span>
              <span className="metric-label">Core Domains</span>
            </div>
          </div>
        </div>

        {/* High-Impact Bento Grid */}
        <div className="research-bento-grid">
          {/* Top Row: Primary Featured Anchor Tile (Spans 8 cols) */}
          <article
            className="research-bento-featured has-spotlight"
            onMouseMove={handleMouseMove}
          >
            <div className="glass-spotlight-layer" aria-hidden="true" />
            <div>
              <div className="pillar-header">
                <span className="pillar-code">{featured.code}</span>
                <span className="pillar-topic-badge" style={{ background: 'rgba(37, 99, 235, 0.1)', color: 'var(--accent-azure)' }}>
                  ★ Primary Focus
                </span>
              </div>
              <h3 className="pillar-title">{featured.title}</h3>
              <p className="pillar-desc">{featured.desc}</p>
            </div>

            <div>
              <div className="pillar-math-strip">
                <code>{featured.math}</code>
              </div>
              <div className="pillar-tags">
                {featured.tags.map((tag) => (
                  <span className="tag-capsule" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Top Row Right: Engineering Principle Bento Tile (Spans 4 cols) */}
          <aside
            className="research-bento-quote has-spotlight"
            onMouseMove={handleMouseMove}
          >
            <div className="glass-spotlight-layer" aria-hidden="true" />
            <div className="quote-symbol">ENGINEERING PRINCIPLE</div>
            <blockquote className="quote-text" style={{ fontSize: '1.08rem', lineHeight: 1.6, margin: '14px 0' }}>
              "Build real systems from first principles — clean architecture, measurable benchmarks, and software people can actually run."
            </blockquote>
            <span className="mono-tag" style={{ color: 'var(--accent-indigo)', fontSize: '0.74rem', marginTop: '12px' }}>
              Python · React · Kotlin · Systems
            </span>
          </aside>

          {/* Bottom Row: 3 Asymmetric Pillar Cards (Spans 12 cols, 3x4) */}
          <div className="research-bento-subgrid">
            {supporting.map((domain) => (
              <article
                className="research-bento-card has-spotlight"
                key={domain.id}
                onMouseMove={handleMouseMove}
              >
                <div className="glass-spotlight-layer" aria-hidden="true" />
                <div>
                  <div className="pillar-header">
                    <span className="pillar-code">{domain.code}</span>
                    <span className="pillar-topic-badge">{domain.badge}</span>
                  </div>
                  <h4 className="pillar-title" style={{ fontSize: '1.2rem' }}>{domain.title}</h4>
                  <p className="pillar-desc" style={{ fontSize: '0.92rem' }}>{domain.desc}</p>
                </div>

                <div>
                  <div className="pillar-math-strip">
                    <code>{domain.math}</code>
                  </div>
                  <div className="pillar-tags">
                    {domain.tags.map((tag) => (
                      <span className="tag-capsule" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
