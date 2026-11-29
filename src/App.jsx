import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { getWeatherByCity } from "./services/weatherService";
import "./styles/dashboard.css";

export default function App() {
  const [city, setCity] = useState("Bhopal");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const abortController = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");
      try {
        const data = await getWeatherByCity(city, abortController.signal);
        setWeather(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setWeather(null);
          setError(err.message || "Failed to fetch weather data.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
    return () => abortController.abort();
  }, [city]);

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Weather &amp; Conditions Dashboard</h1>
        <p>Real-time weather lookup built with React, Fetch API, and responsive CSS3.</p>
      </header>

      <SearchBar onSearch={setCity} disabled={loading} />

      {loading && (
        <div className="status-banner" role="status">
          Fetching latest forecast...
        </div>
      )}

      {!loading && error && (
        <div className="status-banner status-banner--error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && <WeatherCard weather={weather} />}
    </main>
  );
}
