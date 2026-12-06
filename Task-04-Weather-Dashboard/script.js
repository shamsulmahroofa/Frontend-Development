
// =========================================
// ATMOS WEATHER DASHBOARD
// =========================================


// 01. API CONFIGURATION

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";


// 02. DOM ELEMENTS

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const searchMessage = document.getElementById("search-message");

const currentDate = document.getElementById("current-date");
const cityName = document.getElementById("city-name");
const weatherDescription = document.getElementById("weather-description");
const weatherIcon = document.getElementById("weather-icon");

const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const visibility = document.getElementById("visibility");
const windDirection = document.getElementById("wind-direction");
const weatherUpdated = document.getElementById("weather-updated");

const hourlyForecast = document.getElementById("hourly-forecast");
const weeklyForecast = document.getElementById("weekly-forecast");


// 03. DISPLAY CURRENT DATE

function displayDate() {

    const today = new Date();

    currentDate.textContent = today.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).toUpperCase();

}

displayDate();


// 04. WEATHER CONDITIONS

function getWeatherCondition(code, isDay = 1) {

    if (code === 0) {
        return {
            description: "Clear sky",
            icon: isDay ? "☀️" : "🌙"
        };
    }

    if (code === 1 || code === 2) {
        return {
            description: "Partly cloudy",
            icon: isDay ? "🌤️" : "☁️"
        };
    }

    if (code === 3) {
        return {
            description: "Overcast",
            icon: "☁️"
        };
    }

    if ([45, 48].includes(code)) {
        return {
            description: "Foggy",
            icon: "🌫️"
        };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return {
            description: "Drizzle",
            icon: "🌦️"
        };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return {
            description: "Rainy",
            icon: "🌧️"
        };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return {
            description: "Snow",
            icon: "❄️"
        };
    }

    if ([95, 96, 99].includes(code)) {
        return {
            description: "Thunderstorm",
            icon: "⛈️"
        };
    }

    return {
        description: "Unknown weather",
        icon: "🌡️"
    };

}


// 05. WIND DIRECTION CONVERTER

function getWindDirection(degrees) {

    if (!Number.isFinite(degrees)) {
        return "--";
    }

    const directions = [
        "N", "NE", "E", "SE",
        "S", "SW", "W", "NW"
    ];

    const index = Math.round(degrees / 45) % 8;

    return directions[index];

}


// 06. FETCH CITY COORDINATES

