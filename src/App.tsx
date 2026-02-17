// ============================================
// APP.TSX - The "Brain" of our application
// This is the PARENT component that:
// 1. Holds all the state (data that changes)
// 2. Fetches quiz data from the backend API
// 3. Decides which screen to show
// 4. Passes data and functions down to child components
// ============================================

import { useState, useEffect } from 'react';

// Import our types
import type { Question, RankInfo, Screen } from './models/quizTypes';

// Import our API config
import { API_BASE_URL } from './config/api';

// Import our 3 screen components
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

// ============================================
// STYLES - All the custom CSS for our gamer theme
// ============================================
const appStyles = `
  :root {
    --bg-dark: #0a0e17;
    --bg-card: #111827;
    --neon-green: #39ff14;
    --neon-green-dim: rgba(57, 255, 20, 0.12);
    --neon-green-glow: rgba(57, 255, 20, 0.4);
    --electric-blue: #00d4ff;
    --electric-blue-dim: rgba(0, 212, 255, 0.12);
    --electric-blue-glow: rgba(0, 212, 255, 0.4);
    --text-primary: #e8edf5;
    --text-secondary: #8892a4;
    --text-dim: #4a5568;
    --danger: #ff4757;
    --font-display: 'Orbitron', sans-serif;
    --font-body: 'Exo 2', sans-serif;
  }

  * { box-sizing: border-box; }

  body {
    background: var(--bg-dark) !important;
    font-family: var(--font-body) !important;
    color: var(--text-primary);
  }

  .arena-wrapper {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    padding: 24px 16px;
  }

  .bg-grid {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(57,255,20,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(57,255,20,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
    z-index: 0;
  }

  .bg-glow {
    position: fixed;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.13;
    pointer-events: none;
    z-index: 0;
  }
  .bg-glow.green { background: var(--neon-green); top: -120px; right: -80px; }
  .bg-glow.blue  { background: var(--electric-blue); bottom: -120px; left: -80px; }

  .arena-container {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 600px;
  }

  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
  }
  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 0 20px var(--neon-green-glow); }
    50%      { box-shadow: 0 0 40px var(--neon-green-glow), 0 0 60px rgba(57,255,20,0.12); }
  }

  .screen-animate { animation: fadeSlideIn 0.45s ease forwards; }
  .float-icon { animation: float 3s ease-in-out infinite; display: inline-block; }

  .font-display { font-family: var(--font-display); }
  .text-neon-green { color: var(--neon-green); text-shadow: 0 0 18px var(--neon-green-glow); }
  .text-electric-blue { color: var(--electric-blue); text-shadow: 0 0 18px var(--electric-blue-glow); }
  .text-secondary { color: var(--text-secondary) !important; }
  .text-dim { color: var(--text-dim) !important; }

  .feature-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--neon-green);
    box-shadow: 0 0 6px var(--neon-green-glow);
    display: inline-block;
    margin-right: 8px;
    flex-shrink: 0;
  }

  .btn-arena-start {
    font-family: var(--font-display);
    font-weight: 700; font-size: 18px;
    letter-spacing: 3px; padding: 16px 56px;
    border: 2px solid var(--neon-green);
    background: transparent; color: var(--neon-green);
    cursor: pointer; transition: all 0.3s ease;
    text-transform: uppercase;
    position: relative; overflow: hidden;
  }
  .btn-arena-start::before {
    content: ''; position: absolute; inset: 0;
    background: var(--neon-green);
    transform: translateX(-101%);
    transition: transform 0.3s ease; z-index: -1;
  }
  .btn-arena-start:hover {
    color: var(--bg-dark);
    box-shadow: 0 0 30px var(--neon-green-glow);
  }
  .btn-arena-start:hover::before { transform: translateX(0); }

  .progress-arena {
    height: 4px; background: var(--bg-card);
    border-radius: 2px; overflow: hidden;
  }
  .progress-arena .progress-bar {
    background: linear-gradient(90deg, var(--neon-green), var(--electric-blue));
    box-shadow: 0 0 10px var(--neon-green-glow);
    transition: width 0.5s ease;
  }

  .answer-btn {
    font-family: var(--font-body);
    font-weight: 600; font-size: 15px;
    padding: 20px 16px 20px 42px;
    background: var(--bg-card);
    border: 1.5px solid transparent !important;
    color: var(--text-primary);
    cursor: pointer; transition: all 0.25s ease;
    border-radius: 0 !important;
  }
  .answer-btn:hover:not(:disabled) {
    border-color: var(--electric-blue) !important;
    background: var(--electric-blue-dim);
    transform: translateY(-2px);
    color: var(--text-primary);
  }
  .answer-btn.selected {
    border-color: var(--electric-blue) !important;
    background: var(--electric-blue-dim);
    color: var(--text-primary);
  }
  .answer-btn.correct {
    border-color: var(--neon-green) !important;
    background: var(--neon-green-dim);
    color: var(--text-primary);
    box-shadow: 0 0 16px rgba(57,255,20,0.12);
  }
  .answer-btn.wrong {
    border-color: var(--danger) !important;
    background: rgba(255,71,87,0.1);
    color: var(--text-primary);
  }
  .answer-btn.dimmed { opacity: 0.45; color: var(--text-primary); }
  .answer-btn:disabled { cursor: default; }

  .answer-label {
    position: absolute; top: 8px; left: 12px;
    font-family: var(--font-display);
    font-size: 10px; color: var(--text-dim);
    letter-spacing: 1px;
  }

  .btn-arena-next {
    font-family: var(--font-display);
    font-weight: 700; font-size: 14px;
    letter-spacing: 2px; padding: 14px 40px;
    border: 1.5px solid var(--electric-blue);
    background: transparent; color: var(--electric-blue);
    cursor: pointer; transition: all 0.3s ease;
    text-transform: uppercase;
  }
  .btn-arena-next:hover {
    background: var(--electric-blue);
    color: var(--bg-dark);
    box-shadow: 0 0 20px var(--electric-blue-glow);
  }

  .btn-learn-more {
    font-family: var(--font-display);
    font-weight: 700; font-size: 16px;
    letter-spacing: 3px; padding: 18px 48px;
    border: 2px solid var(--neon-green);
    background: var(--neon-green); color: var(--bg-dark);
    text-decoration: none; display: inline-block;
    transition: all 0.3s ease; text-transform: uppercase;
    animation: glowPulse 2s ease-in-out infinite;
  }
  .btn-learn-more:hover {
    background: transparent; color: var(--neon-green);
    box-shadow: 0 0 40px var(--neon-green-glow);
  }

  .btn-play-again {
    font-family: var(--font-display);
    font-weight: 400; font-size: 12px;
    letter-spacing: 2px; padding: 10px 28px;
    border: 1px solid var(--text-dim);
    background: transparent; color: var(--text-secondary);
    cursor: pointer; transition: all 0.3s ease;
    text-transform: uppercase;
  }
  .btn-play-again:hover {
    border-color: var(--electric-blue);
    color: var(--electric-blue);
  }

  @media (max-width: 480px) {
    .answers-row { flex-direction: column !important; }
    .answers-row .col-6 { width: 100% !important; }
  }
`;

