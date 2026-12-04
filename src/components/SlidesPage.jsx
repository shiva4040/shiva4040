import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    num: '01',
    tag: 'VISION // IDENTITY',
    accent: '#22d3ee',
    title: 'Perception → Meaning → Action',
    subtitle: 'Human-Centric AI, Affective Computing & Interactive Systems',
    body: 'Shiva (@shiva4040) builds intelligent systems bridging computer vision, on-device neural inference, and fluid 3D web interfaces.',
    bullets: [
      '553 contributions in the past year across 367 active days',
      '188-day longest engineering streak with 16 public systems',
      'Core stack: Python, Kotlin, PyTorch, TypeScript & React'
    ]
  },
  {
    num: '02',
    tag: 'AFFECTIVE AI // MOODIFY',
    accent: '#ec4899',
    title: 'Cross-Modal Affect Sensing',
    subtitle: 'MoodifyAI: Facial Emotion → Personalized Audio Loop',
    body: 'Detects emotional cues from facial expressions in real time and adapts music recommendations to mood drift.',
    bullets: [
      'Vision-to-audio emotion mapping with low latency',
      'Closed-loop user feedback adaptation',
      'Full README architecture available in Repo Pages'
    ]
  },
  {
    num: '03',
    tag: 'NATIVE & EDGE // SYSTEMS',
    accent: '#10b981',
    title: 'On-Device & Desktop Speed',
    subtitle: 'previewmacos · Facelock · Task-scheduling',
    body: 'Software built to run locally at native speed with privacy-first execution and zero cloud dependency.',
    bullets: [
      'previewmacos: PyQt6 + PyMuPDF PDF/image viewer with signing & redaction',
      'Task-scheduling: Touchless Android automation in Kotlin for Galaxy Tab A9',
      'Facelock: Real-time OpenCV biometric recognition'
    ]
  },
  {
    num: '04',
    tag: 'FINTECH & WEB // FUSION',
    accent: '#f59e0b',
    title: 'Fluid Plasma Web Engineering',
    subtitle: 'finAI · AXION · shiva404.in',
    body: 'Combining modern React, Vite, Recharts, and 3D particle shaders to turn technical telemetry into expressive UI.',
    bullets: [
      'finAI: AI-powered financial management dashboard with Recharts',
      'AXION: Modular intelligent automation framework in Python',
      'shiva404.in: Multi-page 3D glassmorphic AI portfolio'
    ]
  },
  {
    num: '05',
    tag: 'FIRST PRINCIPLES // MATH',
    accent: '#a855f7',
    title: 'From-Scratch Deep Learning',
    subtitle: 'MNIST-From-Scratch-NumPy & Neuro-Symbolic AI',
    body: 'Deriving forward passes, backpropagation, and explainable reasoning graphs directly from linear algebra.',
    bullets: [
      'Digit recognition built purely with Math & NumPy (no PyTorch)',
      'AI-Career-Guidance-System with transparent skill-path logic',
      'password_manager_system local vault + memorability UX study'
    ]
  },
  {
    num: '06',
    tag: 'ROADMAP // COLLABORATE',
    accent: '#38bdf8',
    title: 'Open Research & Live Sync',
    subtitle: 'Automated 3D GitHub Profile & GitSkins Ecosystem',
    body: 'Continuously evolving open-source tooling with daily GitHub Actions SVG synthesis and interactive 3D visualizations.',
    bullets: [
      'Daily GraphQL-powered 3D Contribution City & Repo Galaxy',
      'GitSkins Contribution City & interactive 3D Ramen Shop previews',
      'Open to AI/ML research & creative engineering collaborations'
    ]
  }
];

/**
 * Interactive Multi-Page Presentation Slides Deck.
 */
export function SlidesPage({ onOpenRepo }) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % SLIDES.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section className="fusion-box fusion-slides-deck">
      <div className="slides-topbar">
        <span className="fusion-tag" style={{ color: slide.accent, borderColor: slide.accent }}>
          🎞️ {slide.tag}
        </span>
        <div className="slide-dots">
          {SLIDES.map((s, i) => (
            <button
              key={s.num}
              type="button"
              className={`slide-dot-btn ${i === index ? 'active' : ''}`}
              style={i === index ? { background: slide.accent, color: '#03050d' } : undefined}
              onClick={() => setIndex(i)}
            >
              {s.num}
            </button>
          ))}
        </div>
      </div>

      <div key={slide.num} className="slide-stage-card" style={{ borderColor: `${slide.accent}66` }}>
        <div className="slide-number-bg" style={{ color: slide.accent }}>
          {slide.num}
        </div>
        <h2 className="slide-title" style={{ color: '#ffffff' }}>{slide.title}</h2>
        <p className="slide-subtitle" style={{ color: slide.accent }}>{slide.subtitle}</p>
        <p className="slide-body">{slide.body}</p>
        <ul className="slide-bullets">
          {slide.bullets.map((b) => (
            <li key={b}>
              <span className="bullet-glow" style={{ background: slide.accent }} />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="slides-controls">
        <button
          type="button"
          className="fusion-btn"
          onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
        >
          ← Previous Slide
        </button>
        <button type="button" className="fusion-btn fusion-btn-ghost" onClick={() => onOpenRepo('finAI')}>
          Explore Repo Pages →
        </button>
        <button
          type="button"
          className="fusion-btn fusion-btn-primary"
          style={{ background: slide.accent, color: '#03050d' }}
          onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
        >
          Next Slide →
        </button>
      </div>
    </section>
  );
}
