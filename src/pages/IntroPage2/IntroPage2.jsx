
import React, { useEffect, useRef, useState } from "react";
import "./IntroPage2.css";

const openingText =
  "Finally........ mothaniki nuvvu vachaka....";

const credits = [
  {
    id: 1,
    text: "Some people are born to be special...",
    type: "emotional",
  },
  {
    id: 2,
    text: "A little drama, a little attitude...",
    type: "funny",
  },
  {
    id: 3,
    text: "Sometimes cute, sometimes dangerous... Especially when angry! 😂",
    type: "funny",
  },
  {
    id: 4,
    text: "A heart that cares more than it shows...",
    type: "emotional",
  },
  {
    id: 5,
    text: "Someone who makes even simple moments beautiful.",
    type: "special",
  },
  {
    id: 6,
    text: "Maybe you don't see it, but you are stronger than you think.",
    type: "motivation",
  },
  {
    id: 7,
    text: "You've faced things silently and still found a reason to smile.",
    type: "emotional",
  },
  {
    id: 8,
    text: "Never underestimate the magic you carry within you.",
    type: "motivation",
  },
  {
    id: 9,
    text: "Keep believing in yourself. Your best chapters are still waiting.",
    type: "motivation",
  },
  {
    id: 10,
    text: "The world is waiting to see the beautiful things you'll become.",
    type: "final-credit",
  },
];

function IntroPage2({ onNext, onContinue }) {
  const [showOpening, setShowOpening] = useState(true);
  const [currentCredit, setCurrentCredit] = useState(0);
  const [finished, setFinished] = useState(false);

  const audioRef = useRef(null);
  const musicStartedRef = useRef(false);

  const nextPage = onNext || onContinue;

  // START MUSIC IMMEDIATELY WHEN PAGE OPENS
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.65;
    audio.loop = true;

    const startMusic = async () => {
      if (!audio || musicStartedRef.current) return;

      try {
        await audio.play();
        musicStartedRef.current = true;

        window.removeEventListener("pointerdown", startMusic);
        window.removeEventListener("keydown", startMusic);
        window.removeEventListener("touchstart", startMusic);
      } catch (error) {
        // Browser autoplay blocked.
        // Retry after the first user interaction.
        console.log("Waiting for user interaction to play music.");
      }
    };

    // Attempt autoplay immediately
    startMusic();

    // Retry when user interacts with the page
    window.addEventListener("pointerdown", startMusic);
    window.addEventListener("keydown", startMusic);
    window.addEventListener("touchstart", startMusic);

    return () => {
      window.removeEventListener("pointerdown", startMusic);
      window.removeEventListener("keydown", startMusic);
      window.removeEventListener("touchstart", startMusic);

      audio.pause();
      audio.currentTime = 0;
      musicStartedRef.current = false;
    };
  }, []);

  // OPENING MESSAGE FOR EXACTLY 7 SECONDS
  useEffect(() => {
    const openingTimer = setTimeout(() => {
      setShowOpening(false);
    }, 4000);

    return () => clearTimeout(openingTimer);
  }, []);

  // START CREDITS IMMEDIATELY AFTER OPENING MESSAGE
  useEffect(() => {
    if (showOpening || finished) return;

    const creditTimer = setTimeout(() => {
      if (currentCredit === credits.length - 1) {
        setFinished(true);
      } else {
        setCurrentCredit((previous) => previous + 1);
      }
    }, 3000);

    return () => clearTimeout(creditTimer);
  }, [showOpening, currentCredit, finished]);

  const handleLetsGo = () => {
    if (nextPage) {
      nextPage();
    }
  };

  return (
    <main className="intro2-page">

      {/* BACKGROUND MUSIC */}
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}music/background-music12.mp3`}
        autoPlay
        loop
        preload="auto"
      />

      {/* CINEMATIC BACKGROUND */}
      <div className="intro2-background">
        <div className="intro2-grain" />

        <div className="intro2-glow intro2-glow-one" />
        <div className="intro2-glow intro2-glow-two" />

        {Array.from({ length: 35 }).map((_, index) => (
          <span
            className="intro2-particle"
            key={index}
            style={{
              left: `${(index * 37 + 11) % 100}%`,
              top: `${(index * 53 + 7) % 100}%`,
              animationDelay: `${(index % 8) * 0.7}s`,
              animationDuration: `${5 + (index % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* MAIN CONTENT */}
      <section className="intro2-content">

        {/* FIRST 7 SECONDS MESSAGE */}
        {showOpening ? (
          <div
            className="intro2-credit intro2-emotional"
            key="opening"
          >
            <div className="intro2-line" />

            <h1>{openingText}</h1>

            <div className="intro2-line intro2-line-bottom" />
          </div>
        ) : !finished ? (

          /* 10 CREDITS */
          <div
            className={`intro2-credit intro2-${credits[currentCredit].type}`}
            key={currentCredit}
          >
            <span className="intro2-credit-number">
              {String(currentCredit + 1).padStart(2, "0")}
            </span>

            <div className="intro2-line" />

            <h1>{credits[currentCredit].text}</h1>

            <div className="intro2-line intro2-line-bottom" />
          </div>

        ) : (

          /* FINAL SCREEN */
          <div className="intro2-ending">
            <h1>Finally</h1>

            <div className="intro2-ending-star">✦</div>

            <button
              className="intro2-letsgo-button"
              onClick={handleLetsGo}
            >
              PADA BEY
              <span>→</span>
            </button>
          </div>
        )}

      </section>

      {/* PROGRESS INDICATOR */}
      {!showOpening && !finished && (
        <div className="intro2-progress">
          <span>
            {String(currentCredit + 1).padStart(2, "0")}
          </span>

          <div className="intro2-progress-track">
            <div
              className="intro2-progress-fill"
              style={{
                width: `${((currentCredit + 1) / credits.length) * 100}%`,
              }}
            />
          </div>

          <span>10</span>
        </div>
      )}

      {/* FOOTER */}
      <div className="intro2-footer">
        A LITTLE STORY ABOUT SOMEONE SPECIAL
      </div>

    </main>
  );
}

export default IntroPage2;
