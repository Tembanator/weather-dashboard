const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const unitSelect = document.getElementById("unit-select");
const weatherCard = document.getElementById("weather-card");
const locationDisplay = document.getElementById("location-display");
const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weather-icon");
const description = document.getElementById("description");
const actualTemp = document.getElementById("actual-temp");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const pressure = document.getElementById("pressure");
const message = document.getElementById("message");
const submitButton = document.getElementById("get-weather-btn");
const loadingOverlay = document.getElementById("loading-overlay");
async function geoLocator(city) {
    try {
        const locationInfo = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=817771ba23ed2881ce20a363d84b8832`
        );
        if (!locationInfo.ok) throw new Error("Location not found");
        const locationData = await locationInfo.json();
        return {lat: locationData[0].lat, lon: locationData[0].lon};
    } catch (error) {
        // console.error(error);
        return {error: error.message};
    }
}
async function fetchWeather(lat, lon, units) {
    try {
        const weatherInfo = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=817771ba23ed2881ce20a363d84b8832`
        );
        if (!weatherInfo.ok) throw new Error("Weather not found");
        const weatherData = await weatherInfo.json();
        return weatherData;
    } catch (error) {
        // console.error(error);
        return {error: error.message};
    }
}
weatherForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    message.textContent = "";

    // weatherCard.classList.remove("hidden");
    submitButton.disabled = true;
    submitButton.textContent = "Loading...";
    submitButton.style.cursor = "not-allowed";

    loadingOverlay.style.display = "flex";

    const city = cityInput.value.trim();
    const units = unitSelect.value;
    
    const locationInfo = await geoLocator(city);
    
    if (locationInfo.error) {
        message.textContent = "Failed to get location info. Please check the city name.";
        message.classList.remove("hidden");
        weatherCard.classList.add("hidden");
        
        return;
    }
    const {lat, lon} = locationInfo;
    
    const weatherData = await fetchWeather(lat, lon, units);
    
    if (weatherData.error) {
        message.textContent = "Failed to get weather info. Please try again later.";
        message.classList.remove("hidden");
        weatherCard.classList.add("hidden");
        loadingOverlay.style.display = "none";
        submitButton.disabled = false;
        submitButton.textContent = "Get Weather";
        submitButton.style.cursor = "pointer";
        return;
    }
    const unitSymbol = units === "metric" ? "°C" : "°F";
    console.log(weatherData)
    const feelsLike = weatherData.main.feels_like;
    const humidityVal = weatherData.main.humidity + "%";
    const windSpeedVal = weatherData.wind.speed + " m/s";
    const pressureVal = weatherData.main.pressure + " hPa";
    const weatherDesc = weatherData.weather[0].description;
    const iconCode = weatherData.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    
    weatherIcon.src = iconUrl;
    weatherIcon.alt = weatherDesc;
    locationDisplay.textContent = `${weatherData.name}, ${weatherData.sys.country}`;
    temperature.textContent = `${Math.round(weatherData.main.temp)}${unitSymbol}`;
    description.textContent = weatherDesc.charAt(0).toUpperCase() + weatherDesc.slice(1);
    actualTemp.textContent = `${Math.round(feelsLike)}${unitSymbol}`;
    humidity.textContent = `${humidityVal}`;
    windSpeed.textContent = `${windSpeedVal}`;
    pressure.textContent = `${pressureVal}`;
    
    weatherCard.classList.remove("hidden");
    message.classList.add("hidden");
    submitButton.disabled = false;
    submitButton.textContent = "Get Weather";
    submitButton.style.cursor = "pointer";
    loadingOverlay.style.display = "none";
});