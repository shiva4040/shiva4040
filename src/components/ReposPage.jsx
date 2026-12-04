import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/profileData';

const POPULAR_NAMES = new Set([
  'finAI',
  'previewmacos',
  'AXION',
  'Task-scheduling',
  'Facelock',
  'MoodifyAI',
  'MNIST-From-Scratch-NumPy',
  'password_manager_system',
]);

/**
 * Repositories Hub + Dedicated Per-Repo Detail Page powered by live READMEs.
 */
export function ReposPage({ selectedRepo, onSelectRepo, onBackToHub }) {
  const { repos } = PROFILE_DATA;
  const [filter, setFilter] = useState('popular');
  const visibleRepos = filter === 'popular' ? repos.filter((r) => POPULAR_NAMES.has(r.name)) : repos;

  if (selectedRepo) {
    const idx = repos.findIndex((r) => r.name === selectedRepo);
    const repo = repos[idx >= 0 ? idx : 0];
    const prev = repos[(idx - 1 + repos.length) % repos.length];
    const next = repos[(idx + 1) % repos.length];

    return (
      <section className="fusion-box repo-detail-page" style={{ borderColor: `${repo.accent}66` }}>
        <div className="repo-detail-nav">
          <button type="button" className="fusion-btn fusion-btn-ghost" onClick={onBackToHub}>
            ← All Repository Pages
          </button>
          <span className="fusion-tag" style={{ color: repo.accent, borderColor: repo.accent }}>
            {repo.glyph} {repo.theme} // {repo.language}
          </span>
        </div>

        <div className="repo-hero-panel" style={{ background: repo.bg, borderColor: `${repo.accent}44` }}>
          <div className="repo-glyph-big" style={{ color: repo.accent }}>{repo.glyph}</div>
          <div>
            <h1 className="repo-detail-title">{repo.name}</h1>
            <p className="repo-detail-desc">{repo.description}</p>
            <div className="repo-meta-pills">
              <span className="meta-pill">★ {repo.stars} Stars</span>
              <span className="meta-pill">⑂ {repo.forks} Forks</span>
              {repo.languages.map((lang) => (
                <span key={lang} className="meta-pill" style={{ borderColor: `${repo.accent}55` }}>
                  {lang}
                </span>
              ))}
              <a href={repo.url} target="_blank" rel="noreferrer" className="meta-pill meta-pill-link">
                Open on GitHub ↗
              </a>
            </div>
          </div>
        </div>

        <div className="repo-readme-box">
          <h3>📄 Repository README Explanation</h3>
          <pre className="repo-readme-pre">
            {repo.readme ? repo.readme : `${repo.name}\n\n${repo.description}\n\nVisit ${repo.url} for source code.`}
          </pre>
        </div>

        <div className="slides-controls">
          <button type="button" className="fusion-btn" onClick={() => onSelectRepo(prev.name)}>
            ← {prev.name}
          </button>
          <button type="button" className="fusion-btn fusion-btn-primary" onClick={() => onSelectRepo(next.name)}>
            {next.name} →
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="fusion-box">
      <div className="fusion-box-header">
        <div>
          <span className="fusion-tag tag-pink">✦ REPOSITORY UNIVERSE // MULTI-PAGE HUB</span>
          <h2 className="fusion-heading">Popular &amp; All Repositories · Stylized Multi-Page Cards</h2>
          <p className="fusion-sub">
            Switch between Popular Repositories and All Systems, or click any box to open its dedicated README page.
          </p>
        </div>
        <div className="fusion-cta-row">
          <button
            type="button"
            className={`fusion-nav-tab ${filter === 'popular' ? 'active' : ''}`}
            onClick={() => setFilter('popular')}
          >
            🔥 Popular ({repos.filter((r) => POPULAR_NAMES.has(r.name)).length})
          </button>
          <button
            type="button"
            className={`fusion-nav-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            📦 All Repos ({repos.length})
          </button>
        </div>
      </div>

      <div className="repo-cards-grid">
        {visibleRepos.map((repo) => (
          <button
            key={repo.name}
            type="button"
            className="repo-stylized-box"
            style={{ background: repo.bg, borderColor: `${repo.accent}55` }}
            onClick={() => onSelectRepo(repo.name)}
          >
            <div className="repo-box-top">
              <span className="repo-box-glyph" style={{ color: repo.accent }}>{repo.glyph}</span>
              <span className="repo-box-theme" style={{ color: repo.accent }}>{repo.theme}</span>
            </div>
            <h3 className="repo-box-title">{repo.name}</h3>
            <p className="repo-box-desc">{repo.description}</p>
            <div className="repo-box-foot">
              <span>{repo.language}</span>
              <span style={{ color: repo.accent }}>Open Page →</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
