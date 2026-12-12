import React, { useState, useEffect, useRef } from 'react';
import './Sparsh.css';

// Mee actual image paths & music file ikkada import chesukondi
const slides = [
  { id: 1, img: '/images/pic1.jpg', quality: 'Purest Soul', shape: 'blob-1', size: 'size-md' },
  { id: 2, img: '/images/pic2.jpg', quality: 'Infectious Smile', shape: 'blob-2', size: 'size-lg' },
  { id: 3, img: '/images/pic3.jpg', quality: 'Endless Kindness', shape: 'blob-3', size: 'size-sm' },
  { id: 4, img: '/images/pic4.jpg', quality: 'My Safe Place', shape: 'blob-4', size: 'size-lg' },
  { id: 5, img: '/images/pic5.jpg', quality: 'Graceful & Strong', shape: 'blob-5', size: 'size-md' },
  { id: 6, img: '/images/pic6.jpg', quality: 'Effortless Magic', shape: 'blob-6', size: 'size-lg' },
  { id: 7, img: '/images/pic7.jpg', quality: 'My Everything', shape: 'blob-7', size: 'size-md' },
];

const finalPhoto = '/images/final-mahalakshmi.jpg';
const bgMusic = '/music/sparsh-bgm.mp3';

export default function Sparsh({ onNext }) {
  // Phases: 'start' | 'sequence' | 'blackout1' | 'reveal' | 'blackout2' | 'button'
  const [phase, setPhase] = useState('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const audioRef = useRef(null);

  // Start experience (Browser autoplay block avvakunda user tap tho start)
  const handleStart = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((err) => console.log('Audio play error:', err));
    }
    setPhase('sequence');
  };

  // 7 Slides Timer (Each 2 seconds)
  useEffect(() => {
    if (phase !== 'sequence') return;

    if (currentIndex < slides.length - 1) {
      const timer = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      // 7th photo kuda 2 seconds unna taruvata Blackout
      const endTimer = setTimeout(() => {
        setPhase('blackout1');
      }, 2000);
      return () => clearTimeout(endTimer);
    }
  }, [phase, currentIndex]);

  // Blackout & Final Reveal Timers
  useEffect(() => {
    if (phase === 'blackout1') {
      // 1 second complete black screen taruvata circle reveal start
      const t = setTimeout(() => setPhase('reveal'), 1000);
      return () => clearTimeout(t);
    }

    if (phase === 'reveal') {
      // Circle expand ayyi + 7 seconds alaage hold avuthundi (approx 8.5s total)
      const t = setTimeout(() => setPhase('blackout2'), 8500);
      return () => clearTimeout(t);
    }

    if (phase === 'blackout2') {
      // 1 second blackout taruvata "My Mahalakshmi" button
      const t = setTimeout(() => setPhase('button'), 1000);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const activeSlide = slides[currentIndex];
  const isEven = currentIndex % 2 === 1; // 0,2,4,6 -> Left Photo | 1,3,5 -> Right Photo

  return (
    <div className="sparsh-container">
      {/* Background Loop Music */}
      <audio ref={audioRef} src={bgMusic} loop preload="auto" />

      {/* Initial Tap Overlay (Required for guaranteed mobile audio autoplay) */}
      {phase === 'start' && (
        <div className="start-overlay" onClick={handleStart}>
          <p className="tap-text">Tap anywhere to feel Sparsh ✨</p>
        </div>
      )}

      {/* Phase 1: 7 Alternating Photos & Qualities */}
      {phase === 'sequence' && (
        <div
          key={activeSlide.id}
          className={`slide-wrapper ${isEven ? 'row-reverse' : 'row-normal'}`}
        >
          <div className="photo-box">
            <img
              src={activeSlide.img}
              alt={activeSlide.quality}
              className={`organic-photo ${activeSlide.shape} ${activeSlide.size}`}
            />
          </div>
          <div className="quality-box">
            <h2 className="quality-text">{activeSlide.quality}</h2>
          </div>
        </div>
      )}

      {/* Phase 2 & 3: Black Screen & Circle Wipe Final Photo */}
      {(phase === 'blackout1' || phase === 'reveal' || phase === 'blackout2') && (
        <div className="black-stage">
          <div className={`final-photo-reveal ${phase === 'reveal' ? 'expand-circle' : ''}`}>
            <img src={finalPhoto} alt="My Mahalakshmi" />
          </div>
        </div>
      )}

      {/* Phase 4: Final Button */}
      {phase === 'button' && (
        <div className="cta-stage">
          <button className="mahalakshmi-btn" onClick={onNext}>
            My Mahalakshmi
          </button>
          <span className="click-hint">Click the button</span>
        </div>
      )}
    </div>
  );
}