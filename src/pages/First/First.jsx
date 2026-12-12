
import React, { useEffect, useRef } from "react";
import "./First.css";

function First({ onNext, onContinue }) {
  const hasAdvancedRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasAdvancedRef.current) return;

      hasAdvancedRef.current = true;

      if (typeof onNext === "function") {
        onNext();
      } else if (typeof onContinue === "function") {
        onContinue();
      }
    }, 4500);

    return () => clearTimeout(timer);
  }, [onNext, onContinue]);

  return (
    <main className="first-page">
      <div className="first-text">
        ok ok cool bey....
        <br />
        ippudu next em vastundo chudu
      </div>
    </main>
  );
}

export default First;
