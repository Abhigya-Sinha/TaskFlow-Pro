import React from "react";

const WEATHER_CODE_MAP = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Depositing rime fog",
  51: "Light drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  80: "Rain showers",
  95: "Thunderstorm",
};

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const condition =
    WEATHER_CODE_MAP[weather.weathercode] || `Code ${weather.weathercode}`;

  return (
    <article className="weather-card" aria-live="polite">
      <header className="weather-card__header">
        <div>
          <h2 className="weather-card__location">{weather.location}</h2>
          <p className="weather-card__meta">
            Updated: {weather.time} &bull; ({weather.coordinates.latitude.toFixed(2)},{" "}
            {weather.coordinates.longitude.toFixed(2)})
          </p>
        </div>
        <span className="weather-badge">{condition}</span>
      </header>

      <div className="weather-metrics">
        <div className="metric-box">
          <span className="metric-label">Temperature</span>
          <strong className="metric-value">{weather.temperature} &deg;C</strong>
        </div>
        <div className="metric-box">
          <span className="metric-label">Wind Speed</span>
          <strong className="metric-value">{weather.windspeed} km/h</strong>
        </div>
        <div className="metric-box">
          <span className="metric-label">Wind Direction</span>
          <strong className="metric-value">{weather.winddirection}&deg;</strong>
        </div>
      </div>
    </article>
  );
}
