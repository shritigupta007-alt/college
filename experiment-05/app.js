const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const statusMsg = document.getElementById("status-msg");
const weatherResult = document.getElementById("weather-result");

const locationNameEl = document.getElementById("location-name");
const conditionTextEl = document.getElementById("condition-text");
const currentTempEl = document.getElementById("current-temp");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");
const forecastGridEl = document.getElementById("forecast-grid");

const WMO_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  95: "Thunderstorm",
};

function describeCode(code) {
  return WMO_CODES[code] || "Variable conditions";
}

async function fetchWeatherByCity(city) {
  statusMsg.textContent = "Fetching live weather data...";
  statusMsg.style.color = "#0369a1";
  searchBtn.disabled = true;

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error("Geocoding request failed.");
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`No matching city found for "${city}".`);
    }

    const place = geoData.results[0];
    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;

    const weatherRes = await fetch(forecastUrl);
    if (!weatherRes.ok) throw new Error("Weather forecast request failed.");
    const weatherData = await weatherRes.json();

    renderWeather(place, weatherData);
    statusMsg.textContent = "";
  } catch (err) {
    weatherResult.classList.add("hidden");
    statusMsg.style.color = "#dc2626";
    statusMsg.textContent = err.message || "Unable to fetch weather data.";
  } finally {
    searchBtn.disabled = false;
  }
}

function renderWeather(place, data) {
  const { current, daily } = data;
  locationNameEl.textContent = `${place.name}${place.country ? `, ${place.country}` : ""}`;
  conditionTextEl.textContent = describeCode(current.weather_code);
  currentTempEl.textContent = `${Math.round(current.temperature_2m)}°C`;
  feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°C`;
  humidityEl.textContent = `${current.relative_humidity_2m}%`;
  windSpeedEl.textContent = `${current.wind_speed_10m} km/h`;

  forecastGridEl.innerHTML = "";
  daily.time.forEach((dateStr, idx) => {
    const card = document.createElement("div");
    card.className = "forecast-day";
    const label = new Date(dateStr + "T00:00:00").toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    card.innerHTML = `
      <div class="day-name">${label}</div>
      <div>${describeCode(daily.weather_code[idx])}</div>
      <div><strong>${Math.round(daily.temperature_2m_max[idx])}°</strong> / ${Math.round(daily.temperature_2m_min[idx])}°</div>
    `;
    forecastGridEl.appendChild(card);
  });

  weatherResult.classList.remove("hidden");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) fetchWeatherByCity(city);
});
