import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // eslint-disable-next-line no-loop-func
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const directionRef = useRef(INITIAL_DIRECTION);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  // Initialize food
  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
    gameContainerRef.current?.focus();
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Prevent default scrolling for arrow keys and space
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === ' ' && !gameOver) {
      setIsPaused(p => !p);
      return;
    }

    if (gameOver || isPaused) return;

    const currentDir = directionRef.current;
    let newDir = currentDir;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (currentDir.y !== 1) newDir = { x: 0, y: -1 };
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (currentDir.y !== -1) newDir = { x: 0, y: 1 };
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (currentDir.x !== 1) newDir = { x: -1, y: 0 };
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (currentDir.x !== -1) newDir = { x: 1, y: 0 };
        break;
    }

    directionRef.current = newDir;
    setDirection(newDir);
  }, [gameOver, isPaused]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y
        };

        // Check wall collision
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    // Speed increases slightly as score goes up
    const currentSpeed = Math.max(50, BASE_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, currentSpeed);

    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, score, highScore]);

  return (
    <div 
      className="flex flex-col items-center outline-none" 
      tabIndex={0} 
      ref={gameContainerRef}
    >
      {/* Score Board */}
      <div className="flex justify-between w-full max-w-[400px] mb-4 px-2">
        <div className="flex flex-col">
          <span className="text-emerald-500/70 text-xs font-mono uppercase tracking-wider">Score</span>
          <span className="text-emerald-400 text-3xl font-black font-mono drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-cyan-500/70 text-xs font-mono uppercase tracking-wider">High Score</span>
          <span className="text-cyan-400 text-3xl font-black font-mono drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">{highScore}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative bg-black/80 border-2 border-emerald-500/50 rounded-lg shadow-[0_0_30px_rgba(52,211,153,0.2)] overflow-hidden backdrop-blur-sm">
        {/* Grid overlay for aesthetic */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        ></div>

        <div 
          className="relative"
          style={{
            width: GRID_SIZE * 20,
            height: GRID_SIZE * 20,
          }}
        >
          {/* Food */}
          <div 
            className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_10px_rgba(217,70,239,0.9)] animate-pulse"
            style={{
              width: 20,
              height: 20,
              left: food.x * 20,
              top: food.y * 20,
              transform: 'scale(0.8)'
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div 
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute rounded-sm ${isHead ? 'bg-emerald-300 z-10' : 'bg-emerald-500/80'} shadow-[0_0_8px_rgba(52,211,153,0.6)]`}
                style={{
                  width: 20,
                  height: 20,
                  left: segment.x * 20,
                  top: segment.y * 20,
                  transform: isHead ? 'scale(1)' : 'scale(0.9)'
                }}
              >
                {isHead && (
                  <div className="w-full h-full relative">
                    {/* Simple eyes for the snake head based on direction */}
                    <div className={`absolute w-1 h-1 bg-black rounded-full ${directionRef.current.x === 1 ? 'right-1 top-1' : directionRef.current.x === -1 ? 'left-1 top-1' : directionRef.current.y === 1 ? 'bottom-1 right-1' : 'top-1 right-1'}`}></div>
                    <div className={`absolute w-1 h-1 bg-black rounded-full ${directionRef.current.x === 1 ? 'right-1 bottom-1' : directionRef.current.x === -1 ? 'left-1 bottom-1' : directionRef.current.y === 1 ? 'bottom-1 left-1' : 'top-1 left-1'}`}></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
            <h2 
              className="text-6xl font-black font-mono text-red-500 mb-4 drop-shadow-[0_0_15px_rgba(239,68,68,0.9)] uppercase tracking-widest glitch-text"
              data-text="AAYE SHER"
            >
              AAYE SHER
            </h2>
            <p className="text-emerald-400 font-mono mb-6">Final Score: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 bg-transparent border-2 border-emerald-500 text-emerald-400 font-bold uppercase tracking-wider rounded hover:bg-emerald-500 hover:text-black transition-all shadow-[0_0_15px_rgba(52,211,153,0.4)] hover:shadow-[0_0_25px_rgba(52,211,153,0.8)]"
            >
              Play Again
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 backdrop-blur-sm">
            <h2 className="text-3xl font-black text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] uppercase tracking-widest animate-pulse">Paused</h2>
          </div>
        )}
      </div>
    </div>
  );
}
