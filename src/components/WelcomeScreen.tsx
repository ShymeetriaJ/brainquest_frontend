// ============================================
// WELCOME SCREEN COMPONENT
// The first thing kids see — the "start game" screen
// ============================================

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <div className="text-center screen-animate">
      <span
        className="float-icon"
        style={{ fontSize: 64, display: 'block', marginBottom: 16 }}
      >
        {'\uD83E\uDDE0'}
      </span>

      <h1
        className="font-display fw-bold mb-2"
        style={{
          fontSize: 'clamp(28px, 6vw, 44px)',
          letterSpacing: 2,
          lineHeight: 1.2,
        }}
      >
        <span className="text-neon-green">BRAIN</span>{' '}
        <span className="text-electric-blue">QUEST</span>
        <br />
        ARENA
      </h1>

      <p
        className="text-secondary mb-4"
        style={{ letterSpacing: 1, fontWeight: 300 }}
      >
        Test your math &amp; logic skills
      </p>

      <div className="d-flex justify-content-center gap-4 flex-wrap mb-5">
        {['4 Challenges', 'Logic & Math', 'Earn Your Rank'].map((f) => (
          <div
            key={f}
            className="d-flex align-items-center"
            style={{ fontSize: 13 }}
          >
            <span className="feature-dot" />
            <span className="text-secondary">{f}</span>
          </div>
        ))}
      </div>

      <button className="btn-arena-start" onClick={onStart}>
        START
      </button>
    </div>
  );
};

export default WelcomeScreen;