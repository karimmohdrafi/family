
import React, { useEffect, useRef } from "react";
import "./Hype.css";

function Hype({ onNext, onContinue }) {
  const videoRef = useRef(null);
  const hasAdvancedRef = useRef(false);

  const goNext = () => {
    if (hasAdvancedRef.current) return;

    hasAdvancedRef.current = true;

    if (typeof onNext === "function") {
      onNext();
    } else if (typeof onContinue === "function") {
      onContinue();
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video.volume = 1;

    video.play().catch((error) => {
      console.warn("Autoplay with sound was blocked:", error);
    });

    return () => {
      video.pause();
      video.currentTime = 0;
    };
  }, []);

  return (
    <main className="hype-page">
      <video
        ref={videoRef}
        className="hype-video"
        src={`${import.meta.env.BASE_URL}videos/video-1.mp4`}
        autoPlay
        controls={false}
        muted={false}
        playsInline
        preload="auto"
        onEnded={goNext}
      />
    </main>
  );
}

export default Hype;
