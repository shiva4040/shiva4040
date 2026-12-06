import React, { useEffect, useRef, useState } from 'react';

const PROJECTS = [
  {
    id: '01',
    label: 'Project 01 · AI Systems',
    status: 'Active · Python',
    title: 'AXION — Cognitive Pipeline & Automation Engine',
    summary:
      'Modular cognitive pipelines, structured transfer engine, and intelligent AI automation architecture in Python. Includes benchmark suites, multi-domain reasoning workflows, and Dockerized deployment.',
    tech: ['Python', 'Cognitive Pipelines', 'AI Automation', 'Docker'],
    linkText: 'View Repository',
    linkHref: 'https://github.com/shiva4040/AXION',
    demoText: 'Live Site',
    demoHref: 'https://shiva4040.github.io/AXION/',
    schematic: 'AXION_PIPELINE_TOPOLOGY',
    renderSvg: () => (
      <svg className="visual-svg-canvas" viewBox="0 0 280 160" fill="none" aria-hidden="true">
        <rect x="24" y="58" width="52" height="44" rx="10" fill="#F8FAFC" stroke="#0D0E14" strokeWidth="1.4" />
        <rect x="114" y="28" width="52" height="40" rx="10" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
        <rect x="114" y="92" width="52" height="40" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="204" y="58" width="52" height="44" rx="10" fill="#0D0E14" stroke="#0D0E14" strokeWidth="1.4" />
        <path d="M76 74 C95 74, 95 48, 114 48" stroke="#6366F1" strokeWidth="1.5" />
        <path d="M76 86 C95 86, 95 112, 114 112" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M166 48 C185 48, 185 74, 204 74" stroke="#6366F1" strokeWidth="1.5" />
        <path d="M166 112 C185 112, 185 86, 204 86" stroke="#2563EB" strokeWidth="1.5" />
        <circle cx="50" cy="80" r="5" fill="#0D0E14" />
        <circle cx="140" cy="48" r="5" fill="#6366F1" />
        <circle cx="140" cy="112" r="5" fill="#2563EB" />
        <circle cx="230" cy="80" r="5" fill="#FFFFFF" />
      </svg>
    )
  },
  {
    id: '02',
    label: 'Project 02 · FinTech AI',
    status: 'Live · Vercel',
    title: 'FinAIOS — AI Financial Management System',
    summary:
      'AI-powered financial management interface featuring interactive cash-flow analytics, CSV import pipelines, notification telemetry, and an integrated AI financial assistant.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Recharts'],
    linkText: 'View Repository',
    linkHref: 'https://github.com/shiva4040/FinAIOS',
    demoText: 'Live App',
    demoHref: 'https://finai-sooty.vercel.app',
    schematic: 'FINAIOS_ANALYTICS_FLOW',
    renderSvg: () => (
      <svg className="visual-svg-canvas" viewBox="0 0 280 160" fill="none" aria-hidden="true">
        <line x1="34" y1="132" x2="246" y2="132" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="46" y="96" width="18" height="36" rx="4" fill="#E2E8F0" />
        <rect x="78" y="76" width="18" height="56" rx="4" fill="#CBD5E1" />
        <rect x="110" y="84" width="18" height="48" rx="4" fill="#93C5FD" />
        <rect x="142" y="54" width="18" height="78" rx="4" fill="#6366F1" />
        <rect x="174" y="64" width="18" height="68" rx="4" fill="#3B82F6" />
        <rect x="206" y="36" width="18" height="96" rx="4" fill="#0D0E14" />
        <path d="M46 90 L86 68 L118 76 L150 44 L182 54 L215 26" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="150" cy="44" r="4" fill="#6366F1" />
        <circle cx="215" cy="26" r="4.5" fill="#2563EB" />
      </svg>
    )
  },
  {
    id: '03',
    label: 'Project 03 · Browser Extension',
    status: 'Manifest V3',
    title: 'GitHub Plasma 3D Skin',
    summary:
      'Universal Manifest V3 browser extension that transforms every GitHub profile and repository with a fluid plasma glass UI, interactive 3D tilt physics, custom theme presets, and ambient snow effects.',
    tech: ['Manifest V3', 'CSS3', 'JavaScript', '3D Glass UI'],
    linkText: 'View Repository',
    linkHref: 'https://github.com/shiva4040/github-plasma-3d-skin',
    schematic: 'PLASMA_3D_SHADER_GRID',
    renderSvg: () => (
      <svg className="visual-svg-canvas" viewBox="0 0 280 160" fill="none" aria-hidden="true">
        <polygon points="56,120 204,136 226,48 78,32" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.4" />
        <polygon points="72,106 196,118 212,44 88,32" fill="#FFFFFF" fillOpacity="0.85" stroke="#2563EB" strokeWidth="1.5" />
        <circle cx="118" cy="64" r="14" fill="#E0E7FF" stroke="#6366F1" strokeWidth="1.2" />
        <line x1="142" y1="58" x2="190" y2="62" stroke="#0D0E14" strokeWidth="2" strokeLinecap="round" />
        <line x1="142" y1="70" x2="178" y2="74" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="96" y="88" width="88" height="12" rx="6" fill="#DBEAFE" />
        <circle cx="216" cy="36" r="4" fill="#6366F1" />
        <circle cx="60" cy="48" r="3" fill="#2563EB" />
      </svg>
    )
  },
  {
    id: '04',
    label: 'Project 04 · Real-Time Systems',
    status: 'Full-Stack',
    title: 'Beacon — Real-Time Safety & Location Platform',
    summary:
      'End-to-end real-time location, Circle management, driving analytics, geofencing, route history, and emergency alert platform spanning an Android client, Node backend, and web dashboard.',
    tech: ['JavaScript', 'Android', 'Geofencing', 'Real-Time Telemetry'],
    linkText: 'View Repository',
    linkHref: 'https://github.com/shiva4040/beacon-location-platform',
    schematic: 'BEACON_GEOFENCE_MESH',
    renderSvg: () => (
      <svg className="visual-svg-canvas" viewBox="0 0 280 160" fill="none" aria-hidden="true">
        <circle cx="140" cy="80" r="56" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="140" cy="80" r="36" stroke="#6366F1" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx="140" cy="80" r="16" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
        <circle cx="140" cy="80" r="5" fill="#0D0E14" />
        <circle cx="184" cy="52" r="4.5" fill="#6366F1" />
        <circle cx="94" cy="104" r="4.5" fill="#2563EB" />
        <line x1="140" y1="80" x2="184" y2="52" stroke="#6366F1" strokeWidth="1.2" />
        <line x1="140" y1="80" x2="94" y2="104" stroke="#2563EB" strokeWidth="1.2" />
      </svg>
    )
  },
  {
    id: '05',
    label: 'Project 05 · Mobile Automation',
    status: 'Android · Kotlin',
    title: 'Touchless Task Scheduling & Automation',
    summary:
      'Native Android touchless task scheduling and device automation application engineered in Kotlin for Samsung Galaxy Tab A9, enabling hands-free workflow execution.',
    tech: ['Kotlin', 'Android SDK', 'Gradle', 'Automation'],
    linkText: 'View Repository',
    linkHref: 'https://github.com/shiva4040/Task-scheduling',
    schematic: 'TOUCHLESS_SCHEDULER_DAG',
    renderSvg: () => (
      <svg className="visual-svg-canvas" viewBox="0 0 280 160" fill="none" aria-hidden="true">
        <rect x="92" y="22" width="96" height="116" rx="14" fill="#F8FAFC" stroke="#0D0E14" strokeWidth="1.5" />
        <rect x="104" y="38" width="72" height="18" rx="6" fill="#E0E7FF" stroke="#6366F1" strokeWidth="1.2" />
        <rect x="104" y="66" width="72" height="18" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.2" />
        <rect x="104" y="94" width="72" height="18" rx="6" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.2" />
        <circle cx="114" cy="47" r="3" fill="#6366F1" />
        <circle cx="114" cy="75" r="3" fill="#2563EB" />
        <circle cx="114" cy="103" r="3" fill="#0D0E14" />
        <line x1="124" y1="47" x2="166" y2="47" stroke="#0D0E14" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="124" y1="75" x2="160" y2="75" stroke="#0D0E14" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="124" y1="103" x2="152" y2="103" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: '06',
    label: 'Project 06 · Security',
    status: 'Offline-Ready',
    title: 'Offline Local Password Manager',
    summary:
      'Self-hosted, offline-ready credential vault built with Flask, HTML, CSS, and JavaScript for encrypted local secret storage without cloud dependencies.',
    tech: ['Python', 'Flask', 'Local Encryption', 'JavaScript'],
    linkText: 'View Repository',
    linkHref: 'https://github.com/shiva4040/password_manager_system',
    schematic: 'LOCAL_VAULT_CIPHER',
    renderSvg: () => (
      <svg className="visual-svg-canvas" viewBox="0 0 280 160" fill="none" aria-hidden="true">
        <path d="M140 24 L192 44 V82 C192 112 168 132 140 142 C112 132 88 112 88 82 V44 L140 24 Z" fill="#F8FAFC" stroke="#0D0E14" strokeWidth="1.5" />
        <rect x="122" y="74" width="36" height="28" rx="6" fill="#E0E7FF" stroke="#6366F1" strokeWidth="1.5" />
        <path d="M129 74 V64 C129 57.5 134 53 140 53 C146 53 151 57.5 151 64 V74" stroke="#2563EB" strokeWidth="1.6" />
        <circle cx="140" cy="88" r="3.5" fill="#0D0E14" />
      </svg>
    )
  }
];

