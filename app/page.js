'use client';

import React, { useState, useRef } from 'react';
import HeaderNav from './components/HeaderNav';
import OpeningEnvelope from './components/OpeningEnvelope';
import BirthdayLetter from './components/BirthdayLetter';
import LoveStoryGame from './components/LoveStoryGame';
import MemoryGallery from './components/MemoryGallery';
import VideoCallMemories from './components/VideoCallMemories';
import PhotoPuzzle from './components/PhotoPuzzle';
import SecretPromise from './components/SecretPromise';
import FinalCelebration from './components/FinalCelebration';
import LightboxModal from './components/LightboxModal';
import AmbientCanvas from './components/AmbientCanvas';
import ConfettiCanvas from './components/ConfettiCanvas';

const stepMeta = {
  1: { title: 'Chapter 1 of 8', subtitle: 'Lavender Haze' },
  2: { title: 'Chapter 2 of 8', subtitle: 'Words from the Heart' },
  3: { title: 'Chapter 3 of 8', subtitle: 'Love Story Game' },
  4: { title: 'Chapter 4 of 8', subtitle: 'Our Polaroids' },
  5: { title: 'Chapter 5 of 8', subtitle: 'Video Call Memories' },
  6: { title: 'Chapter 6 of 8', subtitle: 'Memory Puzzle' },
  7: { title: 'Chapter 7 of 8', subtitle: 'Secret Promise' },
  8: { title: 'Chapter 8 of 8', subtitle: 'Happy Birthday Zoya!' },
};

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [lightbox, setLightbox] = useState({ isOpen: false, src: '', caption: '', subtext: '' });

  const audioRef = useRef(null);
  const confettiRef = useRef(null);

  // Audio start & toggle
  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.75;
      audioRef.current
        .play()
        .then(() => {
          setIsPlayingMusic(true);
        })
        .catch((err) => {
          console.warn('Audio play request blocked, will resume on interaction:', err);
        });
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setIsPlayingMusic(true))
        .catch((err) => console.error(err));
    } else {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    }
  };

  const triggerConfetti = (count = 50) => {
    if (confettiRef.current) {
      confettiRef.current.trigger(count);
    }
  };

  const openLightbox = (src, caption, subtext) => {
    setLightbox({ isOpen: true, src, caption, subtext });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, src: '', caption: '', subtext: '' });
  };

  const handleEnvelopeOpened = () => {
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextStep = () => {
    if (currentStep < 8) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReplay = () => {
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-wrapper">
      {/* Background ambient floating petals */}
      <AmbientCanvas />

      {/* Interactive celebratory confetti */}
      <ConfettiCanvas ref={confettiRef} />

      {/* Persistent Audio soundtrack: "I Love You" Bodyguard (2011) */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        src="/assets/song-i-love-you-bodyguard.mp3"
      />

      <main className="mobile-shell">
        {/* Navigation & Progress Header */}
        <HeaderNav
          step={currentStep}
          totalSteps={8}
          onPrev={handlePrevStep}
          isPlayingMusic={isPlayingMusic}
          toggleMusic={toggleMusic}
          stepMeta={stepMeta}
        />

        {/* Story Viewport: One Next.js page with 8 step components */}
        <div className="screens-viewport">
          {currentStep === 1 && (
            <OpeningEnvelope onOpen={handleEnvelopeOpened} startMusic={startMusic} />
          )}

          {currentStep === 2 && (
            <BirthdayLetter onNext={handleNextStep} />
          )}

          {currentStep === 3 && (
            <LoveStoryGame onNext={handleNextStep} triggerConfetti={triggerConfetti} />
          )}

          {currentStep === 4 && (
            <MemoryGallery onNext={handleNextStep} openLightbox={openLightbox} />
          )}

          {currentStep === 5 && (
            <VideoCallMemories onNext={handleNextStep} openLightbox={openLightbox} />
          )}

          {currentStep === 6 && (
            <PhotoPuzzle onNext={handleNextStep} triggerConfetti={triggerConfetti} />
          )}

          {currentStep === 7 && (
            <SecretPromise onNext={handleNextStep} />
          )}

          {currentStep === 8 && (
            <FinalCelebration onReplay={handleReplay} triggerConfetti={triggerConfetti} />
          )}
        </div>
      </main>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightbox.isOpen}
        src={lightbox.src}
        caption={lightbox.caption}
        subtext={lightbox.subtext}
        onClose={closeLightbox}
      />
    </div>
  );
}
