import React from "react";
import { GameContainerProps } from "./GameContainer";

interface GameResultProps
  extends Pick<GameContainerProps, "correctCount" | "handleRestart"> {}

const GameResult: React.FC<GameResultProps> = ({
  correctCount,
  handleRestart,
}) => (
  <div className="text-center">
    <h2 className="text-3xl font-semibold mb-4">
      {correctCount >= 3 ? "🎉 You Win!" : "😞 You Lost!"}
    </h2>
    <p className="text-gray-600 mb-4">
      You got {correctCount} out of 5 correct.
    </p>
    <button
      onClick={handleRestart}
      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl"
    >
      Play Again
    </button>
  </div>
);

export default GameResult;
