'use client';

import React, { useState } from 'react';

const questionsData = [
  {
    chapter: "Chapter 1 • The Beginning",
    question: "Where did our beautiful story first begin?",
    mediaType: "image",
    mediaSrc: "/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.28 PM (2).jpeg", // 1985 couple photo
    options: [
      { text: "In our college classrooms & corridors", isCorrect: true },
      { text: "At a busy city café during rush hour", isCorrect: false },
      { text: "Through an online mutual group chat", isCorrect: false },
      { text: "At an inter-college sports festival", isCorrect: false }
    ],
    memory: "From shy hellos between lectures to sitting side-by-side every single day... college was where destiny quietly began our story. 🎓✨",
    memoryMedia: "/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.28 PM.jpeg"
  },
  {
    chapter: "Chapter 1 • The Beginning",
    question: "What turned our daily friendship into something magical?",
    mediaType: "video",
    mediaSrc: "/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.45 PM.mp4", // Late night calls clip
    options: [
      { text: "Late night calls and realizing we couldn't go a day without talking", isCorrect: true },
      { text: "Studying silently for final semester exams", isCorrect: false },
      { text: "Borrowing assignment notes before deadlines", isCorrect: false },
      { text: "An accidental run-in at the bus stand", isCorrect: false }
    ],
    memory: "Somewhere between late-night texts, sharing every little thought, and teasing each other endlessly, best friends became the loves of each other's lives. 🌙💫",
    memoryMedia: "/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.45 PM (1).mp4"
  },
  {
    chapter: "Chapter 2 • The Little Journeys",
    question: "Which iconic meeting point holds a special place in our Nagpur memories?",
    mediaType: "image",
    mediaSrc: "/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.42 PM.jpeg", // Bike ride ring photo
    options: [
      { text: "Rahate Metro Station Chowk", isCorrect: true },
      { text: "Sitabuldi Interchange Gate", isCorrect: false },
      { text: "Futala Lake Promenade", isCorrect: false },
      { text: "Dharampeth Coffee Junction", isCorrect: false }
    ],
    memory: "Standing at Rahate Metro Station Chowk, counting down the seconds until you arrived... that spot will forever feel like home. 🚇❤️",
    memoryMedia: "/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.43 PM (1).jpeg"
  },
  {
    chapter: "Chapter 2 • The Little Journeys",
    question: "What journey did we measure not in kilometers, but in the longing to see each other?",
    mediaType: "video",
    mediaSrc: "/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.41 PM.mp4", // Journey clip (rotated 90 upright)
    options: [
      { text: "Chandrapur to Nagpur", isCorrect: true },
      { text: "Nagpur to Pune", isCorrect: false },
      { text: "Wardha to Nagpur", isCorrect: false },
      { text: "Chandrapur to Hyderabad", isCorrect: false }
    ],
    memory: "Every single trip from Chandrapur to Nagpur was worth every kilometer, just to see your radiant smile waiting at the end. 🛣️🤍",
    memoryMedia: "/assets/sahil/WhatsApp Video 2026-11-29 at 3.06.26 PM.mp4"
  },
  {
    chapter: "Chapter 3 • The Sweetest Surprise",
    question: "On Sahil's birthday, which playful surprise made his inner child jump with pure joy?",
    mediaType: "image",
    mediaSrc: "/assets/sahil/WhatsApp Image 2026-11-29 at 3.06.23 PM.jpeg", // Couple resting heads together, full portrait
    options: [
      { text: "A remote-control car", isCorrect: true },
      { text: "A high-speed flying drone", isCorrect: false },
      { text: "A wireless gaming controller", isCorrect: false },
      { text: "A miniature vintage sports car", isCorrect: false }
    ],
    memory: "You remembered the kid inside me! Unwrapping that remote-control car is one of my all-time happiest birthday memories. 🏎️🎁",
    memoryMedia: "/assets/sahil/WhatsApp Image 2026-11-29 at 2.55.35 PM.jpeg"
  }
];

