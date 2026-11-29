'use client';

import React from 'react';

export default function BirthdayLetter({ onNext }) {
  return (
    <div className="screen-container">
      <div className="chapter-narration">
        Chapter 1 — Words from the Heart
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
        <img
          src="/assets/cute/envelope-lavender.jpg"
          alt="Lavender Envelope"
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            objectFit: 'cover',
            border: '1px solid var(--border-lavender)',
            boxShadow: '0 4px 12px rgba(201, 186, 247, 0.25)',
          }}
        />
      </div>

      <h2 className="screen-title">A Letter Across the Stars</h2>
      <p className="screen-subtitle">Every word written with love, just for you.</p>

      {/* Letter Paper with real letter-lavender.png asset */}
      <div className="letter-paper-wrapper">
        <img
          src="/assets/cute/letter-lavender.png"
          alt="Watercolour Lavender Letter Paper"
          className="letter-paper-bg"
        />

        <div className="letter-content-overlay">
          <h3 className="letter-salutation">My Dearest Zoya,</h3>

          <p className="letter-body-p">
            I still fondly remember the day we first crossed paths in college. What began as innocent conversations in crowded hallways, shared notes before lectures, and uncontrollable laughter slowly turned into the most meaningful part of my days.
          </p>

          <p className="letter-body-p">
            Before I even realized it, my best friend had become my confidante, my biggest comfort, and the person I want beside me through every tomorrow. Loving you came as naturally as breathing, turning our sweetest friendship into a lifelong partnership.
          </p>

          <p className="letter-body-p">
            Even with distance testing us, miles never diminished what we share. Every late-night video call, every sleepy “goodnight”, and every countdown until we meet again proved that true love does not measure kilometers—it only measures heartbeats.
          </p>

          <p className="letter-body-p">
            On this 29th of November 2026, I wish you all the happiness, peace, and warmth this universe can hold. May all your dreams take flight, and may your radiant smile forever brighten my world.
          </p>

          <div className="letter-signature">
            — Sahil
            <span>Yours always and forever</span>
          </div>
        </div>
      </div>

      <button className="btn-primary" type="button" onClick={onNext} style={{ marginTop: '24px' }}>
        <span>Play Our Story</span>
        <span>💖</span>
      </button>
    </div>
  );
}
