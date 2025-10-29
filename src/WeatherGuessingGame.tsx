import React, { useCallback, useMemo, useState } from "react";
import GameContainer from "./components/GameContainer";
import ResultsList from "./components/ResultsList";

export interface Result {
  city: string;
  guess: number;
  actual: number;
  correct: boolean;
}

const OPEN_WEATHER_MAP_URL = "https://api.openweathermap.org/data/2.5/weather";

const CITIES = [
  "Yerevan, Armenia",
  "Haifa, Israel",
  "New York, US",
  "London, UK",
  "Paris, France",
];

const WeatherGuessingGame = () => {
  const [currentCityIndex, setCurrentCityIndex] = useState<number>(0);
  const [guess, setGuess] = useState<string>("");
  const [results, setResults] = useState<Result[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const city = useMemo(() => CITIES[currentCityIndex], [currentCityIndex]);
  const correctCount = useMemo(
    () => results.filter((result) => result.correct).length,
    [results],
  );
  const isGameOver = useMemo(
    () => currentCityIndex >= CITIES.length,
    [currentCityIndex],
  );
  const showInputError = useMemo(
    () => !(guess === "" || /^[0-9]+$/.test(guess)),
    [guess],
  );

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `${OPEN_WEATHER_MAP_URL}?q=${city.split(",")[0]}&units=metric&appid=${import.meta.env.VITE_API_KEY}`,
      );
      const data = await response.json();
      const actualTemp = data.main?.temp;

      const diff = Math.abs(actualTemp - Number(guess));
      const correct = diff <= 5;

      const result: Result = {
        city,
        guess: Number(guess),
        actual: actualTemp,
        correct,
      };

      setResults((prev) => [...prev, result]);
      setGuess("");
      setCurrentCityIndex((prev) => prev + 1);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [city, guess]);

  const handleRestart = useCallback(() => {
    setGuess("");
    setResults([]);
    setCurrentCityIndex(0);
  }, []);

  return (
    <div className="flex w-full flex-col items-center md:justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 to-blue-200">
      <GameContainer
        city={city}
        guess={guess}
        isLoading={isLoading}
        isGameOver={isGameOver}
        correctCount={correctCount}
        showInputError={showInputError}
        setGuess={setGuess}
        handleSubmit={handleSubmit}
        handleRestart={handleRestart}
      />
      <ResultsList results={results} />
    </div>
  );
};

export default WeatherGuessingGame;