/**
 * Editorial Projects Section featuring pure CSS sticky card stacking
 * with subtle physical scale-down and opacity dim when covered.
 */
export function Projects() {
  const [coveredCards, setCoveredCards] = useState({});
  const cardRefs = useRef([]);

  const handleCardMouseMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isMobile || prefersReducedMotion) return;

    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const baseOffset = 100;
        const newCovered = {};

        for (let i = 0; i < cardRefs.current.length - 1; i++) {
          const nextCard = cardRefs.current[i + 1];
          if (nextCard) {
            const nextRect = nextCard.getBoundingClientRect();
            const threshold = baseOffset + (i + 1) * 18 + 40;
            if (nextRect.top <= threshold) {
              newCovered[i] = true;
            }
          }
        }

        setCoveredCards(newCovered);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="section-wrapper" id="projects">
      <div className="section-container">
        {/* Asymmetric 12-Column Section Header */}
        <div className="section-header-grid">
          <div className="section-header-main">
            <span className="section-category-tag">Engineering &amp; Open Source</span>
            <h2 className="section-title">Selected Projects</h2>
            <p className="section-description">
              Production systems, AI automation engines, browser extensions, and mobile applications built and maintained on GitHub.
            </p>
          </div>
          <div className="section-header-metric">
            <div className="metric-pill">
              <span className="metric-value">0{PROJECTS.length}</span>
              <span className="metric-label">Shipped Repos</span>
            </div>
          </div>
        </div>

        {/* Editorial Disclosure */}
        <div className="editorial-disclosure-bar">
          <span className="disclosure-text">
            Original repositories from github.com/shiva4040 — spanning cognitive AI pipelines, FinTech, browser UI, and Android systems.
          </span>
        </div>

        {/* Stacking Cards Container */}
        <div className="projects-stack-deck">
          {PROJECTS.map((project, index) => {
            const isCovered = !!coveredCards[index];
            const zIndex = 10 + index;
            const topOffset = `calc(clamp(80px, 10vh, 110px) + ${index * 18}px)`;

            return (
              <article
                key={project.id}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`project-stack-card has-spotlight ${isCovered ? 'card-is-covered' : ''}`}
                style={{
                  zIndex,
                  top: topOffset
                }}
                onMouseMove={handleCardMouseMove}
              >
                <div className="glass-spotlight-layer" aria-hidden="true" />
                <div className="stack-card-inner">
                  {/* Left Plate: Information & Hierarchy (Spans 7 cols) */}
                  <div className="project-detail-plate">
                    <div className="project-meta-strip">
                      <span className="project-index-tag">{project.label}</span>
                      <span className="project-status-badge">{project.status}</span>
                    </div>

                    <h3 className="project-card-heading">{project.title}</h3>
                    <p className="project-summary-text">{project.summary}</p>

                    <div className="project-tech-matrix">
                      {project.tech.map((t) => (
                        <span className="tech-pill" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                      <a
                        href={project.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-action"
                      >
                        <span>{project.linkText}</span>
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12" aria-hidden="true">
                          <path d="M1 11L11 1M11 1H3M11 1V9" />
                        </svg>
                      </a>

                      {project.demoHref && (
                        <a
                          href={project.demoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-action"
                        >
                          <span>{project.demoText}</span>
                          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12" aria-hidden="true">
                            <path d="M1 11L11 1M11 1H3M11 1V9" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Plate: SVG Schematic Viewport (Spans 5 cols) */}
                  <div className="project-visual-plate" aria-hidden="true">
                    {project.renderSvg()}
                    <span className="viewport-schematic-label">{project.schematic}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
