
import React from "react";
import "./JathakamIntro.css";

const details = [
  {
    icon: "✧",
    label: "HER NAME",
    value: "Venkata Naga Durga",
  },
  {
    icon: "☾",
    label: "BIRTHDAY",
    value: "12 December 2000",
  },
  {
    icon: "⌖",
    label: "BORN IN",
    value: "Guntur, Andhra Pradesh",
  },
  {
    icon: "☼",
    label: "BIRTH TIME",
    value: "8:20 PM",
  },
];

function JathakamIntro({ onContinue, onBack }) {
  return (
    <section className="jathaka-intro-page">
      <div className="ji-stars" />
      <div className="ji-glow ji-glow-one" />
      <div className="ji-glow ji-glow-two" />

      <div className="ji-content">
        <header className="ji-header">
          <span className="ji-eyebrow">
            A LITTLE STORY ABOUT HER
          </span>

          <h1>
            Before the stars
            <br />
            <span>tell her story...</span>
          </h1>

          {/* <p className="ji-subtitle">
            Let's take a moment to know the beautiful soul
            behind this little universe.
          </p> */}
        </header>

        <div className="ji-profile">
          <div className="ji-orbit">
            <div className="ji-orbit-ring ji-ring-one" />
            <div className="ji-orbit-ring ji-ring-two" />

            <div className="ji-moon">
              <span>☾</span>
            </div>

            <span className="ji-orbit-star ji-star-a">✦</span>
            <span className="ji-orbit-star ji-star-b">✧</span>
            <span className="ji-orbit-star ji-star-c">✦</span>
          </div>

          <div className="ji-name-block">
            <span className="ji-small-label">THE GIRL OF THIS UNIVERSE</span>

            <h2>Venkata Naga Durga</h2>

            <p>
              Oka peru...
              <br />
              Kani naaku matram, enno memories.
            </p>
          </div>
        </div>

        <div className="ji-details">
          {details.map((item, index) => (
            <div
              className="ji-detail-card"
              key={item.label}
              style={{ "--card-index": index }}
            >
              <span className="ji-detail-icon">{item.icon}</span>

              <div className="ji-detail-text">
                <span className="ji-detail-label">
                  {item.label}
                </span>

                <strong>{item.value}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="ji-message">
          <span className="ji-message-line" />

          <p>
            Aame puttina roju...
            <br />
            Aame puttina place...
            <br />
            Aame stars tho connect ayye katha...
          </p>

          <span className="ji-message-highlight">
            Ippudu aa stars em chepthayo chuddam.
          </span>

          <span className="ji-message-line" />
        </div>

        <button
          className="ji-continue-button"
          onClick={onContinue}
          type="button"
        >
          <span>Padaa… Nee Jathakam Chuddam</span>
          <span className="ji-button-arrow">↗</span>
        </button>

        {onBack && (
          <button
            className="ji-back-button"
            onClick={onBack}
            type="button"
          >
            ← Back
          </button>
        )}

        {/* <div className="ji-footer">
          MADE WITH A LITTLE MAGIC <span>✦</span>
        </div> */}
      </div>
    </section>
  );
}

export default JathakamIntro;
