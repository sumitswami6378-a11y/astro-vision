const ZODIAC_SYMBOLS = [
  "♈", "♉", "♊", "♋", "♌", "♍",
  "♎", "♏", "♐", "♑", "♒", "♓",
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="moon">☾</div>

        <p className="small-heading">✦ YOUR COSMIC JOURNEY ✦</p>

        <h1>
          DISCOVER YOUR
          <span>COSMIC INSIGHTS</span>
        </h1>

        <p className="hero-text">
          Enter your birth details and discover personalized insights about your
          lifestyle, career, money, health and relationships.
        </p>

        <div className="zodiac-ring">
          {ZODIAC_SYMBOLS.map((symbol) => (
            <span key={symbol}>{symbol}</span>
          ))}
        </div>

        <p className="quote">
          &quot;The stars may guide you, but your choices create your journey.&quot;
        </p>
      </div>
    </section>
  );
}