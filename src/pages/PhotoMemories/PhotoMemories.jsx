
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./PhotoMemories.css";

// ALL 39 PHOTOS
const photos = [
  "/images/memories/photo-1.jpeg",
  "/images/memories/photo-2.jpeg",
  "/images/memories/photo-3.jpeg",
  "/images/memories/photo-4.jpeg",
  "/images/memories/photo-5.jpeg",
  "/images/memories/photo-6.jpeg",
  "/images/memories/photo-7.jpeg",
  "/images/memories/photo-8.jpeg",
  "/images/memories/photo-9.jpeg",
  "/images/memories/photo-10.jpeg",
  "/images/memories/photo-11.jpeg",
  "/images/memories/photo-12.jpeg",
  "/images/memories/photo-13.jpeg",
  "/images/memories/photo-14.jpeg",
  "/images/memories/photo-15.jpeg",
  "/images/memories/photo-16.jpeg",
  "/images/memories/photo-17.jpeg",
  "/images/memories/photo-18.jpeg",
  "/images/memories/photo-19.jpeg",
  "/images/memories/photo-20.jpeg",
  "/images/memories/photo-21.jpeg",
  "/images/memories/photo-22.jpeg",
  "/images/memories/photo-23.jpeg",
  "/images/memories/photo-24.jpeg",
  "/images/memories/photo-25.jpeg",
  "/images/memories/photo-26.jpeg",
  "/images/memories/photo-27.jpeg",
  "/images/memories/photo-28.jpeg",
  "/images/memories/photo-29.jpeg",
  "/images/memories/photo-30.jpeg",
  "/images/memories/photo-31.jpeg",
  "/images/memories/photo-32.jpeg",
  "/images/memories/photo-33.jpeg",
  "/images/memories/photo-34.jpeg",
  "/images/memories/photo-35.jpeg",
  "/images/memories/photo-36.jpeg",
  "/images/memories/photo-37.jpeg",
  "/images/memories/photo-38.jpeg",
  "/images/memories/photo-39.jpeg",
];

const BACKGROUND_MUSIC = `${import.meta.env.BASE_URL}music/memory-music.mp3`;
const MEMORY_VIDEO = `${import.meta.env.BASE_URL}videos/memories-video.mp4`;

const PHOTOS_PER_PAGE = 6;
const PHOTO_INTERVAL = 5500;

function PhotoMemories({ onNext, onContinue }) {
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const advancedRef = useRef(false);
  const timerRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [photosFinished, setPhotosFinished] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const [videoFinished, setVideoFinished] = useState(false);
  const [showHappyMessage, setShowHappyMessage] = useState(false);

  const totalPages = Math.ceil(photos.length / PHOTOS_PER_PAGE);

  const currentPhotos = photos.slice(
    currentPage * PHOTOS_PER_PAGE,
    (currentPage + 1) * PHOTOS_PER_PAGE
  );

  // PLAY MUSIC DURING PHOTO GALLERY ONLY
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.5;

    const playMusic = () => {
      if (!photosFinished && audio.paused) {
        audio.play().catch(() => {
          console.log("Music autoplay blocked by browser");
        });
      }
    };

    playMusic();

    const retryMusic = () => {
      if (!photosFinished) playMusic();
    };

    window.addEventListener("pointerdown", retryMusic);
    window.addEventListener("keydown", retryMusic);

    return () => {
      window.removeEventListener("pointerdown", retryMusic);
      window.removeEventListener("keydown", retryMusic);
    };
  }, [photosFinished]);

  // AUTOMATIC PHOTO SLIDES
  useEffect(() => {
    if (photosFinished) return;

    timerRef.current = setTimeout(() => {
      if (currentPage + 1 < totalPages) {
        setCurrentPage((previous) => previous + 1);
      } else {
        setPhotosFinished(true);
      }
    }, PHOTO_INTERVAL);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentPage, photosFinished, totalPages]);

  // STOP MUSIC AFTER LAST PHOTO
  useEffect(() => {
    if (photosFinished && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [photosFinished]);

  // START VIDEO AFTER ALL PHOTOS
  useEffect(() => {
    if (!photosFinished || videoStarted) return;

    const audio = audioRef.current;
    const video = videoRef.current;

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    if (!video) return;

    setVideoStarted(true);
    video.muted = false;
    video.volume = 1;

    video.play().catch((error) => {
      console.warn("Video autoplay with sound was blocked:", error);
    });
  }, [photosFinished, videoStarted]);

  // NEXT PAGE
  const goNext = () => {
    if (advancedRef.current) return;

    advancedRef.current = true;

    if (typeof onNext === "function") {
      onNext();
    } else if (typeof onContinue === "function") {
      onContinue();
    }
  };

  // VIDEO ENDS
  const handleVideoEnd = () => {
    setVideoFinished(true);
    setShowHappyMessage(true);

    timerRef.current = setTimeout(() => {
      goNext();
    }, 5000);
  };

  // CLEANUP
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }

      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  return (
    <main className="photo-memories-page">

      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC}
        preload="auto"
        loop
      />

      {/* PHOTO GALLERY */}
      {!photosFinished && (
        <section className="memories-gallery">

          <motion.div
            className="memories-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="memories-small-title">
              ✦ SOME BEAUTIFUL MOMENTS ✦
            </span>

            <h1>Our Memories</h1>

            <p>Every picture has a little story...</p>

            <div className="memories-heading-line" />
          </motion.div>

          {/* ONLY SIX PHOTOS */}
          <div className="memories-photo-grid">

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                className="memories-photo-page"
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.6 }}
              >
                {currentPhotos.map((photo, index) => {
                  const photoNumber =
                    currentPage * PHOTOS_PER_PAGE + index + 1;

                  return (
                    <motion.div
                      className="memory-photo-card"
                      key={photo}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.07,
                      }}
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}${photo.replace(/^\//, "")}`}
                        alt={`Memory ${photoNumber}`}
                        loading="eager"
                      />

                      <div className="memory-photo-number">
                        {String(photoNumber).padStart(2, "0")}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

          </div>

          {/* PROGRESS */}
          <div className="memories-page-indicator">
            <span>{String(currentPage + 1).padStart(2, "0")}</span>

            <div className="memories-progress-track">
              <motion.div
                className="memories-progress-fill"
                animate={{
                  width: `${((currentPage + 1) / totalPages) * 100}%`,
                }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <span>{String(totalPages).padStart(2, "0")}</span>
          </div>

        </section>
      )}

      {/* VIDEO SCREEN */}
      {photosFinished && (
        <section className="memories-video-section">

          <video
            ref={videoRef}
            className="memories-video"
            src={MEMORY_VIDEO}
            playsInline
            preload="auto"
            controls={false}
            muted={false}
            onEnded={handleVideoEnd}
          />

          <AnimatePresence>
            {showHappyMessage && (
              <motion.div
                className="happy-ha-oy-screen"
                initial={{
                  opacity: 0,
                  scale: 0.85,
                  filter: "blur(10px)",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                transition={{ duration: 0.9 }}
              >
                <motion.div
                  className="happy-heart"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    duration: 1.3,
                    repeat: Infinity,
                  }}
                >
                  ♡
                </motion.div>

                <h1>Happy ha.... Kothi!</h1>
                <p>Keep smiling, cutie ❤️</p>
              </motion.div>
            )}
          </AnimatePresence>

        </section>
      )}

    </main>
  );
}

export default PhotoMemories;
