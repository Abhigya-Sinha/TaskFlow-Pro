const GEO_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_API_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Resolves a city name into geographic coordinates and returns current weather.
 * @param {string} cityName
 * @param {AbortSignal} signal
 */
export async function getWeatherByCity(cityName, signal) {
  const trimmedCity = cityName.trim();
  if (!trimmedCity) {
    throw new Error("Please enter a valid city name.");
  }

  const geoEndpoint = `${GEO_API_URL}?name=${encodeURIComponent(
    trimmedCity
  )}&count=1&format=json`;

  const geoResponse = await fetch(geoEndpoint, { signal });
  if (!geoResponse.ok) {
    throw new Error(`Geocoding request failed (HTTP ${geoResponse.status}).`);
  }

  const geoData = await geoResponse.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error(`No location found matching "${trimmedCity}".`);
  }

  const { latitude, longitude, name, country, admin1 } = geoData.results[0];

  const forecastEndpoint = `${FORECAST_API_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`;
  const forecastResponse = await fetch(forecastEndpoint, { signal });

  if (!forecastResponse.ok) {
    throw new Error(`Forecast request failed (HTTP ${forecastResponse.status}).`);
  }

  const forecastData = await forecastResponse.json();
  const current = forecastData.current_weather;

  if (!current) {
    throw new Error("Current weather data unavailable.");
  }

  const regionLabel = [name, admin1, country].filter(Boolean).join(", ");

  return {
    location: regionLabel,
    coordinates: { latitude, longitude },
    temperature: current.temperature,
    windspeed: current.windspeed,
    winddirection: current.winddirection,
    weathercode: current.weathercode,
    time: current.time,
  };
}
