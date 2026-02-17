// ============================================
// RESULTS SCREEN COMPONENT
// Shows the kid's score, rank, and a Learn More link
// ============================================

import type { RankInfo } from '../models/quizTypes';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  rank: RankInfo;
  onPlayAgain: () => void;
}

const ResultsScreen = ({
  score,
  totalQuestions,
  rank,
  onPlayAgain,
}: ResultsScreenProps) => {
  return (
    <div className="text-center screen-animate">
      <span
        className="float-icon"
        style={{ fontSize: 72, display: 'block', marginBottom: 16 }}
      >
        {rank.icon}
      </span>

      <div
        className="font-display fw-bold mb-2"
        style={{
          fontSize: 'clamp(22px, 5vw, 32px)',
          letterSpacing: 2,
          color: rank.color,
          textShadow: `0 0 20px ${rank.color}`,
        }}
      >
        {rank.rank}
      </div>

      <div className="font-display fw-bold mb-2" style={{ fontSize: 48 }}>
        <span className="text-neon-green">{score}</span>
        <span className="text-dim"> / {totalQuestions}</span>
      </div>

      <p
        className="text-secondary mx-auto mb-5"
        style={{ maxWidth: 400, lineHeight: 1.6, fontWeight: 300 }}
      >
        {rank.message}
      </p>

      <a
        className="btn-learn-more"
        href={rank.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        {rank.linkLabel} {'\u2192'}
      </a>

      <div className="mt-3">
        <button className="btn-play-again" onClick={onPlayAgain}>
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;