'use client';

import React, { useState, useRef } from 'react';

export default function OpeningEnvelope({ onOpen, startMusic }) {
  // Opening animation stages: 'closed' -> 'glowing' -> 'bursting' -> 'opening-flap' -> 'sliding-letter' -> 'parting-curtains' -> 'done'
  const [stage, setStage] = useState('closed');
  const openedRef = useRef(false);

  const triggerOpen = () => {
    if (!openedRef.current) {
      openedRef.current = true;
      if (onOpen) onOpen();
    }
  };

  const handleTapSeal = () => {
    if (stage !== 'closed') return;

    // Start music on first tap as strictly required
    if (startMusic) {
      startMusic();
    }

    setStage('glowing');

    // 1. Wax seal glows gold & grows larger (0 - 450ms)
    setTimeout(() => {
      setStage('bursting');
    }, 450);

    // 2. Soft golden light bursts from seal (450 - 900ms)
    setTimeout(() => {
      setStage('opening-flap');
    }, 900);

    // 3. Envelope flap opens upward 3D rotateX (900 - 1450ms)
    setTimeout(() => {
      setStage('sliding-letter');
    }, 1450);

    // 4. Letter slides up out of envelope (1450 - 2000ms)
    setTimeout(() => {
      setStage('parting-curtains');
    }, 2000);

    // 5. Two soft lavender curtains part left and right, revealing letter (2000 - 2600ms)
    setTimeout(() => {
      setStage('done');
      triggerOpen();
    }, 2600);

    // Resilient safety fallback: guarantees envelope opens even if timers get interrupted
    setTimeout(() => {
      triggerOpen();
    }, 3000);
  };

  const isGlow = stage !== 'closed';
  const isBurst = stage === 'bursting' || stage === 'opening-flap' || stage === 'sliding-letter' || stage === 'parting-curtains' || stage === 'done';
  const isFlapOpen = stage === 'opening-flap' || stage === 'sliding-letter' || stage === 'parting-curtains' || stage === 'done';
  const isLetterSlide = stage === 'sliding-letter' || stage === 'parting-curtains' || stage === 'done';
  const isCurtainsPart = stage === 'parting-curtains' || stage === 'done';

  return (
    <div className="envelope-stage">
      {/* Soft lavender parting curtains */}
      {isCurtainsPart && (
        <>
          <div className={`curtain-panel curtain-left ${isCurtainsPart ? 'part' : ''}`} />
          <div className={`curtain-panel curtain-right ${isCurtainsPart ? 'part' : ''}`} />
        </>
      )}

      {/* Balloons decoration using real asset */}
      <div className="envelope-decor-balloons">
        <img
          src="/assets/cute/balloons-hearts.jpg"
          alt="Pastel Heart Balloons"
        />
      </div>

      <div className="romantic-pill-tag">
        <span>✨</span> For My One and Only <span>✨</span>
      </div>

      <h1 className="screen-title" style={{ maxWidth: '340px' }}>
        For the girl who became my universe.
      </h1>
      <p className="screen-subtitle">Happy Birthday Zoya • 29 November 2026</p>

      {/* 3D Envelope Box */}
      <div className="envelope-3d-box" onClick={handleTapSeal}>
        {/* Base layer: envelope-petals.jpg */}
        <div className="envelope-base-card">
          <img
            src="/assets/cute/envelope-petals.jpg"
            alt="Lavender Envelope on Rose Petals"
            className="envelope-base-img"
          />
        </div>

        {/* Sliding letter preview inside */}
        <div className={`envelope-sliding-letter ${isLetterSlide ? 'slide-up' : ''}`}>
          <img
            src="/assets/cute/letter-lavender.png"
            alt="Lavender Letter Stationery"
            className="sliding-letter-preview-img"
          />
        </div>

        {/* 3D Flap layer */}
        <div className={`envelope-flap-3d ${isFlapOpen ? 'open' : ''}`} />

        {/* Wax Seal with Gold Monogram */}
        <div className={`wax-seal-button ${isGlow ? 'glow-grow' : ''}`}>
          <span className="wax-seal-monogram">Z & S</span>
        </div>

        {/* Golden Light Burst */}
        <div className={`golden-light-burst ${isBurst ? 'burst' : ''}`} />
      </div>

      <button className="btn-primary" type="button" onClick={handleTapSeal}>
        <span>Tap the seal to open 💌</span>
      </button>
    </div>
  );
}
