'use client';

import React, { useState, useEffect } from 'react';

const puzzlePhotoUrl = '/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.28 PM (1).jpeg';

export default function PhotoPuzzle({ onNext, triggerConfetti }) {
  const [tiles, setTiles] = useState([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    // Initial shuffle
    shuffleTiles();
  }, []);

  const shuffleTiles = () => {
    const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    for (let i = 0; i < 14; i++) {
      const idxA = Math.floor(Math.random() * 9);
      const idxB = Math.floor(Math.random() * 9);
      if (idxA !== idxB) {
        const temp = arr[idxA];
        arr[idxA] = arr[idxB];
        arr[idxB] = temp;
      }
    }
    setTiles(arr);
    setSelectedSlot(null);
    setMoves(0);
    setIsSolved(false);
  };

  const handleTileClick = (slotIdx) => {
    if (isSolved) return;

    if (selectedSlot === null) {
      setSelectedSlot(slotIdx);
    } else if (selectedSlot === slotIdx) {
      setSelectedSlot(null);
    } else {
      // Swap tiles
      const newTiles = [...tiles];
      const temp = newTiles[selectedSlot];
      newTiles[selectedSlot] = newTiles[slotIdx];
      newTiles[slotIdx] = temp;

      setTiles(newTiles);
      setSelectedSlot(null);
      const newMoves = moves + 1;
      setMoves(newMoves);

      // Check if solved
      const solved = newTiles.every((val, idx) => val === idx);
      if (solved) {
        setIsSolved(true);
        if (triggerConfetti) triggerConfetti(70);
      }
    }
  };

  const handleQuickSolve = () => {
    setTiles([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    setSelectedSlot(null);
    setIsSolved(true);
    if (triggerConfetti) triggerConfetti(60);
  };

  return (
    <div className="screen-container">
      <div className="chapter-narration">
        Chapter 5 — Memory Puzzle
      </div>

      <h2 className="screen-title">Piece of My Heart</h2>
      <p className="screen-subtitle">Tap two tiles to swap and reassemble our memory.</p>

      {/* Controls Bar */}
      <div className="puzzle-controls-bar">
        <span className="puzzle-move-counter">Moves: {moves}</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: '34px', padding: '4px 12px', fontSize: '12px' }}
            onClick={() => setShowPreview(!showPreview)}
          >
            {showPreview ? '🙈 Hide' : '👁️ Peek'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: '34px', padding: '4px 12px', fontSize: '12px' }}
            onClick={handleQuickSolve}
          >
            ✨ Solve
          </button>
        </div>
      </div>

      {/* Peek Preview Card */}
      {showPreview && (
        <div style={{
          background: '#FFFFFF',
          borderRadius: '16px',
          padding: '10px',
          maxWidth: '220px',
          margin: '0 auto 14px',
          boxShadow: '0 8px 24px rgba(180, 160, 220, 0.2)',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px' }}>Target Reference</p>
          <img
            src={puzzlePhotoUrl}
            alt="Reference Portrait"
            style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: '10px' }}
          />
        </div>
      )}

      {/* 3x3 Puzzle Board */}
      <div className="puzzle-board-wrap">
        <div className="puzzle-grid">
          {tiles.map((tilePieceId, slotIndex) => {
            const isSelected = selectedSlot === slotIndex;
            const srcCol = tilePieceId % 3;
            const srcRow = Math.floor(tilePieceId / 3);
            const posX = srcCol * 50;
            const posY = srcRow * 50;

            return (
              <div
                key={slotIndex}
                className={`puzzle-tile ${isSelected ? 'selected' : ''}`}
                style={{
                  backgroundImage: `url("${puzzlePhotoUrl}")`,
                  backgroundPosition: `${posX}% ${posY}%`
                }}
                onClick={() => handleTileClick(slotIndex)}
              >
                <span className="puzzle-tile-badge">{tilePieceId + 1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Solved Banner */}
      {isSolved && (
        <div style={{
          background: 'linear-gradient(135deg, #FAF4FF 0%, #FFF5FA 100%)',
          border: '2px solid var(--romantic-pink)',
          borderRadius: '20px',
          padding: '16px',
          margin: '14px 0',
          boxShadow: '0 10px 28px rgba(242, 184, 213, 0.35)',
          textAlign: 'center',
          animation: 'popIn 0.35s ease'
        }}>
          <div style={{ fontSize: '28px', marginBottom: '6px' }}>💖✨</div>
          <h3 className="screen-title" style={{ fontSize: '19px' }}>You completed our memory!</h3>
          <p className="screen-subtitle" style={{ marginBottom: '14px' }}>
            Every piece of my heart belongs with you.
          </p>
          <button className="btn-primary" type="button" onClick={onNext}>
            <span>Read My Secret Promise</span>
            <span>→</span>
          </button>
        </div>
      )}
    </div>
  );
}
