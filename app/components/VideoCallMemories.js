'use client';

import React, { useState, useRef, useEffect } from 'react';

const coreScreenshots = [
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.09 PM.jpeg',
    label: '"Zoya is muted."'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.17 PM (1).jpeg',
    label: '"Zoya Boss is muted." 😊'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.18 PM (1).jpeg',
    label: 'Mid-laugh smiles'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.19 PM (2).jpeg',
    label: 'Just 5 more mins...'
  }
];

const callReelScreenshots = [
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.09 PM (1).jpeg', label: 'Late Night Giggles' },
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.13 PM.jpeg', label: 'Never Hanging Up' },
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.16 PM.jpeg', label: 'Screen Smiles' },
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.17 PM.jpeg', label: 'Happy Eyes' },
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.17 PM (2).jpeg', label: 'Favourite Face' },
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.18 PM.jpeg', label: 'Heart Close' },
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.19 PM.jpeg', label: 'Midnight Call' },
  { src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.16.19 PM (1).jpeg', label: 'Sleepy Moments' }
];

const moreCoupleClips = [
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.24 PM.mp4', title: 'Laughing Together' },
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.27 PM.mp4', title: 'Adventures' },
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.28 PM.mp4', title: 'Pure Joy' },
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.41 PM (1).mp4', title: 'Special Days' },
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.43 PM.mp4', title: 'Cheeky Moments' },
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.44 PM.mp4', title: 'Our World' },
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.44 PM (1).mp4', title: 'Cherished Memories' },
  { src: '/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.45 PM (2).mp4', title: 'Always Us' }
];

export default function VideoCallMemories({ onNext, openLightbox }) {
  const laptopVideoRef = useRef(null);
  const phoneVideoRef = useRef(null);
  const [isLaptopMuted, setIsLaptopMuted] = useState(true);
  const [isPhoneMuted, setIsPhoneMuted] = useState(true);

  useEffect(() => {
    // Autoplay both videos muted as requested
    if (laptopVideoRef.current) {
      laptopVideoRef.current.play().catch((e) => console.log('Autoplay muted caught:', e));
    }
    if (phoneVideoRef.current) {
      phoneVideoRef.current.play().catch((e) => console.log('Autoplay muted caught:', e));
    }
  }, []);

  const toggleLaptopMute = () => {
    if (laptopVideoRef.current) {
      const nextMuted = !laptopVideoRef.current.muted;
      laptopVideoRef.current.muted = nextMuted;
      setIsLaptopMuted(nextMuted);
    }
  };

  const togglePhoneMute = () => {
    if (phoneVideoRef.current) {
      const nextMuted = !phoneVideoRef.current.muted;
      phoneVideoRef.current.muted = nextMuted;
      setIsPhoneMuted(nextMuted);
    }
  };

  return (
    <div className="screen-container">
      <div className="chapter-narration">
        Chapter 4 — Video Call Memories
      </div>

      <h2 className="screen-title">Our Video Calls</h2>
      <p className="screen-subtitle">Miles apart, but always on the same call.</p>

      {/* Main Video: Laptop Call (11.2s) with Autoplay & Unmute */}
      <div className="video-player-card">
        <div className="video-header-badge">
          <span className="video-tag">Laptop Screen Recording</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>11.2s</span>
        </div>
        <div className="video-element-wrap">
          <video
            ref={laptopVideoRef}
            className="video-element"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls
            src="/assets/sahil/WhatsApp Video 2026-11-29 at 3.16.16 PM.mp4"
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
          <p className="video-caption-text" style={{ margin: 0, textAlign: 'left' }}>
            Late night giggles & sharing every little detail
          </p>
          <button
            type="button"
            className="video-mute-toggle-btn"
            onClick={toggleLaptopMute}
            style={{ flexShrink: 0 }}
          >
            {isLaptopMuted ? '🔊 Unmute' : '🔇 Mute'}
          </button>
        </div>
      </div>

      {/* Second Video: Phone Call (8.5s) with Autoplay & Unmute */}
      <div className="video-player-card">
        <div className="video-header-badge">
          <span className="video-tag">Phone Screen Recording</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>8.5s</span>
        </div>
        <div className="video-element-wrap">
          <video
            ref={phoneVideoRef}
            className="video-element"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls
            src="/assets/sahil/WhatsApp Video 2026-11-29 at 3.16.13 PM.mp4"
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
          <p className="video-caption-text" style={{ margin: 0, textAlign: 'left' }}>
            &quot;Weak Wi-Fi. Switching to cellular&quot; — nothing stops us
          </p>
          <button
            type="button"
            className="video-mute-toggle-btn"
            onClick={togglePhoneMute}
            style={{ flexShrink: 0 }}
          >
            {isPhoneMuted ? '🔊 Unmute' : '🔇 Mute'}
          </button>
        </div>
      </div>

      {/* 4 Core Screenshots Grid: Tall portrait 9:16 contain frames showing full face, header, and buttons */}
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 600, color: 'var(--text-plum)', margin: '18px 0 10px', textAlign: 'center' }}>
        Video Call Snapshots
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '20px' }}>
        {coreScreenshots.map((item, idx) => (
          <div
            key={idx}
            style={{
              background: '#FFFFFF',
              borderRadius: '14px',
              padding: '8px',
              border: '1px solid rgba(201, 186, 247, 0.4)',
              boxShadow: '0 4px 14px rgba(180, 160, 220, 0.14)',
              cursor: 'pointer'
            }}
            onClick={() => openLightbox && openLightbox(item.src, item.label, 'Video Call Snapshot')}
          >
            <div style={{
              width: '100%',
              aspectRatio: '9 / 16',
              borderRadius: '10px',
              overflow: 'hidden',
              background: '#F6F0FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img
                src={item.src}
                alt={item.label}
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              />
            </div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-plum)', textAlign: 'center', marginTop: '6px' }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* Reel of Best 8 Screenshots: All upright with Contain */}
      <div className="story-reel-section">
        <h3 className="story-reel-title">
          <span>📱</span> More Video Call Screenshots
        </h3>
        <div className="story-reel">
          {callReelScreenshots.map((item, idx) => (
            <div
              key={idx}
              className="story-reel-item"
              onClick={() => openLightbox && openLightbox(item.src, item.label, 'Late Night Call Snapshot')}
            >
              <div className="story-reel-thumb">
                <img src={item.src} alt={item.label} />
              </div>
              <div className="story-reel-caption">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reel of More Couple Videos: Every video autoplays on loop */}
      <div className="story-reel-section">
        <h3 className="story-reel-title">
          <span>🎬</span> More Video Clips Reel
        </h3>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Autoplaying our candid moments:
        </p>
        <div className="story-reel">
          {moreCoupleClips.map((clip, idx) => (
            <div key={idx} className="video-clip-reel-item">
              <div className="video-clip-reel-thumb">
                <video
                  src={clip.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  controls
                />
              </div>
              <div className="story-reel-caption">{clip.title}</div>
            </div>
          ))}
        </div>
      </div>

      <button className="btn-primary" type="button" onClick={onNext} style={{ marginTop: '16px' }}>
        <span>Piece Together Our Memory</span>
        <span>→</span>
      </button>
    </div>
  );
}
