
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Gift, ArrowRight } from "lucide-react";
import "./GiftThatWaits.css";

const GIFT_MUSIC = `${import.meta.env.BASE_URL}music/background-music5.mp3`;

function GiftThatWaits({ onContinue }) {
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const lastPointRef = useRef(null);
  const scratchingRef = useRef(false);
  const revealedRef = useRef(false);

  const [revealed, setRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  // BACKGROUND MUSIC
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    audio.loop = true;

    const playMusic = () => {
      if (audio.paused) {
        audio.play().catch(() => {});
      }
    };

    playMusic();

    window.addEventListener("pointerdown", playMusic);
    window.addEventListener("keydown", playMusic);

    return () => {
      window.removeEventListener("pointerdown", playMusic);
      window.removeEventListener("keydown", playMusic);
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  // DRAW THE SCRATCH CARD SURFACE
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const drawCardSurface = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const width = rect.width;
      const height = rect.height;

      // Metallic scratch coating
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#b98c51");
      gradient.addColorStop(0.25, "#f6e5bd");
      gradient.addColorStop(0.5, "#c59b60");
      gradient.addColorStop(0.75, "#f4dfb2");
      gradient.addColorStop(1, "#9c7040");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Subtle diagonal pattern
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 1;

      for (let x = -height; x < width + height; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height, height);
        ctx.stroke();
      }
      ctx.restore();

      // Decorative border
      ctx.strokeStyle = "rgba(91,55,22,0.38)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(12, 12, width - 24, height - 24);

      // Center text
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillStyle = "#533719";
      ctx.font = `600 ${Math.max(15, Math.min(21, width * 0.055))}px Georgia`;
      ctx.fillText("A LITTLE SURPRISE", width / 2, height / 2 - 25);

      ctx.font = `italic ${Math.max(25, Math.min(37, width * 0.09))}px Georgia`;
      ctx.fillText("SCRATCH HERE", width / 2, height / 2 + 12);

      ctx.font = "12px Arial";
      ctx.letterSpacing = "3px";
      ctx.fillText("✦  REVEAL YOUR MAGIC  ✦", width / 2, height / 2 + 47);
    };

    drawCardSurface();

    const observer = new ResizeObserver(drawCardSurface);
    observer.observe(canvas);

    return () => observer.disconnect();
  }, []);

  // CHECK HOW MUCH OF THE CARD HAS BEEN SCRATCHED
  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;

    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    );

    const pixels = imageData.data;
    let transparentPixels = 0;
    let totalPixels = 0;

    // Sample pixels to keep the check lightweight
    const step = 16;

    for (let i = 3; i < pixels.length; i += step * 4) {
      totalPixels++;

      if (pixels[i] < 100) {
        transparentPixels++;
      }
    }

    const percentage = transparentPixels / totalPixels;

    if (percentage >= 0.42) {
      revealedRef.current = true;
      setRevealed(true);
      scratchingRef.current = false;
      setIsScratching(false);
    }
  };

  // SCRATCH MOVEMENT
  const scratchCard = (event) => {
    const canvas = canvasRef.current;
    if (!canvas || !scratchingRef.current || revealedRef.current) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 48;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };

    checkScratchProgress();
  };

  const handlePointerDown = (event) => {
    if (revealedRef.current) return;

    event.preventDefault();
    scratchingRef.current = true;
    setIsScratching(true);
    lastPointRef.current = null;

    event.currentTarget.setPointerCapture(event.pointerId);
    scratchCard(event);
  };

  const handlePointerMove = (event) => {
    if (!scratchingRef.current || revealedRef.current) return;

    event.preventDefault();
    scratchCard(event);
  };

  const handlePointerUp = () => {
    scratchingRef.current = false;
    lastPointRef.current = null;
    setIsScratching(false);
  };

  const handleContinue = () => {
    if (typeof onContinue === "function") {
      onContinue();
    } else {
      console.error("GiftThatWaits: onContinue callback is missing.");
    }
  };

  return (
    <main className="scratch-page">

      {/* BACKGROUND MUSIC */}
      <audio
        ref={audioRef}
        src={GIFT_MUSIC}
        autoPlay
        loop
        preload="auto"
      />

      {/* BACKGROUND DECORATION */}
      <div className="scratch-bg-glow scratch-glow-one" />
      <div className="scratch-bg-glow scratch-glow-two" />
      <div className="scratch-bg-glow scratch-glow-three" />

      <div className="scratch-stars">
        {Array.from({ length: 55 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 61 + 7) % 100}%`,
              animationDelay: `${(i % 8) * 0.5}s`,
              animationDuration: `${2 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <div className="scratch-particles">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 43 + 9) % 100}%`,
              animationDelay: `${(i % 7) * 0.8}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* HEADER */}
      <motion.header
        className="scratch-header"
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="scratch-eyebrow">
          <Sparkles size={15} />
          <span>A LITTLE SURPRISE FOR YOU</span>
          <Sparkles size={15} />
        </div>

        <h1>
          A Gift Hidden
          <span>Just For You</span>
        </h1>

        <p>Something special is hiding underneath...</p>
      </motion.header>

      {/* SCRATCH CARD */}
      <section className="scratch-card-section">

        <motion.div
          className={`scratch-card ${revealed ? "scratch-card-revealed" : ""}`}
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
        >

          {/* REVEALED MESSAGE */}
          <div className="scratch-message">
            <div className="scratch-message-icon">
              <Heart size={30} fill="currentColor" />
            </div>

            <AnimatePresence>
              {revealed && (
                <motion.div
                  className="scratch-message-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7 }}
                >
                  <motion.h2
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    Oka sari navvu bey!
                  </motion.h2>

                  <motion.p
                    className="scratch-tease"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                  >
                    Abboo... vaddu ley! 😜
                  </motion.p>

                  <motion.div
                    className="scratch-message-divider"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.5, duration: 0.7 }}
                  >
                    <span>✦</span>
                  </motion.div>

                  <motion.p
                    className="scratch-after"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8 }}
                  >
                  
                  </motion.p>

                  <motion.h3
                    initial={{ opacity: 0, y: 18, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 2.4, duration: 0.8 }}
                  >
                    Oyy! Naa side nunchi oka chinna gift
                    <span className="scratch-gift-emoji">🎁</span>
                  </motion.h3>

                  <motion.div
                    className="scratch-little-hearts"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3 }}
                  >
                    ♡ ✦ ♡
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {!revealed && (
              <div className="scratch-hidden-hint">
                <Gift size={36} />
                <p>Your surprise is waiting...</p>
              </div>
            )}
          </div>

          {/* SCRATCHABLE CANVAS */}
          {!revealed && (
            <canvas
              ref={canvasRef}
              className={`scratch-canvas ${
                isScratching ? "is-scratching" : ""
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onLostPointerCapture={handlePointerUp}
            />
          )}

          {/* CARD DECORATION */}
          <div className="scratch-card-corner scratch-corner-one" />
          <div className="scratch-card-corner scratch-corner-two" />
          <div className="scratch-card-corner scratch-corner-three" />
          <div className="scratch-card-corner scratch-corner-four" />
        </motion.div>

        {!revealed && (
          <motion.div
            className="scratch-instruction"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <span className="scratch-instruction-icon">✧</span>
            Scratch the card to reveal your surprise
            <span className="scratch-instruction-icon">✧</span>
          </motion.div>
        )}

        {/* CONTINUE BUTTON */}
        <AnimatePresence>
          {revealed && (
            <motion.button
              className="scratch-gift-button"
              onClick={handleContinue}
              initial={{ opacity: 0, y: 25, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 3.5, duration: 0.7 }}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              type="button"
            >
              <Gift size={19} />
              <span>GIFT CHUDU</span>
              <ArrowRight size={18} />
            </motion.button>
          )}
        </AnimatePresence>
      </section>

      {/* FOOTER */}
      <footer className="scratch-footer">
        MADE WITH A LITTLE LOVE
        <Heart size={12} fill="currentColor" />
        JUST FOR YOU
      </footer>

    </main>
  );
}

export default GiftThatWaits;
