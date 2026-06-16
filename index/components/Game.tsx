import React, { useState, useEffect, useRef } from 'react';
import { Card, Language, User, LeaderboardEntry, GameMode } from '../types';
import { GAME_ITEMS, TRANSLATIONS } from '../constants';

interface GameProps {
  language: Language;
  onGameFinish: () => void;
  user: User | null;
  mode: GameMode;
  onRestart: () => void;
}

const Game: React.FC<GameProps> = ({ language, onGameFinish, user, mode, onRestart }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [score, setScore] = useState(0);
  const [flippedCards, setFlippedCards] = useState<number[]>([]); 
  const [isProcessing, setIsProcessing] = useState(false);
  const [timer, setTimer] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameResult, setGameResult] = useState<'WIN' | 'LOSE' | null>(null);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const t = TRANSLATIONS[language];
  const TIME_LIMIT = 60; // 60 seconds for Time Attack

  useEffect(() => {
    initializeGame();
    return () => stopTimer();
  }, []);

  useEffect(() => {
    // Check Victory Condition
    if (matches === GAME_ITEMS.length && matches > 0 && !isGameOver) {
      stopTimer();
      handleGameOver(true);
    }
  }, [matches]);

  // Timer Effect
  useEffect(() => {
    if (mode === 'TIME_ATTACK' && gameStarted && timer === 0 && !isGameOver) {
      stopTimer();
      handleGameOver(false);
    }
  }, [timer, mode, gameStarted, isGameOver]);

  const startTimer = () => {
    if (timerRef.current) return;
    setGameStarted(true);
    
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (mode === 'TIME_ATTACK') {
           return prev > 0 ? prev - 1 : 0;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs > 0 ? hrs + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const initializeGame = () => {
    stopTimer();
    
    // Set initial timer based on mode
    if (mode === 'TIME_ATTACK') {
      setTimer(TIME_LIMIT);
    } else {
      setTimer(0);
    }

    setGameStarted(false);
    setIsGameOver(false);
    setGameResult(null);
    
    const pairs = [...GAME_ITEMS, ...GAME_ITEMS];
    const shuffled = pairs
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        content: item.icon,
        isFlipped: false,
        isMatched: false,
        theme: {
          color: item.color,
          shadow: item.shadow
        }
      }));
    
    setCards(shuffled);
    setMoves(0);
    setMatches(0);
    setScore(0);
    setFlippedCards([]);
    setIsProcessing(false);
  };

  const handleCardClick = (index: number) => {
    if (isGameOver) return;
    if (!gameStarted) startTimer();
    if (isProcessing || cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      setIsProcessing(true);
      checkForMatch(newFlipped, newCards);
    }
  };

  const checkForMatch = (flippedIndices: number[], currentCards: Card[]) => {
    const [firstIndex, secondIndex] = flippedIndices;
    const match = currentCards[firstIndex].content === currentCards[secondIndex].content;

    if (match) {
      setTimeout(() => {
        const newCards = [...currentCards];
        newCards[firstIndex].isMatched = true;
        newCards[secondIndex].isMatched = true;
        setCards(newCards);
        setMatches(prev => prev + 1);
        setScore(prev => prev + 100);
        setFlippedCards([]);
        setIsProcessing(false);
      }, 300);
    } else {
      setTimeout(() => {
        const newCards = [...currentCards];
        newCards[firstIndex].isFlipped = false;
        newCards[secondIndex].isFlipped = false;
        setCards(newCards);
        setFlippedCards([]);
        setIsProcessing(false);
      }, 800);
    }
  };

  const handleGameOver = (win: boolean) => {
    setIsGameOver(true);
    setGameResult(win ? 'WIN' : 'LOSE');

    if (win && user) {
        // Calculate final score logic
        // Time Attack bonus: Remaining time * 10
        let finalScore = score;
        if (mode === 'TIME_ATTACK') {
            finalScore += (timer * 10);
        }

        const newEntry: LeaderboardEntry = {
            username: user.username,
            avatar: user.avatarId,
            score: finalScore,
            timeFormatted: mode === 'TIME_ATTACK' ? formatTime(TIME_LIMIT - timer) : formatTime(timer),
            timestamp: Date.now(),
            mode: mode
        };

        const storedData = localStorage.getItem('mm_leaderboard');
        const data: LeaderboardEntry[] = storedData ? JSON.parse(storedData) : [];
        data.push(newEntry);
        localStorage.setItem('mm_leaderboard', JSON.stringify(data));
    }
  };

  const finishGame = () => {
    onGameFinish();
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto">
      
      {/* Mode Badge */}
      <div className="mb-2">
         <span className={`text-xs font-black uppercase px-3 py-1 rounded-full border-2 ${mode === 'TIME_ATTACK' ? 'bg-red-100 dark:bg-red-900/50 border-red-500 text-red-600 dark:text-red-300' : 'bg-blue-100 dark:bg-blue-900/50 border-blue-500 text-blue-600 dark:text-blue-300'}`}>
            {mode === 'TIME_ATTACK' ? t.modeTimeAttack : t.modeClassic}
         </span>
      </div>

      {/* Header / Scoreboard */}
      <div className="flex justify-between w-full mb-8 bg-white dark:bg-[#252836] p-4 rounded-2xl shadow-[0_6px_0_rgba(0,0,0,0.1)] dark:shadow-[0_6px_0_rgba(0,0,0,0.2)] border-2 border-gray-200 dark:border-[#363a4d] items-end hover:border-gray-400 dark:hover:border-gray-600 transition-colors">
        <div className="flex flex-col items-center w-1/3">
          <span className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider">{t.gameMoves}</span>
          <span className="text-gray-800 dark:text-white text-xl font-black">{moves}</span>
        </div>
        
        <div className="flex flex-col items-center w-1/3">
             <div className={`px-3 py-1 rounded-lg mb-1 ${mode === 'TIME_ATTACK' && timer <= 10 ? 'bg-red-500 animate-pulse text-white' : 'bg-gray-100 dark:bg-[#1a1b26]'}`}>
                <span className={`font-mono font-bold ${mode === 'TIME_ATTACK' && timer <= 10 ? 'text-white' : 'text-yellow-600 dark:text-yellow-400'}`}>
                    {formatTime(timer)}
                </span>
             </div>
             <button 
                onClick={initializeGame}
                className="bg-yellow-400 hover:bg-yellow-300 text-yellow-900 rounded-lg px-3 py-1 font-bold shadow-[0_3px_0_rgba(180,83,9,0.3)] block-btn text-xs"
                >
                🔁
            </button>
        </div>

        <div className="flex flex-col items-center w-1/3">
          <span className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider">{t.gameScore}</span>
          <span className="text-green-600 dark:text-green-400 text-xl font-black">{score}</span>
        </div>
      </div>

      {/* Game Grid */}
      <div className="grid grid-cols-4 gap-3 w-full">
        {cards.map((card, index) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(index)}
            className={`aspect-square relative cursor-pointer perspective-1000 group`}
          >
            <div className={`w-full h-full game-card duration-300 ${card.isFlipped || card.isMatched ? 'flipped' : ''}`}>
              
              {/* Back (Dark Block) */}
              <div className="absolute inset-0 backface-hidden">
                <div className={`w-full h-full bg-gray-200 dark:bg-[#303446] rounded-xl shadow-[0_6px_0_rgba(0,0,0,0.1)] dark:shadow-[0_6px_0_#1e212e] border-t-4 border-gray-300 dark:border-[#41465e] flex items-center justify-center transition-all group-hover:-translate-y-1 group-hover:bg-gray-300 dark:group-hover:bg-[#3d4257]`}>
                   <span className="text-2xl opacity-20 select-none text-gray-500 dark:text-white">?</span>
                </div>
              </div>

              {/* Front (Colored Block) */}
              <div className="absolute inset-0 rotate-y-180 backface-hidden">
                <div className={`w-full h-full ${card.theme.color} rounded-xl shadow-[0_6px_0_rgba(0,0,0,0.25)] border-t-4 border-white/20 flex items-center justify-center animate-popIn`}>
                  <span className="text-4xl select-none drop-shadow-md text-white">
                    {card.content}
                  </span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Game Over Modal */}
      {isGameOver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-[#252836] p-8 rounded-3xl border-4 border-gray-200 dark:border-[#363a4d] shadow-2xl text-center max-w-sm mx-4 transform animate-popIn">
            <div className="text-6xl mb-4 animate-bounce">
                {gameResult === 'WIN' ? '🏆' : '💀'}
            </div>
            <h2 className="text-3xl font-black text-gray-800 dark:text-white mb-2">
                {gameResult === 'WIN' ? t.complete : t.gameOver}
            </h2>
            {gameResult === 'LOSE' && mode === 'TIME_ATTACK' && (
                 <p className="text-red-500 dark:text-red-400 font-bold mb-4">{t.timeUp}</p>
            )}
            
            <div className="space-y-2 mt-4 bg-gray-100 dark:bg-[#1a1b26] p-4 rounded-xl">
                <p className="text-green-600 dark:text-green-400 text-2xl font-black">{score + (gameResult === 'WIN' ? 100 : 0)} PTS</p>
                <p className="text-gray-500 dark:text-gray-400 font-mono text-lg">{mode === 'TIME_ATTACK' ? '---' : formatTime(timer)}</p>
            </div>

            <div className="mt-8 flex gap-3">
                 <button 
                    onClick={onRestart}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-yellow-900 font-black py-3 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.2)] block-btn"
                 >
                    {t.playAgain}
                 </button>
                 <button 
                    onClick={finishGame}
                    className="flex-1 bg-gray-200 dark:bg-[#363a4d] hover:bg-gray-300 dark:hover:bg-[#4a4f63] text-gray-800 dark:text-white font-black py-3 rounded-xl shadow-[0_4px_0_rgba(0,0,0,0.2)] block-btn"
                 >
                    {t.menuPlay}
                 </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Game;