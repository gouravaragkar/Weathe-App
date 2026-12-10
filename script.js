const form = document.getElementById("weather-form");
const submitBtn = document.getElementById("submit-btn");
const resultCard = document.getElementById("result-card");
const messageEl = document.getElementById("message");

const locationEl = document.getElementById("location");
const conditionEl = document.getElementById("condition");
const temperatureEl = document.getElementById("temperature");
const detailsEl = document.getElementById("details");

function showMessage(text) {
  messageEl.textContent = text;
  messageEl.hidden = false;
}

function hideMessage() {
  messageEl.hidden = true;
  messageEl.textContent = "";
}

function setLoading(isLoading) {
  submitBtn.disabled = isLoading;
  submitBtn.textContent = isLoading ? "Loading..." : "Get Weather";
}

function detail(label, value) {
  return `<div class="detail"><div class="label">${label}</div><div class="value">${value}</div></div>`;
}

async function fetchWeather(apiKey, city, country) {
  const query = encodeURIComponent(`${city},${country}`);
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${encodeURIComponent(
    apiKey
  )}&units=metric`;

  const response = await fetch(url);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const apiMessage = data && data.message ? data.message : "";
    if (response.status === 401) {
      throw new Error("Invalid API key. Please check your OpenWeatherMap API key.");
    }
    if (response.status === 404) {
      throw new Error("Location not found. Please check the city and country.");
    }
    throw new Error(apiMessage || `Request failed (status ${response.status}).`);
  }

  return data;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideMessage();
  resultCard.hidden = true;

  const apiKey = document.getElementById("api-key").value.trim();
  const city = document.getElementById("city").value.trim();
  const country = document.getElementById("country").value.trim();

  if (!apiKey || !city || !country) {
    showMessage("Please fill in all fields.");
    return;
  }

  setLoading(true);
  try {
    const data = await fetchWeather(apiKey, city, country);

    locationEl.textContent = `${data.name}, ${data.sys.country}`;
    conditionEl.textContent = data.weather && data.weather[0]
      ? data.weather[0].description
      : "—";
    temperatureEl.textContent = Math.round(data.main.temp);

    const wind = data.wind && typeof data.wind.speed === "number"
      ? `${data.wind.speed} m/s`
      : "—";
    const humidity = data.main && typeof data.main.humidity === "number"
      ? `${data.main.humidity}%`
      : "—";
    const feelsLike = data.main && typeof data.main.feels_like === "number"
      ? `${Math.round(data.main.feels_like)}°C`
      : "—";
    const pressure = data.main && typeof data.main.pressure === "number"
      ? `${data.main.pressure} hPa`
      : "—";
    const visibility = typeof data.visibility === "number"
      ? `${(data.visibility / 1000).toFixed(1)} km`
      : "—";

    detailsEl.innerHTML = [
      detail("Feels like", feelsLike),
      detail("Humidity", humidity),
      detail("Wind", wind),
      detail("Pressure", pressure),
      detail("Visibility", visibility),
      detail("Condition", data.weather && data.weather[0] ? data.weather[0].main : "—"),
    ].join("");

    resultCard.hidden = false;
  } catch (error) {
    showMessage(error && error.message ? error.message : "Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
});
