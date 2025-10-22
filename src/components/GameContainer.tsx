import React from "react";
import GuessForm from "./GuessForm";
import GameResult from "./GameResult";

export interface GameContainerProps {
  isGameOver: boolean;
  correctCount: number;
  city: string;
  guess: string;
  showInputError: boolean;
  setGuess: (val: string) => void;
  handleSubmit: () => void;
  handleRestart: () => void;
  isLoading: boolean;
}

const GameContainer: React.FC<GameContainerProps> = ({
  city,
  guess,
  isLoading,
  isGameOver,
  correctCount,
  showInputError,
  setGuess,
  handleSubmit,
  handleRestart,
}) => {
  return (
    <div className="w-full max-w-md p-6 shadow-2xl rounded-2xl bg-white/80 backdrop-blur-md">
      {!isGameOver ? (
        <GuessForm
          city={city}
          guess={guess}
          isLoading={isLoading}
          showInputError={showInputError}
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
