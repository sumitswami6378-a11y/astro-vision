import { forwardRef } from "react";

const INSIGHT_CARDS = [
  { key: "lifestyle", title: "Lifestyle", icon: "🌙" },
  { key: "money", title: "Money", icon: "💰" },
  { key: "health", title: "Health", icon: "❤️" },
  { key: "career", title: "Career", icon: "🚀" },
  { key: "love", title: "Love", icon: "💜" },
];

const ResultSection = forwardRef(function ResultSection(
  { reading, onNewReading },
  ref
) {
  if (!reading) return null;

  const { fullName, zodiac, prediction } = reading;

  return (
    <section ref={ref} id="resultSection" className="result-section">
      <div className="result-header">
        <p className="card-small">✦ YOUR PERSONALIZED READING ✦</p>
        <h2>{fullName}, Your Cosmic Reading</h2>
        <div className="zodiac-badge">
          {zodiac.symbol} {zodiac.name}
        </div>
      </div>

      <div className="insights-grid">
        {INSIGHT_CARDS.map(({ key, title, icon }) => (
          <div key={key} className="insight-card">
            <div className="icon">{icon}</div>
            <div>
              <h3>{title}</h3>
              <p>{prediction[key]}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="lucky-section">
        <div className="lucky-card">
          <span className="lucky-icon">🎨</span>
          <div>
            <p>LUCKY COLOR</p>
            <h3>{prediction.luckyColor}</h3>
          </div>
        </div>

        <div className="lucky-card">
          <span className="lucky-icon">🔢</span>
          <div>
            <p>LUCKY NUMBER</p>
            <h3>{prediction.luckyNumber}</h3>
          </div>
        </div>
      </div>

      <button type="button" className="new-reading" onClick={onNewReading}>
        ✦ GET ANOTHER READING
      </button>
    </section>
  );
});

export default ResultSection;