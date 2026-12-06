// weather.js: the live forecast (module 3, day 16: fetch, JSON, async / await).
// Data from Open-Meteo (https://open-meteo.com). Free for non-commercial use, no API key.

const city = { name: "Toronto, ON", latitude: 43.65, longitude: -79.38 };

const url = "https://api.open-meteo.com/v1/forecast"
    + `?latitude=${city.latitude}&longitude=${city.longitude}`
    + "&current=temperature_2m,apparent_temperature,weather_code"
    + "&daily=weather_code,temperature_2m_max,temperature_2m_min"
    + "&timezone=America%2FToronto";

// Turn a weather code into words and a Bootstrap icon (switch, module 3, day 13).
// The codes are listed at https://open-meteo.com/en/docs
function describeWeather(code) {
    switch (true) {
        case code === 0: return { text: "Clear", icon: "bi-sun" };
        case code <= 2: return { text: "Partly cloudy", icon: "bi-cloud-sun" };
        case code === 3: return { text: "Cloudy", icon: "bi-cloud" };
        case code <= 48: return { text: "Fog", icon: "bi-cloud-fog" };
        case code <= 57: return { text: "Drizzle", icon: "bi-cloud-drizzle" };
        case code <= 67: return { text: "Rain", icon: "bi-cloud-rain" };
        case code <= 77: return { text: "Snow", icon: "bi-cloud-snow" };
        case code <= 82: return { text: "Showers", icon: "bi-cloud-rain-heavy" };
        case code <= 86: return { text: "Snow showers", icon: "bi-cloud-snow" };
        default: return { text: "Thunderstorm", icon: "bi-cloud-lightning-rain" };
    }
}

async function loadWeather() {
    const status = document.getElementById("weatherStatus");
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();

        // current conditions
        const now = describeWeather(data.current.weather_code);
        document.getElementById("currentTemp").textContent = `${Math.round(data.current.temperature_2m)}°C`;
        document.getElementById("currentText").textContent =
            `Feels like ${Math.round(data.current.apparent_temperature)}°C · ${now.text}`;
        document.getElementById("currentIcon").className = `bi ${now.icon} currentIcon`;

        // 7-day forecast: one card per day
        const forecast = document.getElementById("forecast");
        forecast.innerHTML = "";
        data.daily.time.forEach((date, i) => {
            const day = describeWeather(data.daily.weather_code[i]);
            const dayName = new Date(`${date}T12:00`).toLocaleDateString("en-CA", { weekday: "short" });
            forecast.innerHTML += `
                <div class="col">
                    <div class="card text-center h-100 forecastCard">
                        <div class="card-body">
                            <h6 class="card-title">${dayName}</h6>
                            <i class="bi ${day.icon} forecastIcon" aria-hidden="true"></i>
                            <p class="small mb-1">${day.text}</p>
                            <p class="mb-0"><strong>${Math.round(data.daily.temperature_2m_max[i])}&deg;</strong>
                                <span class="text-muted">${Math.round(data.daily.temperature_2m_min[i])}&deg;</span></p>
                        </div>
                    </div>
                </div>`;
        });

        status.textContent = `Live data from Open-Meteo (updated ${new Date().toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" })})`;
    } catch (error) {
        // no internet, or the API is down: keep the sample numbers and say so
        status.textContent = "Could not load the live forecast, showing sample data.";
        console.error("Weather error:", error);
    }
}

loadWeather();
