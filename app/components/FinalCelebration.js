'use client';

import React, { useState } from 'react';

export default function FinalCelebration({ onReplay, triggerConfetti }) {
  const [wished, setWished] = useState(false);

  const handleMakeWish = () => {
    setWished(true);
    if (triggerConfetti) {
      triggerConfetti(90);
      setTimeout(() => triggerConfetti(60), 500);
      setTimeout(() => triggerConfetti(40), 1100);
    }
  };

  return (
    <div className="screen-container" style={{ textAlign: 'center', alignItems: 'center' }}>
      <div className="chapter-narration">
        Chapter 7 — The Grand Celebration
      </div>

      {/* Balloons decoration with real cute assets */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '8px' }}>
        <img
          src="/assets/cute/balloons-hearts.jpg"
          alt="Balloons Decor"
          style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFF', boxShadow: '0 4px 14px rgba(242, 184, 213, 0.35)' }}
        />
        <div className="romantic-pill-tag" style={{ margin: 0 }}>
          <span>🎉</span> Happy Birthday Zoya!
        </div>
        <img
          src="/assets/cute/balloons-hearts.jpg"
          alt="Balloons Decor"
          style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFF', boxShadow: '0 4px 14px rgba(242, 184, 213, 0.35)' }}
        />
      </div>

      <h2 className="screen-title">Make a Birthday Wish, Zoya 🎂</h2>
      <p className="screen-subtitle">Close your eyes, make your wish, and tap below.</p>

      {/* Real Lavender Birthday Cake Image: assets/cute/cake-lavender.jpg */}
      <div className={`cake-hero-wrap ${wished ? 'wished' : ''}`}>
        <img
          src="/assets/cute/cake-lavender.jpg"
          alt="Lavender Birthday Cake with Lit Candles"
          className="cake-hero-img"
        />
        <div className="cake-glow-overlay" />
      </div>

      {!wished ? (
        <button className="btn-primary" type="button" onClick={handleMakeWish}>
          <span>Make a Wish</span>
          <span>🕯️✨</span>
        </button>
      ) : (
        <div className="wish-revealed-card">
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>💖 🎂 ✨</div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: 700, color: 'var(--text-plum)', marginBottom: '10px' }}>
            Happy Birthday, My Beloved Zoya!
          </h3>
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', lineHeight: 1.6, color: '#2F2144', marginBottom: '16px' }}>
            From our hesitant hellos in college to every dream we are building today, you are the greatest blessing of my life. May every candle you blow out return to you as endless joy, peace, and love.
          </p>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 700, color: 'var(--lavender-deep)' }}>
            With all my love, always and forever,<br />
            — Sahil
          </div>

          <button
            className="btn-primary"
            type="button"
            onClick={onReplay}
            style={{
              marginTop: '22px',
              background: 'linear-gradient(135deg, #EDE6FF 0%, #FDE8F1 100%)',
              color: 'var(--text-plum)'
            }}
          >
            <span>Replay From Beginning 💌</span>
          </button>
        </div>
      )}
    </div>
  );
}
