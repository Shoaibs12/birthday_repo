'use client';

import React from 'react';

export default function LightboxModal({ isOpen, src, caption, subtext, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="lightbox-modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-content-box" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close-btn" type="button" onClick={onClose}>
          ×
        </button>
        <div className="lightbox-img-wrap">
          <img src={src} alt={caption || 'Memory Detail'} />
        </div>
        {caption && (
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 600, color: 'var(--text-plum)', textAlign: 'center', marginTop: '10px' }}>
            {caption}
          </div>
        )}
        {subtext && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '2px' }}>
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
}
