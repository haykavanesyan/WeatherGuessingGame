import React from "react";
import { GameContainerProps } from "./GameContainer";

interface GuessFormProps
  extends Pick<
    GameContainerProps,
    | "city"
    | "guess"
    | "setGuess"
    | "showInputError"
    | "handleSubmit"
    | "isLoading"
  > {}

const GuessForm: React.FC<GuessFormProps> = ({
  city,
  guess,
  isLoading,
  showInputError,
  setGuess,
  handleSubmit,
}) => {
  const inputId = "temperature-guess";
  const errorId = "temperature-error";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
      className="flex flex-col gap-4"
      aria-labelledby="guess-heading"
    >
      <h2
        id="guess-heading"
        className="text-2xl font-semibold text-center text-gray-800"
      >
        Guess the temperature in
      </h2>
      <h3 className="text-3xl font-bold text-center text-blue-600">{city}</h3>

      <label
        htmlFor={inputId}
        className="text-sm font-medium text-gray-700 sr-only"
      >
        Temperature guess in Celsius
      </label>

      <input
        id={inputId}
        type="number"
        inputMode="numeric"
        placeholder="Your guess in °C"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        aria-invalid={showInputError}
        aria-describedby={showInputError ? errorId : undefined}
        className="p-3 text-center border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none placeholder:text-gray-500"
      />

      {showInputError && (
        <p id={errorId} className="text-red-600 text-sm mt-1">
          Please enter numbers only.
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading || !guess || showInputError}
        aria-busy={isLoading}
        className="text-lg py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
      >
        {isLoading ? "Checking..." : "Submit"}
      </button>
    </form>
  );
};

export default GuessForm;
