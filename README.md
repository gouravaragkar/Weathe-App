# Weatherly

A simple, responsive weather web application built with HTML, CSS, and JavaScript. It fetches live weather data from the [OpenWeatherMap API](https://openweathermap.org/api).

## Features

- Enter a city and country to get current weather.
- API key is provided by the user through the UI (never hard-coded).
- Displays location, temperature, condition, and additional details (feels like, humidity, wind, pressure, visibility).
- Clean, modern, minimalist and responsive interface.
- Friendly error messages for invalid API keys, unknown locations, and failed requests.

## Project Structure

```
WeatherApp/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

No build step or dependencies are required.

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Open `index.html` in any modern web browser (double-click it, or serve it locally).

### Optional: serve locally

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Usage

1. Paste your OpenWeatherMap API key into the "API Key" field.
2. Enter a city (e.g. `London`) and country code (e.g. `GB`).
3. Click **Get Weather**.

## Notes

- Country should be provided as a 2-letter ISO code (e.g. `US`, `GB`, `IN`).
- The API key is only used in the browser to call OpenWeatherMap directly.
