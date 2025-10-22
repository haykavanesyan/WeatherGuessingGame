import React from "react";
import GuessForm from "./GuessForm";
import GameResult from "./GameResult";

export interface GameContainerProps {
  isGameOver: boolean;
  correctCount: number;
  city: string;
  guess: string;
  setGuess: (val: string) => void;
  handleSubmit: () => void;
  handleRestart: () => void;
  isLoading: boolean;
}

const GameContainer: React.FC<GameContainerProps> = ({
  isGameOver,
  correctCount,
  city,
  guess,
  setGuess,
  handleSubmit,
  handleRestart,
  isLoading,
}) => {
  return (
    <div className="w-full max-w-md p-6 shadow-2xl rounded-2xl bg-white/80 backdrop-blur-md">
      {!isGameOver ? (
        <GuessForm
          city={city}
          guess={guess}
          isLoading={isLoading}
          setGuess={setGuess}
          handleSubmit={handleSubmit}
        />
      ) : (
        <GameResult correctCount={correctCount} handleRestart={handleRestart} />
      )}
    </div>
  );
};

export default GameContainer;
