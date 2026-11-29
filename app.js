/* ============================================================
   LAVENDER HAZE — A Letter Across the Stars
   Interactive Controller & Game Logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // App State
  const state = {
    currentScreen: 1,
    totalScreens: 8,
    musicStarted: false,
    isPlayingMusic: false,
    
    // Game State
    currentGameQuestion: 0,
    gameAnswered: false,
    
    // Puzzle State
    puzzleTiles: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    selectedTileIndex: null,
    puzzleMoves: 0,
    puzzleSolved: false
  };

  // Screen metadata for navigation title & subtitle
  const screenMeta = {
    1: { title: "Screen 1 of 8", subtitle: "Lavender Haze" },
    2: { title: "Screen 2 of 8", subtitle: "Words from the Heart" },
    3: { title: "Screen 3 of 8", subtitle: "Love Story Game" },
    4: { title: "Screen 4 of 8", subtitle: "Our Polaroids" },
    5: { title: "Screen 5 of 8", subtitle: "Video Call Memories" },
    6: { title: "Screen 6 of 8", subtitle: "Memory Puzzle" },
    7: { title: "Screen 7 of 8", subtitle: "Secret Promise" },
    8: { title: "Screen 8 of 8", subtitle: "Happy Birthday Zoya!" }
  };

  // Love Story Questions (4 Chapters, 7 Questions)
  const gameQuestions = [
    {
      chapter: "Chapter 1 • The Beginning",
      question: "Where did our beautiful story first begin?",
      options: [
        { text: "In our college classrooms & corridors", isCorrect: true },
        { text: "At a busy city café during rush hour", isCorrect: false },
        { text: "Through an online mutual group chat", isCorrect: false },
        { text: "At an inter-college sports festival", isCorrect: false }
      ],
      memory: "From shy hellos between lectures to sitting side-by-side every single day... college was where destiny quietly began our story. 🎓✨"
    },
    {
      chapter: "Chapter 1 • The Beginning",
      question: "What turned our daily friendship into something magical?",
      options: [
        { text: "Late night calls and realizing we couldn't go a day without talking", isCorrect: true },
        { text: "Studying silently for final semester exams", isCorrect: false },
        { text: "Borrowing assignment notes before deadlines", isCorrect: false },
        { text: "An accidental run-in at the bus stand", isCorrect: false }
      ],
      memory: "Somewhere between late-night texts, sharing every little thought, and teasing each other endlessly, best friends became the loves of each other's lives. 🌙💫"
    },
    {
      chapter: "Chapter 2 • The Little Journeys",
      question: "Which iconic meeting point holds a special place in our Nagpur memories?",
      options: [
        { text: "Rahate Metro Station Chowk", isCorrect: true },
        { text: "Sitabuldi Interchange Gate", isCorrect: false },
        { text: "Futala Lake Promenade", isCorrect: false },
        { text: "Dharampeth Coffee Junction", isCorrect: false }
      ],
      memory: "Standing at Rahate Metro Station Chowk, counting down the seconds until you arrived... that spot will forever feel like home. 🚇❤️"
    },
    {
      chapter: "Chapter 2 • The Little Journeys",
      question: "What journey did we measure not in kilometers, but in the longing to see each other?",
      options: [
        { text: "Chandrapur to Nagpur", isCorrect: true },
        { text: "Nagpur to Pune", isCorrect: false },
        { text: "Wardha to Nagpur", isCorrect: false },
        { text: "Chandrapur to Hyderabad", isCorrect: false }
      ],
      memory: "Every single trip from Chandrapur to Nagpur was worth every kilometer, just to see your radiant smile waiting at the end. 🛣️🤍"
    },
    {
      chapter: "Chapter 3 • The Sweetest Surprise",
      question: "On Sahil's birthday, which playful surprise made his inner child jump with pure joy?",
      options: [
        { text: "A remote-control car", isCorrect: true },
        { text: "A high-speed flying drone", isCorrect: false },
        { text: "A wireless gaming controller", isCorrect: false },
        { text: "A miniature vintage sports car", isCorrect: false }
      ],
      memory: "You remembered the kid inside me! Unwrapping that remote-control car is one of my all-time happiest birthday memories. 🏎️🎁"
    },
    {
      chapter: "Chapter 3 • The Sweetest Surprise",
      question: "What heartfelt keepsakes accompanied the midnight cake and gifts on that day?",
      options: [
        { text: "Couple-photo mug, midnight cake & handwritten letters", isCorrect: true },
        { text: "A silver engraved bracelet & watch", isCorrect: false },
        { text: "A wooden framed photo collage", isCorrect: false },
        { text: "A customized leather wallet & pen", isCorrect: false }
      ],
      memory: "Sipping coffee from our couple mug, blowing out midnight candles, and reading your handwritten words... I treasure every single letter you wrote. ☕💌"
    },
    {
      chapter: "Chapter 4 • The Little Things",
      question: "What comfort food & dessert combo always hits the sweet spot for our cravings?",
      options: [
        { text: "Raja More noodles & Frulato's Choco Lava Bomb", isCorrect: true },
        { text: "Spicy street momos & Belgian waffle", isCorrect: false },
        { text: "Schezwan fried noodles & sizzling brownie", isCorrect: false },
        { text: "Butter chicken with naan & rabdi kulfi", isCorrect: false }
      ],
      memory: "Slurping hot Raja More noodles followed by the heavenly molten chocolate of Frulato's Choco Lava Bomb... our ultimate happiness! 🍜🍫"
    }
  ];

  // DOM Elements
  const bgMusic = document.getElementById('bg-music');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicText = document.getElementById('music-text');
  const prevScreenBtn = document.getElementById('prev-screen-btn');
  const navIndicator = document.getElementById('nav-indicator');
  const navSubtitle = document.getElementById('nav-subtitle');
  const progressFill = document.getElementById('progress-fill');
  const screens = document.querySelectorAll('.screen');

  // Lightbox DOM
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxSub = document.getElementById('lightbox-sub');
  const lightboxClose = document.getElementById('lightbox-close');

  // ==========================================
  // NAVIGATION CONTROLLER
  // ==========================================
  function goToScreen(screenNumber) {
    if (screenNumber < 1 || screenNumber > state.totalScreens) return;
    
    state.currentScreen = screenNumber;

    // Update screen display
    screens.forEach(s => {
      s.classList.remove('active');
    });

    const targetScreen = document.getElementById(`screen-${screenNumber}`);
    if (targetScreen) {
      targetScreen.classList.add('active');
    }

    // Update navigation elements
    if (navIndicator && screenMeta[screenNumber]) {
      navIndicator.textContent = screenMeta[screenNumber].title;
    }
    if (navSubtitle && screenMeta[screenNumber]) {
      navSubtitle.textContent = screenMeta[screenNumber].subtitle;
    }

    // Update progress fill
    if (progressFill) {
      const percentage = (screenNumber / state.totalScreens) * 100;
      progressFill.style.width = `${percentage}%`;
    }

    // Toggle Back button
    if (prevScreenBtn) {
      if (screenNumber > 1 && screenNumber <= state.totalScreens) {
        prevScreenBtn.classList.remove('hidden');
      } else {
        prevScreenBtn.classList.add('hidden');
      }
    }

    // Scroll mobile shell smoothly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Handle screen-specific initializations
    if (screenNumber === 3) {
      loadGameQuestion(state.currentGameQuestion);
    } else if (screenNumber === 6) {
      initPuzzle();
    }
  }

  // Back Button Click
  if (prevScreenBtn) {
    prevScreenBtn.addEventListener('click', () => {
      if (state.currentScreen > 1) {
        goToScreen(state.currentScreen - 1);
      }
    });
  }

  // ==========================================
  // AUDIO CONTROLLER (Real song, loops, no synth)
  // ==========================================
  function startMusic() {
    if (!state.musicStarted) {
      state.musicStarted = true;
      bgMusic.volume = 0.75;
      bgMusic.play().then(() => {
        state.isPlayingMusic = true;
        updateMusicUI(true);
      }).catch(err => {
        console.warn("Audio autoplay blocked, will resume on interaction:", err);
      });
    }
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        state.isPlayingMusic = true;
        updateMusicUI(true);
      }).catch(err => console.error(err));
    } else {
      bgMusic.pause();
      state.isPlayingMusic = false;
      updateMusicUI(false);
    }
  }

  function updateMusicUI(isPlaying) {
    if (!musicToggleBtn) return;
    if (isPlaying) {
      musicToggleBtn.classList.remove('paused');
      musicToggleBtn.classList.add('playing');
      if (musicText) musicText.textContent = "Playing";
    } else {
      musicToggleBtn.classList.remove('playing');
      musicToggleBtn.classList.add('paused');
      if (musicText) musicText.textContent = "Paused";
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  // ==========================================
  // SCREEN 1: OPENING INTERACTIONS
  // ==========================================
  const envelopeCard = document.getElementById('opening-envelope-card');
  const openLetterBtn = document.getElementById('open-letter-btn');

  function handleOpenLetter() {
    startMusic();
    if (envelopeCard) {
      envelopeCard.style.transform = 'scale(0.95)';
      setTimeout(() => {
        goToScreen(2);
      }, 250);
    } else {
      goToScreen(2);
    }
  }

  if (envelopeCard) envelopeCard.addEventListener('click', handleOpenLetter);
  if (openLetterBtn) openLetterBtn.addEventListener('click', handleOpenLetter);

  // ==========================================
  // SCREEN 2: LETTER INTERACTIONS
  // ==========================================
  const playStoryBtn = document.getElementById('play-story-btn');
  if (playStoryBtn) {
    playStoryBtn.addEventListener('click', () => {
      goToScreen(3);
    });
  }

  // ==========================================
  // SCREEN 3: LOVE STORY GAME LOGIC
  // ==========================================
  const gameChapterTag = document.getElementById('game-chapter-tag');
  const gameQuestionText = document.getElementById('game-question-text');
  const gameOptionsList = document.getElementById('game-options-list');
  const gameFeedbackMsg = document.getElementById('game-feedback-msg');
  const memoryUnlockModal = document.getElementById('memory-unlock-modal');
  const memoryUnlockText = document.getElementById('memory-unlock-text');
  const memoryUnlockBtn = document.getElementById('memory-unlock-btn');
  const gameCompletedCard = document.getElementById('game-completed-card');
  const gameQuestionBox = document.getElementById('game-question-box');
  const gameToGalleryBtn = document.getElementById('game-to-gallery-btn');
  const gameProgressPills = document.getElementById('game-progress-pills');

  function renderGamePills(currentIdx) {
    if (!gameProgressPills) return;
    gameProgressPills.innerHTML = '';
    for (let i = 0; i < gameQuestions.length; i++) {
      const dot = document.createElement('div');
      dot.className = 'game-dot';
      if (i === currentIdx) dot.classList.add('active');
      else if (i < currentIdx) dot.classList.add('done');
      gameProgressPills.appendChild(dot);
    }
  }

  function loadGameQuestion(idx) {
    state.currentGameQuestion = idx;
    state.gameAnswered = false;
    renderGamePills(idx);

    if (memoryUnlockModal) memoryUnlockModal.classList.remove('show');
    if (gameFeedbackMsg) {
      gameFeedbackMsg.textContent = '';
      gameFeedbackMsg.className = 'game-feedback-msg';
    }

    const q = gameQuestions[idx];
    if (gameChapterTag) gameChapterTag.textContent = q.chapter;
    if (gameQuestionText) gameQuestionText.textContent = q.question;

    if (gameOptionsList) {
      gameOptionsList.innerHTML = '';
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((opt, oIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'game-option-btn';
        btn.innerHTML = `
          <span class="game-option-letter">${letters[oIdx]}</span>
          <span class="game-option-label">${opt.text}</span>
        `;
        btn.addEventListener('click', () => handleGameAnswer(btn, opt, q));
        gameOptionsList.appendChild(btn);
      });
    }
  }

  function handleGameAnswer(buttonElement, optionData, questionData) {
    if (state.gameAnswered) return;

    if (optionData.isCorrect) {
      state.gameAnswered = true;
      buttonElement.classList.add('correct-highlight');
      if (gameFeedbackMsg) {
        gameFeedbackMsg.textContent = '✨ That is right, my love!';
        gameFeedbackMsg.className = 'game-feedback-msg';
      }

      // Fire celebratory confetti!
      triggerConfetti();

      // Show Memory Unlock Card
      setTimeout(() => {
        if (memoryUnlockModal && memoryUnlockText) {
          memoryUnlockText.textContent = questionData.memory;
          memoryUnlockModal.classList.add('show');
          memoryUnlockModal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 400);

    } else {
      // Gentle Try Again - No harsh red!
      buttonElement.classList.add('wrong-gentle');
      if (gameFeedbackMsg) {
        gameFeedbackMsg.textContent = 'Close, my sweetheart! Give it another try 💕';
        gameFeedbackMsg.className = 'game-feedback-msg hint';
      }
      setTimeout(() => {
        buttonElement.classList.remove('wrong-gentle');
      }, 600);
    }
  }

  if (memoryUnlockBtn) {
    memoryUnlockBtn.addEventListener('click', () => {
      const nextIdx = state.currentGameQuestion + 1;
      if (nextIdx < gameQuestions.length) {
        loadGameQuestion(nextIdx);
      } else {
        // All 7 questions complete!
        if (gameQuestionBox) gameQuestionBox.style.display = 'none';
        if (memoryUnlockModal) memoryUnlockModal.classList.remove('show');
        if (gameCompletedCard) gameCompletedCard.classList.add('show');
        triggerConfetti(60);
      }
    });
  }

  if (gameToGalleryBtn) {
    gameToGalleryBtn.addEventListener('click', () => {
      goToScreen(4);
    });
  }

  // ==========================================
  // SCREEN 4: GALLERY INTERACTIONS
  // ==========================================
  const galleryToVideosBtn = document.getElementById('gallery-to-videos-btn');
  if (galleryToVideosBtn) {
    galleryToVideosBtn.addEventListener('click', () => {
      goToScreen(5);
    });
  }

  // Polaroid Tap to Lightbox
  const polaroids = document.querySelectorAll('.polaroid-card');
  polaroids.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.polaroid-img');
      const caption = card.querySelector('.polaroid-caption');
      const sub = card.querySelector('.polaroid-subtext');
      if (img) {
        openLightbox(img.src, caption ? caption.textContent : '', sub ? sub.textContent : '');
      }
    });
  });

  // ==========================================
  // SCREEN 5: VIDEO CALLS & SCREENSHOTS
  // ==========================================
  const videosToPuzzleBtn = document.getElementById('videos-to-puzzle-btn');
  if (videosToPuzzleBtn) {
    videosToPuzzleBtn.addEventListener('click', () => {
      goToScreen(6);
    });
  }

  // Video call screenshots tap to enlarge
  const screenshotItems = document.querySelectorAll('.screenshot-item');
  screenshotItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.screenshot-thumb');
      const label = item.querySelector('.screenshot-label');
      if (img) {
        openLightbox(img.src, label ? label.textContent : 'Video Call Memory', "Late night video calls with Sahil & Zoya");
      }
    });
  });

  // Lightbox helper
  function openLightbox(src, captionText, subText) {
    if (lightboxImg) lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = captionText;
    if (lightboxSub) lightboxSub.textContent = subText || '';
    if (lightboxModal) {
      lightboxModal.classList.add('show');
    }
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('show');
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // ==========================================
  // SCREEN 6: PHOTO PUZZLE (3x3 Swap Grid)
  // Photo: sahil/WhatsApp Image 2026-11-29 at 3.06.28 PM (1).jpeg
  // ==========================================
  const puzzleGrid = document.getElementById('puzzle-grid');
  const puzzleMoveCounter = document.getElementById('puzzle-move-counter');
  const puzzlePreviewBtn = document.getElementById('puzzle-preview-btn');
  const puzzlePreviewCard = document.getElementById('puzzle-preview-card');
  const puzzleSolveBtn = document.getElementById('puzzle-solve-btn');
  const puzzleSuccessBanner = document.getElementById('puzzle-success-banner');
  const puzzleToPromiseBtn = document.getElementById('puzzle-to-promise-btn');

  const puzzlePhotoUrl = 'assets/sahil/WhatsApp Image 2026-11-29 at 3.06.28 PM (1).jpeg';

  function initPuzzle() {
    state.puzzleMoves = 0;
    state.selectedTileIndex = null;
    state.puzzleSolved = false;
    updatePuzzleMoveUI();
    if (puzzleSuccessBanner) puzzleSuccessBanner.classList.remove('show');
    if (puzzleToPromiseBtn) puzzleToPromiseBtn.style.display = 'none';

    // Shuffle tiles using random pair swaps
    state.puzzleTiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    for (let i = 0; i < 12; i++) {
      const idxA = Math.floor(Math.random() * 9);
      const idxB = Math.floor(Math.random() * 9);
      if (idxA !== idxB) {
        const temp = state.puzzleTiles[idxA];
        state.puzzleTiles[idxA] = state.puzzleTiles[idxB];
        state.puzzleTiles[idxB] = temp;
      }
    }

    renderPuzzleGrid();
  }

  function renderPuzzleGrid() {
    if (!puzzleGrid) return;
    puzzleGrid.innerHTML = '';

    state.puzzleTiles.forEach((tilePieceId, slotIndex) => {
      const tile = document.createElement('div');
      tile.className = 'puzzle-tile';
      if (state.selectedTileIndex === slotIndex) {
        tile.classList.add('selected');
      }

      // Calculate source background position for tilePieceId (0 to 8)
      // 0: (0,0), 1: (1,0), 2: (2,0), 3: (0,1), etc.
      const srcCol = tilePieceId % 3;
      const srcRow = Math.floor(tilePieceId / 3);
      const posX = srcCol * 50; // 0%, 50%, 100%
      const posY = srcRow * 50;

      tile.style.backgroundImage = `url("${puzzlePhotoUrl}")`;
      tile.style.backgroundPosition = `${posX}% ${posY}%`;

      // Badge indicator
      const badge = document.createElement('span');
      badge.className = 'puzzle-tile-badge';
      badge.textContent = `${tilePieceId + 1}`;
      tile.appendChild(badge);

      tile.addEventListener('click', () => handleTileTap(slotIndex));
      puzzleGrid.appendChild(tile);
    });
  }

  function handleTileTap(slotIndex) {
    if (state.puzzleSolved) return;

    if (state.selectedTileIndex === null) {
      // First tile selected
      state.selectedTileIndex = slotIndex;
      renderPuzzleGrid();
    } else if (state.selectedTileIndex === slotIndex) {
      // Deselect if tapped again
      state.selectedTileIndex = null;
      renderPuzzleGrid();
    } else {
      // Swap tiles!
      const firstSlot = state.selectedTileIndex;
      const secondSlot = slotIndex;

      const temp = state.puzzleTiles[firstSlot];
      state.puzzleTiles[firstSlot] = state.puzzleTiles[secondSlot];
      state.puzzleTiles[secondSlot] = temp;

      state.selectedTileIndex = null;
      state.puzzleMoves++;
      updatePuzzleMoveUI();
      renderPuzzleGrid();

      // Check if puzzle solved
      checkPuzzleSolved();
    }
  }

  function updatePuzzleMoveUI() {
    if (puzzleMoveCounter) {
      puzzleMoveCounter.textContent = `Moves: ${state.puzzleMoves}`;
    }
  }

  function checkPuzzleSolved() {
    const isSolved = state.puzzleTiles.every((val, idx) => val === idx);
    if (isSolved) {
      state.puzzleSolved = true;
      if (puzzleSuccessBanner) puzzleSuccessBanner.classList.add('show');
      if (puzzleToPromiseBtn) puzzleToPromiseBtn.style.display = 'inline-flex';
      triggerConfetti(60);
    }
  }

  // Toggle Peek Preview
  if (puzzlePreviewBtn) {
    puzzlePreviewBtn.addEventListener('click', () => {
      if (puzzlePreviewCard) {
        puzzlePreviewCard.classList.toggle('show');
      }
    });
  }

  // Quick Solve helper
  if (puzzleSolveBtn) {
    puzzleSolveBtn.addEventListener('click', () => {
      state.puzzleTiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      state.selectedTileIndex = null;
      state.puzzleSolved = true;
      renderPuzzleGrid();
      if (puzzleSuccessBanner) puzzleSuccessBanner.classList.add('show');
      if (puzzleToPromiseBtn) puzzleToPromiseBtn.style.display = 'inline-flex';
      triggerConfetti(50);
    });
  }

  if (puzzleToPromiseBtn) {
    puzzleToPromiseBtn.addEventListener('click', () => {
      goToScreen(7);
    });
  }

  // ==========================================
  // SCREEN 7: SECRET PROMISE
  // ==========================================
  const promiseToCelebrationBtn = document.getElementById('promise-to-celebration-btn');
  if (promiseToCelebrationBtn) {
    promiseToCelebrationBtn.addEventListener('click', () => {
      goToScreen(8);
    });
  }

  // ==========================================
  // SCREEN 8: FINAL CELEBRATION & REPLAY
  // ==========================================
  const makeWishBtn = document.getElementById('make-wish-btn');
  const cakeHeroWrap = document.getElementById('cake-hero-wrap');
  const wishRevealedCard = document.getElementById('wish-revealed-card');
  const replayBtn = document.getElementById('replay-btn');

  if (makeWishBtn) {
    makeWishBtn.addEventListener('click', () => {
      if (cakeHeroWrap) cakeHeroWrap.classList.add('wished');
      if (wishRevealedCard) wishRevealedCard.classList.add('show');
      makeWishBtn.style.display = 'none';

      // Confetti & Hearts Extravaganza
      triggerConfetti(90);
      setTimeout(() => triggerConfetti(60), 600);
      setTimeout(() => triggerConfetti(40), 1200);

      wishRevealedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      // Reset entire experience back to Screen 1
      state.currentGameQuestion = 0;
      state.gameAnswered = false;
      state.puzzleMoves = 0;
      state.puzzleSolved = false;

      if (cakeHeroWrap) cakeHeroWrap.classList.remove('wished');
      if (wishRevealedCard) wishRevealedCard.classList.remove('show');
      if (makeWishBtn) makeWishBtn.style.display = 'inline-flex';
      if (gameQuestionBox) gameQuestionBox.style.display = 'block';
      if (gameCompletedCard) gameCompletedCard.classList.remove('show');

      goToScreen(1);
    });
  }

  // ==========================================
  // AMBIENT FLOATING PARTICLES (Canvas)
  // Soft petals & heart drifting animation
  // ==========================================
  const ambientCanvas = document.getElementById('ambient-canvas');
  if (ambientCanvas) {
    const ctx = ambientCanvas.getContext('2d');
    let width = (ambientCanvas.width = window.innerWidth);
    let height = (ambientCanvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = ambientCanvas.width = window.innerWidth;
      height = ambientCanvas.height = window.innerHeight;
    });

    const particles = [];
    const colors = ['#F2B8D5', '#C9BAF7', '#E6DDFE', '#FDE8F1', '#DCEEFF'];

    for (let i = 0; i < 28; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 6 + 4,
        speedX: Math.random() * 0.8 - 0.4,
        speedY: Math.random() * 0.7 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.4 + 0.2,
        rotation: Math.random() * 360,
        spin: (Math.random() - 0.5) * 0.03
      });
    }

    function renderAmbient() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.y += p.speedY;
        p.x += Math.sin(p.y * 0.01) * 0.6;
        p.rotation += p.spin;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Draw soft petal/heart shape
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.2, p.size * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(renderAmbient);
    }

    renderAmbient();
  }

  // ==========================================
  // CELEBRATION CONFETTI ENGINE
  // ==========================================
  const confettiCanvas = document.getElementById('confetti-canvas');
  let confettiPieces = [];

  function triggerConfetti(count = 50) {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const palette = ['#C9BAF7', '#F2B8D5', '#FFF0F6', '#DCEEFF', '#FFE69A', '#B598F5'];

    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 120,
        y: window.innerHeight * 0.45,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 12 - 4,
        gravity: 0.35,
        color: palette[Math.floor(Math.random() * palette.length)],
        size: Math.random() * 8 + 5,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        opacity: 1
      });
    }

    if (!window.isConfettiActive) {
      window.isConfettiActive = true;
      animateConfetti();
    }
  }

  function animateConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiPieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotSpeed;
      p.opacity -= 0.009;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });

    confettiPieces = confettiPieces.filter(p => p.opacity > 0 && p.y < confettiCanvas.height + 50);

    if (confettiPieces.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      window.isConfettiActive = false;
    }
  }

  // ==========================================
  // IMAGE ERROR FALLBACK (Per prompt rule)
  // Show a clear placeholder frame with filename
  // ==========================================
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      const src = this.getAttribute('src') || 'asset file';
      const filename = src.split('/').pop() || src;
      const placeholder = document.createElement('div');
      placeholder.className = 'asset-missing-placeholder';
      placeholder.innerHTML = `
        <strong>[Asset: ${filename}]</strong>
        <span>Image will be displayed here</span>
      `;
      if (this.parentNode) {
        this.parentNode.replaceChild(placeholder, this);
      }
    });
  });

  // Initialize screen 1
  goToScreen(1);
});
