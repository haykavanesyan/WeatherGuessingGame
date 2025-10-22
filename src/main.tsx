import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import WeatherGuessingGame from "./WeatherGuessingGame";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WeatherGuessingGame />
  </StrictMode>,
);
