
import { useEffect, useRef, useState } from "react";
import "./BirthdayCountdown.css";

// Countdown music
const COUNTDOWN_MUSIC = `${import.meta.env.BASE_URL}music/background-music3.mp3`;

// Background animations
const stars = Array.from({ length: 100 }, (_, i) => ({
  id: i,
  left: `${(i * 47) % 100}%`,
  top: `${(i * 31) % 100}%`,
  delay: `${(i % 7) * 0.4}s`,
}));

function BirthdayCountdown({ onContinue, onNext }) {
  const countdownAudioRef = useRef(null);
  const [count, setCount] = useState(10);

  // Countdown music
  useEffect(() => {
    const audio = countdownAudioRef.current;

    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.4;

    const playMusic = () => {
      audio.play().catch(() => {
        console.log("Countdown music autoplay blocked");
      });
    };

    playMusic();

    // Retry after user interaction if autoplay is blocked
    const retryMusic = () => {
      if (audio.paused) playMusic();
    };

    window.addEventListener("pointerdown", retryMusic);
    window.addEventListener("keydown", retryMusic);

    return () => {
      audio.pause();
      audio.currentTime = 0;

      window.removeEventListener("pointerdown", retryMusic);
      window.removeEventListener("keydown", retryMusic);
    };
  }, []);

  // 10-second countdown
  useEffect(() => {
    if (count === 0) {
      const timer = setTimeout(() => {
        const audio = countdownAudioRef.current;

        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }

        if (typeof onContinue === "function") {
          onContinue();
        } else if (typeof onNext === "function") {
          onNext();
        }
      }, 700);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCount((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onContinue, onNext]);

  return (
    <main className="birthday-countdown countdown-mode">

      {/* COUNTDOWN MUSIC */}
      <audio
        ref={countdownAudioRef}
        src={COUNTDOWN_MUSIC}
        preload="auto"
        loop
      />

      {/* BACKGROUND */}
      <div className="birthday-nebula" />

      <div className="birthday-glow birthday-glow-one" />
      <div className="birthday-glow birthday-glow-two" />

      {/* STARS */}
      <div className="birthday-stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="birthday-star"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* COUNTDOWN */}
      <section className="ten-countdown">

        <div className="countdown-eyebrow">
          ✦ A BEAUTIFUL MOMENT IS WAITING ✦
        </div>

        <h1>Get Ready For The Magic</h1>

        <div className="countdown-orbit">
          <div className="countdown-ring countdown-ring-one" />
          <div className="countdown-ring countdown-ring-two" />

          <div className="ten-count-number" key={count}>
            {count}
          </div>
        </div>

        <p className="countdown-subtitle">
          Every second brings a beautiful surprise closer...
        </p>

        <div className="countdown-heart">♡</div>

      </section>

      {/* FOOTER */}
      <div className="birthday-footer">
        MADE WITH STARDUST & LOVE <span>✦</span>
      </div>

    </main>
  );
}

export default BirthdayCountdown;
