/* Main application logic: search, display, favorites and preferences. */
const elements = {
  searchForm: document.getElementById("searchForm"),
  cityInput: document.getElementById("cityInput"),
  status: document.getElementById("statusMessage"),
  cityName: document.getElementById("cityName"),
  currentDate: document.getElementById("currentDate"),
  currentTemp: document.getElementById("currentTemp"),
  currentDescription: document.getElementById("currentDescription"),
  feelsLike: document.getElementById("feelsLike"),
  currentIcon: document.getElementById("currentIcon"),
  humidity: document.getElementById("humidity"),
  wind: document.getElementById("wind"),
  pressure: document.getElementById("pressure"),
  visibility: document.getElementById("visibility"),
  forecastList: document.getElementById("forecastList"),
  favoritesList: document.getElementById("favoritesList"),
  favoriteButton: document.getElementById("favoriteButton"),
  unitToggle: document.getElementById("unitToggle"),
  locationButton: document.getElementById("locationButton")
};

let currentWeather = null;
let currentForecast = null;
let unit = Storage.getUnit() === "imperial" ? "imperial" : "metric";
let currentCity = "";

const temperatureUnit = () => unit === "metric" ? "°C" : "°F";
const windUnit = () => unit === "metric" ? "m/s" : "mph";

function showStatus(message, type = "") {
  elements.status.textContent = message;
  elements.status.className = `status-message ${type}`.trim();
}

function weatherEmoji(condition) {
  const main = (condition || "").toLowerCase();
  if (main.includes("thunder")) return "⛈️";
  if (main.includes("drizzle")) return "🌦️";
  if (main.includes("rain")) return "🌧️";
  if (main.includes("snow")) return "❄️";
  if (main.includes("clear")) return "☀️";
  if (main.includes("cloud")) return "☁️";
  if (main.includes("mist") || main.includes("fog") || main.includes("haze")) return "🌫️";
  return "🌤️";
}

function formatTemperature(value) {
  return `${Math.round(value)}°`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long" }).format(date);
}

function setLoading(isLoading) {
  const button = elements.searchForm.querySelector("button");
  button.disabled = isLoading;
  button.textContent = isLoading ? "Loading..." : "Search";
  elements.cityInput.disabled = isLoading;
}

async function searchCity(city) {
  const cleanCity = city.trim();
  if (!cleanCity) {
    showStatus("Please enter a city name.", "error");
    return;
  }

  setLoading(true);
  showStatus(`Getting the latest weather for ${cleanCity}...`);
  try {
    const [current, forecast] = await Promise.all([
      getCurrentWeather(cleanCity, unit),
      getForecast(cleanCity, unit)
    ]);
    currentWeather = current;
    currentForecast = forecast;
    currentCity = current.name;
    renderWeather(current, forecast);
    Storage.saveLastCity(current.name);
    showStatus(`Weather updated for ${current.name}.`, "success");
  } catch (error) {
    showStatus(error.message || "Something went wrong. Please try again.", "error");
  } finally {
    setLoading(false);
  }
}

function renderWeather(current, forecast) {
  elements.cityName.textContent = `${current.name}, ${current.sys.country}`;
  elements.currentDate.textContent = formatDate(new Date());
  elements.currentTemp.innerHTML = `${Math.round(current.main.temp)}<span>${temperatureUnit()}</span>`;
  elements.currentDescription.textContent = current.weather[0].description;
  elements.feelsLike.textContent = `Feels like ${formatTemperature(current.main.feels_like)}${temperatureUnit()}`;
  elements.currentIcon.textContent = weatherEmoji(current.weather[0].main);
  elements.humidity.textContent = `${current.main.humidity}%`;
  elements.wind.textContent = `${Math.round(current.wind.speed * 10) / 10} ${windUnit()}`;
  elements.pressure.textContent = `${current.main.pressure} hPa`;
  elements.visibility.textContent = `${(current.visibility / 1000).toFixed(1)} km`;
  elements.favoriteButton.disabled = false;
  updateFavoriteButton();
  renderForecast(forecast);
}

