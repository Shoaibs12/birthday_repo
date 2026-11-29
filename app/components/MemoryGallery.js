'use client';

import React from 'react';

const mainPolaroids = [
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.28 PM (2).jpeg',
    caption: 'Our Favourite Photo',
    subtext: '1985 couple photo'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.43 PM (1).jpeg',
    caption: 'A Happy Day',
    subtext: 'Black-and-white, cheek kiss'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 2.55.35 PM (2).jpeg',
    caption: 'Our Little World',
    subtext: 'Mirror selfie'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.23 PM.jpeg',
    caption: 'A Tiny Adventure',
    subtext: "Zoya asleep on Sahil's shoulder"
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 2.55.34 PM.jpeg',
    caption: 'My Favourite Smile',
    subtext: 'Zoya in light blue floral saree'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.42 PM.jpeg',
    caption: 'More Moments to Come',
    subtext: 'Bike ride & ring on shoulder'
  }
];

const moreMomentsReel = [
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 2.55.34 PM (1).jpeg',
    caption: 'Graceful Elegance'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.42 PM (1).jpeg',
    caption: 'Radiant Smile'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 2.55.35 PM (3).jpeg',
    caption: 'Pure Sunshine'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 2.55.35 PM.jpeg',
    caption: 'Cherished Gaze'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.28 PM.jpeg',
    caption: 'Side by Side'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.42 PM (4).jpeg',
    caption: 'Queen of My Heart'
  },
  {
    src: '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.43 PM.jpeg',
    caption: 'My One and Only'
  }
];

export default function MemoryGallery({ onNext, openLightbox }) {
  return (
    <div className="screen-container">
      <div className="chapter-narration">
        Chapter 3 — Our Cherished Moments
      </div>

      <h2 className="screen-title">Our Memory Gallery</h2>
      <p className="screen-subtitle">Tap any Polaroid or moment to enlarge full screen.</p>

      {/* 6 Core Polaroids */}
      <div className="gallery-grid">
        {mainPolaroids.map((item, idx) => (
          <div
            key={idx}
            className="polaroid-card"
            onClick={() => openLightbox && openLightbox(item.src, item.caption, item.subtext)}
          >
            <div className="polaroid-img-wrap">
              <img
                src={item.src}
                alt={item.caption}
                className={`polaroid-img ${item.caption === 'More Moments to Come' ? 'polaroid-contain' : ''}`}
                style={item.caption === 'More Moments to Come' ? { objectFit: 'contain', background: '#F6F0FF' } : { objectPosition: 'center 30%' }}
              />
            </div>
            <div className="polaroid-caption">{item.caption}</div>
            <div className="polaroid-subtext">{item.subtext}</div>
          </div>
        ))}
      </div>

      {/* More Moments Story Reel */}
      <div className="story-reel-section">
        <h3 className="story-reel-title">
          <span>✨</span> More Moments Reel
        </h3>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Swipe horizontally to explore more snapshots of our story:
        </p>
        <div className="story-reel">
          {moreMomentsReel.map((item, idx) => (
            <div
              key={idx}
              className="story-reel-item"
              onClick={() => openLightbox && openLightbox(item.src, item.caption, 'More Moments Reel')}
            >
              <div className="story-reel-thumb">
                <img src={item.src} alt={item.caption} />
              </div>
              <div className="story-reel-caption">{item.caption}</div>
            </div>
          ))}
        </div>
      </div>

      <button className="btn-primary" type="button" onClick={onNext}>
        <span>Our Video Calls</span>
        <span>→</span>
      </button>
    </div>
  );
}
