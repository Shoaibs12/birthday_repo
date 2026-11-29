'use client';

import React from 'react';

export default function HeaderNav({
  step,
  totalSteps = 8,
  onPrev,
  isPlayingMusic,
  toggleMusic,
  stepMeta = {}
}) {
  const currentMeta = stepMeta[step] || { title: `Chapter ${step} of ${totalSteps}`, subtitle: 'Lavender Haze' };
  const percentage = (step / totalSteps) * 100;

  return (
    <>
      <header className="top-nav">
        <div className="nav-left">
          {step > 1 ? (
            <button
              className="nav-btn"
              type="button"
              onClick={onPrev}
              aria-label="Previous Chapter"
              title="Previous Chapter"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          ) : (
            <div style={{ width: '38px', height: '38px' }} />
          )}
        </div>

        <div className="nav-center">
          <span className="nav-screen-indicator">{currentMeta.title}</span>
          <span className="nav-subtitle">{currentMeta.subtitle}</span>
        </div>

        <div className="nav-right">
          <button
            type="button"
            className={`music-toggle-btn ${isPlayingMusic ? 'playing' : 'paused'}`}
            onClick={toggleMusic}
            title={isPlayingMusic ? 'Pause Music' : 'Play Music'}
          >
            <div className="music-wave">
              <span />
              <span />
              <span />
            </div>
            <span>{isPlayingMusic ? 'Song' : 'Muted'}</span>
          </button>
        </div>
      </header>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </>
  );
}
