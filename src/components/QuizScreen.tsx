// ============================================
// QUIZ SCREEN COMPONENT
// Displays one question at a time with answer buttons
// ============================================

import type { Question } from '../models/quizTypes';

const LABELS: string[] = ['A', 'B', 'C', 'D'];

interface QuizScreenProps {
  currentQuestion: number;
  totalQuestions: number;
  score: number;
  question: Question;
  answered: boolean;
  selectedAnswer: number | null;
  onAnswer: (index: number) => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

const QuizScreen = ({
  currentQuestion,
  totalQuestions,
  score,
  question,
  answered,
  selectedAnswer,
  onAnswer,
  onNext,
  isLastQuestion,
}: QuizScreenProps) => {

  const getAnswerBtnClass = (index: number): string => {
    let base: string =
      'btn btn-lg w-100 text-start position-relative answer-btn';

    if (!answered) {
      if (selectedAnswer === index) base += ' selected';
      return base;
    }

    if (index === question.correct) return base + ' correct';
    if (index === selectedAnswer && index !== question.correct)
      return base + ' wrong';
    return base + ' dimmed';
  };

  const progress: number = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="screen-animate">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span
          className="font-display text-electric-blue"
          style={{ fontSize: 13, letterSpacing: 2 }}
        >
          Q{currentQuestion + 1} / {totalQuestions}
        </span>
        <span
          className="font-display text-neon-green"
          style={{ fontSize: 13, letterSpacing: 1 }}
        >
          SCORE: {score}
        </span>
      </div>

      <div className="progress-arena mb-5">
        <div
          className="progress-bar"
          role="progressbar"
          style={{
            width: `${answered && isLastQuestion ? 100 : progress}%`,
          }}
        />
      </div>

      <h2
        className="font-display fw-bold mb-2"
        style={{
          fontSize: 'clamp(18px, 4vw, 24px)',
          lineHeight: 1.4,
        }}
      >
        {question.question}
      </h2>
      <p
        className="text-secondary mb-4"
        style={{ fontSize: 14, fontWeight: 300 }}
      >
        {question.hint}
      </p>

      <div className="row g-2 answers-row mb-4">
        {question.answers.map((answer, i) => (
          <div className="col-6" key={i}>
            <button
              className={getAnswerBtnClass(i)}
              onClick={() => onAnswer(i)}
              disabled={answered}
            >
              <span className="answer-label">{LABELS[i]}</span>
              {answer}
            </button>
          </div>
        ))}
      </div>

      {answered && (
        <div className="text-center">
          <button className="btn-arena-next" onClick={onNext}>
            {isLastQuestion ? 'SEE RESULTS \u2192' : 'NEXT \u2192'}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;