function renderForecast(forecast) {
  // OpenWeatherMap returns data in three-hour intervals. Pick the entry closest to noon for each day.
  const byDay = new Map();
  forecast.list.forEach(item => {
    const date = new Date(item.dt * 1000);
    const key = date.toLocaleDateString();
    const hour = date.getHours();
    const score = Math.abs(hour - 12);
    if (!byDay.has(key) || score < byDay.get(key).score) {
      byDay.set(key, { item, date, score });
    }
  });

  const days = Array.from(byDay.values()).slice(0, 5);
  elements.forecastList.innerHTML = days.map(({ item, date }) => `
    <div class="forecast-day">
      <div class="day">${date.toLocaleDateString(undefined, { weekday: "short" })}</div>
      <span class="forecast-icon" aria-hidden="true">${weatherEmoji(item.weather[0].main)}</span>
      <div class="forecast-description">${item.weather[0].description}</div>
      <div class="forecast-temps">
        <span>${formatTemperature(item.main.temp_max)}${temperatureUnit()}</span>
        <span>${formatTemperature(item.main.temp_min)}${temperatureUnit()}</span>
      </div>
    </div>
  `).join("");
}

function updateFavoriteButton() {
  if (!currentCity) return;
  const favorites = Storage.getFavorites();
  const saved = favorites.some(city => city.toLowerCase() === currentCity.toLowerCase());
  elements.favoriteButton.textContent = saved ? "★ Saved city" : "☆ Save this city";
}

function renderFavorites() {
  const favorites = Storage.getFavorites();
  if (!favorites.length) {
    elements.favoritesList.innerHTML = '<p class="empty-state">Your saved cities will appear here.</p>';
    return;
  }

  elements.favoritesList.innerHTML = favorites.map(city => `
    <div class="favorite-item">
      <button class="favorite-city" type="button" data-city="${escapeHTML(city)}">${escapeHTML(city)}</button>
      <button class="remove-favorite" type="button" data-remove="${escapeHTML(city)}" aria-label="Remove ${escapeHTML(city)}">×</button>
    </div>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function toggleFavorite() {
  if (!currentCity) return;
  let favorites = Storage.getFavorites();
  const exists = favorites.some(city => city.toLowerCase() === currentCity.toLowerCase());
  favorites = exists
    ? favorites.filter(city => city.toLowerCase() !== currentCity.toLowerCase())
    : [...favorites, currentCity];
  Storage.saveFavorites(favorites);
  renderFavorites();
  updateFavoriteButton();
}

async function changeUnit() {
  unit = unit === "metric" ? "imperial" : "metric";
  Storage.saveUnit(unit);
  elements.unitToggle.textContent = unit === "metric" ? "°C" : "°F";
  if (currentCity) await searchCity(currentCity);
}

function useMyLocation() {
  if (!navigator.geolocation) {
    showStatus("Geolocation is not supported by this browser.", "error");
    return;
  }
  showStatus("Finding your location...");
  navigator.geolocation.getCurrentPosition(async position => {
    setLoading(true);
    try {
      const { latitude, longitude } = position.coords;
      const data = await getWeatherByCoordinates(latitude, longitude, unit);
      currentWeather = data.current;
      currentForecast = data.forecast;
      currentCity = data.current.name;
      renderWeather(data.current, data.forecast);
      Storage.saveLastCity(currentCity);
      showStatus(`Weather updated for your location: ${currentCity}.`, "success");
    } catch (error) {
      showStatus(error.message, "error");
    } finally {
      setLoading(false);
    }
  }, () => showStatus("Location permission was denied or your location is unavailable.", "error"), {
    enableHighAccuracy: false,
    timeout: 10000
  });
}

elements.searchForm.addEventListener("submit", event => {
  event.preventDefault();
  searchCity(elements.cityInput.value);
});
elements.favoriteButton.addEventListener("click", toggleFavorite);
elements.unitToggle.addEventListener("click", changeUnit);
elements.locationButton.addEventListener("click", useMyLocation);

elements.favoritesList.addEventListener("click", event => {
  const cityButton = event.target.closest("[data-city]");
  const removeButton = event.target.closest("[data-remove]");
  if (cityButton) {
    elements.cityInput.value = cityButton.dataset.city;
    searchCity(cityButton.dataset.city);
  }
  if (removeButton) {
    const city = removeButton.dataset.remove;
    Storage.saveFavorites(Storage.getFavorites().filter(item => item !== city));
    renderFavorites();
    updateFavoriteButton();
  }
});

// Restore saved preferences and the last searched city on startup.
elements.unitToggle.textContent = unit === "metric" ? "°C" : "°F";
renderFavorites();
const lastCity = Storage.getLastCity();
if (lastCity) {
  elements.cityInput.value = lastCity;
  searchCity(lastCity);
}
