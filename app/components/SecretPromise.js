'use client';

import React from 'react';

export default function SecretPromise({ onNext }) {
  return (
    <div className="screen-container">
      <div className="chapter-narration">
        Chapter 6 — A Forever Vow
      </div>

      <h2 className="screen-title">My Secret Promise</h2>
      <p className="screen-subtitle">Carved across the stars and held in my heart.</p>

      {/* Glowing light portal in light lavender */}
      <div className="promise-portal-aura">
        <div style={{ fontSize: '26px', color: 'var(--romantic-pink)', marginBottom: '14px' }}>
          ✦ ⋆ ✧
        </div>

        <p className="promise-quote-text">
          &ldquo;I can&apos;t promise that every day will be perfect. But I can promise to keep choosing you — in the easy moments, in the difficult ones, and in all the ordinary days in between.&rdquo;
        </p>

        <p className="promise-future-text">
          &ldquo;My favourite future is the one that has you in it.&rdquo;
        </p>

        <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '16px' }}>
          Forever Yours, Sahil
        </div>
      </div>

      <button className="btn-primary" type="button" onClick={onNext} style={{ marginTop: '10px' }}>
        <span>Final Celebration 🎂</span>
        <span>→</span>
      </button>
    </div>
  );
}
