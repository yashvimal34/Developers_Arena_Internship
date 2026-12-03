# Weather Dashboard Application

A responsive weather dashboard built with HTML, CSS and vanilla JavaScript. It uses the OpenWeatherMap REST API to show current weather and a five-day forecast. User preferences are stored in the browser's Local Storage.

## Project structure

```text
weather-dashboard/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── api.js
│   └── storage.js
├── README.md
└── screenshots/
```

## Features

- Search weather by city name
- Current conditions: temperature, feels-like temperature, description, humidity, wind, pressure and visibility
- Five-day forecast
- Celsius / Fahrenheit toggle
- Save and remove favorite cities
- Restore the last searched city and preferences with Local Storage
- Optional current-location weather using browser geolocation
- Loading states, API error handling and empty states
- Responsive layout and accessible labels / live status updates

## Setup

1. Download or clone this project.
2. Create a free API key at [OpenWeatherMap](https://openweathermap.org/api).
3. Open `js/api.js` and replace:

   ```js
   const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
   ```

   with your own key:

   ```js
   const API_KEY = "paste_your_key_here";
   ```

4. Run the project through a local development server. For example, in VS Code install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.
5. Search for a city.

> Note: API keys may take a little time to become active after creation. Do not publish a real API key in a public repository. For a production application, place API requests behind a backend service.

## API endpoints

- Current weather: `https://api.openweathermap.org/data/2.5/weather`
- Five-day / three-hour forecast: `https://api.openweathermap.org/data/2.5/forecast`

The forecast endpoint returns data in three-hour intervals. The app selects one entry close to midday for each calendar day to create a simple daily forecast.

## Local Storage keys

| Key | Purpose |
| --- | --- |
| `weatherly_unit` | Temperature unit (`metric` or `imperial`) |
| `weatherly_favorites` | Array of saved city names |
| `weatherly_last_city` | Most recently searched city |

## Technologies

- HTML5
- CSS3 (responsive layout)
- JavaScript ES6+
- Fetch API, Promises, `async` / `await`
- OpenWeatherMap API
- Browser Local Storage and Geolocation API
