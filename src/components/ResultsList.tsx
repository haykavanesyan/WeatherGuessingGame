import React from "react";
import { Result } from "../WeatherGuessingGame";

interface ResultsListProps {
    results: Result[];
}

const resultCard = (result: Result) => {
    return (
        <div
            key={`${result.city}`}
            className={`p-4 mb-2 rounded-xl shadow-md ${result.correct ? "bg-green-100" : "bg-red-100"
                }`}
        >
            <p className="text-gray-800 font-medium">
                {result.city}: You guessed {result.guess}°C
            </p>
            <p className="text-sm text-gray-600">
                Actual: {result.actual.toFixed(1)}°C
            </p>
        </div>
    )
}

const ResultsList: React.FC<ResultsListProps> = ({ results }) => (
    <div className="w-full max-w-md mt-6">
        {results.map((result) => (
            resultCard(result)
        ))}
    </div>
);

export default ResultsList;