// ============================================
// DEFAULT RANK - Fallback if something goes wrong
// ============================================
const defaultRank: RankInfo = {
  icon: '🔰',
  rank: 'PUZZLE ROOKIE',
  message: 'Every legend starts somewhere!',
  color: '#00d4ff',
  link: 'https://www.khanacademy.org/math/arithmetic',
  linkLabel: 'Start your math training',
};

// ============================================
// THE MAIN APP COMPONENT
// ============================================
function App() {
  // ---- STATE ----
  // useState is React's way of creating variables that,
  // when changed, cause the screen to RE-RENDER (update).
  // Regular variables don't do this — only state does.

  const [screen, setScreen] = useState<Screen>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [answered, setAnswered] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  // These two state variables hold the data FROM our backend API
  const [questions, setQuestions] = useState<Question[]>([]);
  const [ranks, setRanks] = useState<Record<number, RankInfo>>({});

  // Loading and error states for the API call
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // ---- useEffect: FETCH DATA FROM THE BACKEND ----
  // useEffect is a React "hook" that runs code at specific times.
  // The empty array [] at the end means "run this ONCE when the 
  // component first appears on screen" — perfect for loading data!
  //
  // This is where our frontend TALKS to our backend for the first time!
  useEffect(() => {
    // fetch() is a built-in browser function that makes HTTP requests.
    // It's how the frontend asks the backend for data.
    // We're calling our own API endpoint that we built!
    fetch(`${API_BASE_URL}/quiz`)
      // .then() runs AFTER the request comes back.
      // "response" is what the server sent us.
      // .json() converts the raw response into a JavaScript object.
      .then((response) => {
        // Check if the response was successful
        if (!response.ok) {
          throw new Error('Failed to fetch quiz data');
        }
        return response.json();
      })
      // This .then() runs after .json() finishes converting.
      // "data" is now a regular JavaScript object we can use!
      .then((data) => {
        setQuestions(data.questions);  // Store questions in state
        setRanks(data.ranks);          // Store ranks in state
        setLoading(false);             // We're done loading!
      })
      // .catch() runs if ANYTHING above fails (network error, etc.)
      .catch((err) => {
        setError(err.message);  // Store the error message
        setLoading(false);       // We're done loading (even though it failed)
      });
  }, []);

  // ---- HANDLER FUNCTIONS ----
  // These functions are what we pass down to child components.
  // They contain the LOGIC — the children just call them.

  const handleStart = (): void => {
    setScreen('quiz');
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  const handleAnswer = (index: number): void => {
    if (answered) return;
    setAnswered(true);
    setSelectedAnswer(index);
    if (index === questions[currentQuestion].correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = (): void => {
    if (currentQuestion === questions.length - 1) {
      setScreen('results');
    } else {
      setCurrentQuestion((prev) => prev + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    }
  };

  const handlePlayAgain = (): void => {
    setScreen('welcome');
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  // ---- COMPUTED VALUES ----
  const currentRank: RankInfo = ranks[score] || defaultRank;

  // ---- RENDER ----
 return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />

      <style>{appStyles}</style>

      <div className="arena-wrapper">
        <div className="bg-grid" />
        <div className="bg-glow green" />
        <div className="bg-glow blue" />

        <div className="arena-container">
          {loading && (
            <div className="text-center screen-animate">
              <span className="float-icon" style={{ fontSize: 48 }}>🧠</span>
              <p
                className="font-display text-electric-blue mt-3"
                style={{ letterSpacing: 2 }}
              >
                LOADING...
              </p>
            </div>
          )}

          {error && (
            <div className="text-center screen-animate">
              <span style={{ fontSize: 48, display: 'block' }}>⚠️</span>
              <p className="text-secondary mt-3">
                Could not load quiz data. Make sure the server is running!
              </p>
              <p className="text-dim" style={{ fontSize: 13 }}>{error}</p>
            </div>
          )}

          {!loading && !error && screen === 'welcome' && (
            <WelcomeScreen onStart={handleStart} />
          )}

          {!loading && !error && screen === 'quiz' && questions.length > 0 && (
            <QuizScreen
              currentQuestion={currentQuestion}
              totalQuestions={questions.length}
              score={score}
              question={questions[currentQuestion]}
              answered={answered}
              selectedAnswer={selectedAnswer}
              onAnswer={handleAnswer}
              onNext={handleNext}
              isLastQuestion={currentQuestion === questions.length - 1}
            />
          )}

          {!loading && !error && screen === 'results' && (
            <ResultsScreen
              score={score}
              totalQuestions={questions.length}
              rank={currentRank}
              onPlayAgain={handlePlayAgain}
            />
          )}
        </div>
      </div>
    </>
  );
}
export default App;