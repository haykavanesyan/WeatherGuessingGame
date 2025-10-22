import React from "react";
import { GameContainerProps } from "./GameContainer";

interface GuessFormProps extends Pick<GameContainerProps, 'city' | 'guess' | 'setGuess' | 'handleSubmit' | 'isLoading'> {}

const GuessForm: React.FC<GuessFormProps> = ({
  city,
  guess,
  setGuess,
  handleSubmit,
  isLoading,
}) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold text-center text-gray-800">
        Guess the temperature in
      </h2>
      <h3 className="text-3xl font-bold text-center text-blue-600">{city}</h3>

      <input
        type="number"
        placeholder="Your guess in °C"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        className="p-3 text-center border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none placeholder:text-gray-500"
      />

      <button
        onClick={handleSubmit}
        disabled={isLoading || !guess}
        className="text-lg py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-70"
      >
        {isLoading ? "Checking..." : "Submit"}
      </button>
    </div>
  );
};

export default GuessForm;
