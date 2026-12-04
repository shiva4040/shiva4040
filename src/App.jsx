import React, { useState } from 'react';
import { PlasmaCanvas3D } from './components/PlasmaCanvas3D';
import { WinterSnowOverlay } from './components/WinterSnowOverlay';
import { ContributionCity3D } from './components/ContributionCity3D';
import { SlidesPage } from './components/SlidesPage';
import { ReposPage } from './components/ReposPage';
import { PROFILE_DATA } from './data/profileData';
import './styles/plasma-fusion.css';

/**
 * Multi-page 3D Fluid Plasma Fusion Portfolio & GitHub Hub for @shiva4040.
 */
export function App() {
  const [page, setPage] = useState('overview');
  const [selectedRepo, setSelectedRepo] = useState(null);
  const { user, repos } = PROFILE_DATA;

  const openRepoPage = (repoName) => {
    setSelectedRepo(repoName);
    setPage('repos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (nextPage) => {
    setPage(nextPage);
    if (nextPage !== 'repos') setSelectedRepo(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <PlasmaCanvas3D />
      <WinterSnowOverlay />
      <div className="fusion-shell">
        <header className="fusion-topbar">
          <button type="button" className="fusion-brand" onClick={() => navigate('overview')}>
            <span className="brand-orb" />
            <span>SHIVA // PLASMA 3D</span>
          </button>

          <nav className="fusion-nav-tabs" aria-label="Multi-page navigation">
            <button
              type="button"
              className={`fusion-nav-tab ${page === 'overview' ? 'active' : ''}`}
              onClick={() => navigate('overview')}
            >
              Overview
            </button>
            <button
              type="button"
              className={`fusion-nav-tab ${page === 'skyline' ? 'active' : ''}`}
              onClick={() => navigate('skyline')}
            >
              3D Activity
            </button>
            <button
              type="button"
              className={`fusion-nav-tab ${page === 'repos' ? 'active' : ''}`}
              onClick={() => {
                setSelectedRepo(null);
                navigate('repos');
              }}
            >
              Repos ({repos.length})
            </button>
            <button
              type="button"
              className={`fusion-nav-tab ${page === 'slides' ? 'active' : ''}`}
              onClick={() => navigate('slides')}
            >
              Slides (6)
            </button>
            <a
              href="https://github.com/shiva4040"
              target="_blank"
              rel="noreferrer"
              className="fusion-nav-tab"
            >
              GitHub ↗
            </a>
          </nav>
        </header>

        <main>
          {page === 'overview' && (
            <>
              <section className="fusion-box fusion-hero-box">
                <div className="fusion-hero-grid">
                  <div>
                    <span className="fusion-tag">⚡ PLASMA FUSION // @{user.login}</span>
                    <h1 className="fusion-hero-title">{user.name.toUpperCase()}</h1>
                    <p className="fusion-sub">
                      Applied AI Researcher &amp; Creative Systems Builder. Bridging affective computing,
                      on-device ML, and heavy 3D fluid web experiences.
                    </p>
                    <div className="fusion-cta-row">
                      <button
                        type="button"
                        className="fusion-btn fusion-btn-primary"
                        onClick={() => navigate('slides')}
                      >
                        Launch 6-Slide Deck →
                      </button>
                      <button
                        type="button"
                        className="fusion-btn"
                        onClick={() => navigate('repos')}
                      >
                        Browse All Repo Pages
                      </button>
                      <a
                        href="https://www.gitskins.com/portfolio/shiva4040/build?template=ramen-shop"
                        target="_blank"
                        rel="noreferrer"
                        className="fusion-btn fusion-btn-ghost"
                      >
                        3D Ramen Shop ↗
                      </a>
                    </div>
                  </div>

                  <div className="fusion-metrics-grid">
                    <div className="metric-pod">
                      <div className="metric-pod-label">CONTRIBUTIONS</div>
                      <div className="metric-pod-val" style={{ color: '#67e8f9' }}>{user.totalContributions}</div>
                    </div>
                    <div className="metric-pod">
                      <div className="metric-pod-label">PUBLIC REPOS</div>
                      <div className="metric-pod-val" style={{ color: '#f472b6' }}>{user.publicRepos}</div>
                    </div>
                    <div className="metric-pod">
                      <div className="metric-pod-label">COMMITS</div>
                      <div className="metric-pod-val" style={{ color: '#5eead4' }}>{user.commits + user.privateContributions}</div>
                    </div>
                    <div className="metric-pod">
                      <div className="metric-pod-label">FOLLOWERS</div>
                      <div className="metric-pod-val" style={{ color: '#fde047' }}>{user.followers}</div>
                    </div>
                  </div>
                </div>
              </section>

              <ContributionCity3D />
              <ReposPage selectedRepo={null} onSelectRepo={openRepoPage} onBackToHub={() => setSelectedRepo(null)} />
              <SlidesPage onOpenRepo={openRepoPage} />
            </>
          )}

          {page === 'skyline' && <ContributionCity3D />}

          {page === 'repos' && (
            <ReposPage
              selectedRepo={selectedRepo}
              onSelectRepo={openRepoPage}
              onBackToHub={() => setSelectedRepo(null)}
            />
          )}

          {page === 'slides' && <SlidesPage onOpenRepo={openRepoPage} />}
        </main>
      </div>
    </>
  );
}

export default App;
