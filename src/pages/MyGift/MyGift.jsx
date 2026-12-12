
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./MyGift.css";

function MyGift({ onNext, onContinue }) {
  const [showSecondMessage, setShowSecondMessage] = useState(false);

  const goNext = () => {
    if (typeof onNext === "function") {
      onNext();
    } else if (typeof onContinue === "function") {
      onContinue();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSecondMessage(true);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="mygift-page">
      <div className="mygift-background">
        <div className="mygift-glow mygift-glow-one" />
        <div className="mygift-glow mygift-glow-two" />

        <div className="mygift-stars">
          {Array.from({ length: 35 }, (_, index) => (
            <span
              key={index}
              className="mygift-star"
              style={{
                left: `${(index * 37 + 11) % 100}%`,
                top: `${(index * 53 + 7) % 100}%`,
                animationDelay: `${(index % 8) * 0.6}s`,
              }}
            />
          ))}
        </div>
      </div>

      <section className="mygift-content">
        <motion.div
          className="mygift-badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          A LITTLE GIFT FROM YOUR BIRTHDAY
        </motion.div>

        <motion.div
          className="mygift-heart"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          ♡
        </motion.div>

        <motion.h1
          className="mygift-title"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          My Gift
        </motion.h1>

        <motion.div
          className="mygift-message"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          
<p>
  Nee birthday ante cake cut cheyyadam,
  gifts open cheyyadam, photos digadam matrame kaadu bey...
  Ee roju nee puttina roju ani,
  inkokari kallalo kuda oka chinna happiness
  kanipinchadam kuda birthday eh...
</p>





<p>
  Nuvvu nee birthday roju oka candle
  aarpesi wish korukunnavemo...
  Kaani nee teliyakundane,
  kontha mandi pillala jeevitham lo
  oka chinna velugu veliginchav.
  Adhe ee birthday ki nijamaina meaning bey...
</p>


          <p className="mygift-highlight">
            Great kada... ♡
          </p>
        </motion.div>

        <AnimatePresence>
          {showSecondMessage && (
            <motion.div
              className="mygift-wishes"
              initial={{ opacity: 0, y: 25, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <p>
                Idigo aa pillalu neeku wishes cheptharu anta...
              </p>

              <p className="mygift-wishes-highlight">
                Chudu! ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          className="mygift-button"
          type="button"
          onClick={goNext}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: showSecondMessage ? 1 : 0,
            y: showSecondMessage ? 0 : 20,
          }}
          transition={{ duration: 0.7 }}
          disabled={!showSecondMessage}
        >
          PILLALA WISHES CHUDDAM
          <span>↗</span>
        </motion.button>
      </section>

      <div className="mygift-footer">
        A LITTLE KINDNESS CAN MAKE A BIG DIFFERENCE
      </div>
    </main>
  );
}

export default MyGift;
