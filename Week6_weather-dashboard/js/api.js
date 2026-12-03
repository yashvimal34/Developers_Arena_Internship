/*
 * OpenWeatherMap API module.
 * 1. Create a free API key at https://openweathermap.org/api
 * 2. Paste it into API_KEY below.
 */
const API_KEY = "83403c002c768739695e7857d0a825d3";
const API_BASE = "https://api.openweathermap.org/data/2.5/";

async function requestWeather(endpoint, params) {
  if (!API_KEY || API_KEY === "YOUR_OPENWEATHERMAP_API_KEY") {
    throw new Error("Add your OpenWeatherMap API key in js/api.js before searching for weather.");
  }

  const query = new URLSearchParams({ ...params, appid: API_KEY });
  const response = await fetch(`${API_BASE}${endpoint}?${query}`);

  if (!response.ok) {
    let message = "Unable to fetch weather data. Please try again.";
    try {
      const errorData = await response.json();
      if (response.status === 404) message = "City not found. Check the spelling and try again.";
      else if (response.status === 401) message = "Your API key is invalid or not active yet. Check js/api.js.";
      else if (errorData.message) message = errorData.message;
    } catch (_) {
      // Keep the friendly fallback message.
    }
    throw new Error(message);
  }

  return response.json();
}

async function getCurrentWeather(city, units = "metric") {
  return requestWeather("weather", { q: city, units });
}

async function getForecast(city, units = "metric") {
  return requestWeather("forecast", { q: city, units });
}

async function getWeatherByCoordinates(latitude, longitude, units = "metric") {
  const params = { lat: latitude, lon: longitude, units };
  const [current, forecast] = await Promise.all([
    requestWeather("weather", params),
    requestWeather("forecast", params)
  ]);
  return { current, forecast };
}