async function getCityCoordinates(city) {

    const url = `${GEOCODING_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to connect to the location service.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please enter a valid city name.");
    }

    return data.results[0];

}


// 07. FETCH WEATHER DATA

async function getWeatherData(latitude, longitude) {

    const params = new URLSearchParams({

        latitude: latitude,
        longitude: longitude,

        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m",
            "wind_direction_10m",
            "is_day"
        ].join(","),

        hourly: [
            "temperature_2m",
            "weather_code",
            "visibility",
            "is_day"
        ].join(","),

        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min"
        ].join(","),

        temperature_unit: "celsius",
        wind_speed_unit: "kmh",
        timezone: "auto",
        forecast_days: "7"

    });

    const response = await fetch(
        `${WEATHER_API}?${params}`
    );

    if (!response.ok) {
        throw new Error("Unable to retrieve weather information.");
    }

    const data = await response.json();

    if (!data.current || !data.hourly || !data.daily) {
        throw new Error("Incomplete weather information received.");
    }

    return data;

}


// 08. FORMAT WEATHER VALUES

function formatValue(value, unit = "") {

    return Number.isFinite(value)
        ? `${Math.round(value)}${unit}`
        : "--";

}


// 09. DISPLAY CURRENT WEATHER

function displayCurrentWeather(location, data) {

    const current = data.current;

    const condition = getWeatherCondition(
        current.weather_code,
        current.is_day
    );

    cityName.textContent = [
        location.name,
        location.country
    ].filter(Boolean).join(", ");

    weatherDescription.textContent = condition.description;

    weatherIcon.textContent = condition.icon;

    temperature.innerHTML =
        `${formatValue(current.temperature_2m)}<span>°C</span>`;

    feelsLike.textContent =
        formatValue(current.apparent_temperature, "°C");

    humidity.textContent =
        formatValue(current.relative_humidity_2m, "%");

    windSpeed.textContent =
        formatValue(current.wind_speed_10m, " km/h");

    windDirection.textContent =
        getWindDirection(current.wind_direction_10m);


    // Find visibility for the current hour

    const currentHour = current.time.slice(0, 13);

    const hourIndex = data.hourly.time.findIndex(
        time => time.slice(0, 13) === currentHour
    );

    const visibilityValue = data.hourly.visibility[hourIndex];

    visibility.textContent = Number.isFinite(visibilityValue)
        ? `${(visibilityValue / 1000).toFixed(1)} km`
        : "-- km";


    // Display local weather update time

    weatherUpdated.textContent =
        `Weather as of ${current.time.replace("T", " ")} (local time)`;

}


// 10. DISPLAY HOURLY FORECAST

function displayHourlyForecast(data) {

    hourlyForecast.innerHTML = "";

    const hourly = data.hourly;

    const startIndex = hourly.time.findIndex(
        time => time >= data.current.time
    );

    if (startIndex === -1) {

        hourlyForecast.textContent =
            "Hourly forecast is unavailable.";

        return;
    }

    // Display the next 24 hours

    for (
        let i = startIndex;
        i < Math.min(startIndex + 24, hourly.time.length);
        i++
    ) {

        const condition = getWeatherCondition(
            hourly.weather_code[i],
            hourly.is_day[i]
        );

        const time = hourly.time[i].slice(11, 16);

        const card = document.createElement("div");

        card.className = "hourly-card";

        card.innerHTML = `
            <p>${time}</p>

            <div class="hour-icon"
                 title="${condition.description}">
                ${condition.icon}
            </div>

            <h3>
                ${formatValue(hourly.temperature_2m[i], "°C")}
            </h3>
        `;

        hourlyForecast.appendChild(card);

    }

}


// 11. DISPLAY WEEKLY FORECAST

function displayWeeklyForecast(data) {

    weeklyForecast.innerHTML = "";

    const daily = data.daily;

    daily.time.forEach((date, index) => {

        const condition = getWeatherCondition(
            daily.weather_code[index]
        );

        const day = index === 0
            ? "Today"
            : new Date(date + "T12:00:00").toLocaleDateString(
                "en-US",
                { weekday: "long" }
            );

        const maxTemp = formatValue(
            daily.temperature_2m_max[index],
            "°"
        );

        const minTemp = formatValue(
            daily.temperature_2m_min[index],
            "°"
        );

        const row = document.createElement("div");

        row.className = "weekly-row";

        row.innerHTML = `
            <div class="weekly-day">
                ${day}
            </div>

            <div class="weekly-condition">
                ${condition.description}
            </div>

            <div class="weekly-icon">
                ${condition.icon}
            </div>

            <div class="weekly-temperature">
                ${maxTemp} / ${minTemp}
            </div>
        `;

        weeklyForecast.appendChild(row);

    });

}


// 12. SEARCH MESSAGE

function showMessage(message, type = "") {

    searchMessage.textContent = message;

    searchMessage.className = "search-message";

    if (type) {
        searchMessage.classList.add(type);
    }

}


// 13. LOADING STATE

function setLoading(isLoading) {

    searchButton.disabled = isLoading;
    cityInput.disabled = isLoading;

    searchButton.textContent = isLoading
        ? "Searching..."
        : "Search";

}


// 14. MAIN WEATHER FUNCTION

async function loadWeather(city) {

    setLoading(true);

    showMessage("Fetching weather information...", "loading");

    try {

        const location = await getCityCoordinates(city);

        const data = await getWeatherData(
            location.latitude,
            location.longitude
        );

        displayCurrentWeather(location, data);

        displayHourlyForecast(data);

        displayWeeklyForecast(data);

        showMessage(
            `Weather information loaded for ${location.name}.`,
            "success"
        );

    } catch (error) {

        showMessage(
            error instanceof TypeError
                ? "Network error. Please check your internet connection."
                : error.message,
            "error"
        );

    } finally {

        setLoading(false);

    }

}


// 15. SEARCH FORM EVENT

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city.length < 2) {

        showMessage(
            "Please enter a valid city name.",
            "error"
        );

        return;
    }

    loadWeather(city);

});


// 16. SIDEBAR NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// 17. DEFAULT WEATHER LOCATION

cityInput.value = "Colombo";

loadWeather("Colombo");