export default function LoveStoryGame({ onNext, triggerConfetti }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState({ text: '', isHint: false });
  const [showMemory, setShowMemory] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const q = questionsData[currentIdx];

  const handleSelectOption = (opt, index) => {
    if (showMemory || isCompleted) return;

    if (opt.isCorrect) {
      setSelectedOption(index);
      setFeedback({ text: '✨ That is right, my love!', isHint: false });
      if (triggerConfetti) triggerConfetti(60);

      setTimeout(() => {
        setShowMemory(true);
      }, 400);
    } else {
      setSelectedOption(index);
      setFeedback({ text: 'Close, my sweetheart! Give it another try 💕', isHint: true });
      setTimeout(() => {
        setSelectedOption(null);
      }, 650);
    }
  };

  const handleContinue = () => {
    setShowMemory(false);
    setSelectedOption(null);
    setFeedback({ text: '', isHint: false });

    if (currentIdx + 1 < questionsData.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsCompleted(true);
      if (triggerConfetti) triggerConfetti(80);
    }
  };

  return (
    <div className="screen-container">
      <div className="chapter-narration">
        Chapter 2 — Our Love Story Game
      </div>

      <h2 className="screen-title">Our Love Story Game</h2>
      <p className="screen-subtitle">Test how well you remember the little moments of us.</p>

      {/* Progress Dots matching exact 5 questions */}
      <div className="game-progress-pills">
        {questionsData.map((_, i) => (
          <div
            key={i}
            className={`game-dot ${i === currentIdx ? 'active' : ''} ${i < currentIdx || isCompleted ? 'done' : ''}`}
          />
        ))}
      </div>

      {!isCompleted ? (
        <div className="game-question-card">
          {/* Real Photo or Video Clip above each question */}
          <div className="game-media-header">
            {q.mediaType === 'image' ? (
              <img src={q.mediaSrc} alt="Question Visual" />
            ) : (
              <video src={q.mediaSrc} autoPlay loop muted playsInline preload="auto" />
            )}
          </div>

          <div style={{ textAlign: 'center', marginBottom: '8px' }}>
            <span style={{
              fontSize: '11px',
              fontWeight: '700',
              textTransform: 'uppercase',
              color: 'var(--lavender-deep)',
              background: 'var(--lavender-soft)',
              padding: '3px 10px',
              borderRadius: '9999px'
            }}>
              {q.chapter}
            </span>
          </div>

          <h3 className="game-question-text">{q.question}</h3>

          <div className="game-options-list">
            {q.options.map((opt, oIdx) => {
              const letters = ['A', 'B', 'C', 'D'];
              const isSelected = selectedOption === oIdx;
              const isWrong = isSelected && !opt.isCorrect;
              const isCorrect = isSelected && opt.isCorrect;

              return (
                <button
                  key={oIdx}
                  type="button"
                  className={`game-option-btn ${isWrong ? 'wrong-gentle' : ''} ${isCorrect ? 'correct-highlight' : ''}`}
                  onClick={() => handleSelectOption(opt, oIdx)}
                >
                  <span className="game-option-letter">{letters[oIdx]}</span>
                  <span>{opt.text}</span>
                </button>
              );
            })}
          </div>

          {feedback.text && (
            <div className={`game-feedback-msg ${feedback.isHint ? 'hint' : ''}`}>
              {feedback.text}
            </div>
          )}

          {/* Memory Unlock Card with Real Photo / Clip */}
          {showMemory && (
            <div className="memory-unlock-modal">
              <div className="memory-unlock-title">Memory Unlocked ✨</div>
              <div className="memory-unlock-media">
                {q.memoryMedia.endsWith('.mp4') ? (
                  <video src={q.memoryMedia} autoPlay loop muted playsInline preload="auto" />
                ) : (
                  <img src={q.memoryMedia} alt="Memory Visual" />
                )}
              </div>
              <p className="memory-unlock-text">{q.memory}</p>
              <button className="btn-secondary" type="button" onClick={handleContinue}>
                <span>Continue</span>
                <span>→</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="game-completed-card">
          <div style={{ fontSize: '38px', marginBottom: '10px' }}>🎉</div>
          <h3 className="screen-title" style={{ fontSize: '22px' }}>Our Story Unlocked!</h3>
          <p className="screen-subtitle" style={{ marginBottom: '18px' }}>
            You remembered every single chapter of our journey by heart.
          </p>
          <button className="btn-primary" type="button" onClick={onNext}>
            <span>See Our Memories</span>
            <span>→</span>
          </button>
        </div>
      )}
    </div>
  );
}
