
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
// WeatherAPI key
const API_KEY = "ENTER_YOUR API_KEY";

// When Search button is clicked
searchBtn.addEventListener("click", getWeather);


// Function to get weather
async function getWeather() {

    // Get city entered by the user
    const city = cityInput.value.trim();

    // Check if input is empty
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {

        // WeatherAPI URL
        const url =
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;

        // Send request to API
        const response = await fetch(url);

        // Convert response into JSON
        const data = await response.json();

        console.log(data);

        // Check for API errors
        if (!response.ok) {
            throw new Error(
                data.error?.message || "Unable to get weather"
            );
        }

        // Display city and country
        cityName.textContent =
            `${data.location.name}, ${data.location.country}`;

        // Display temperature
        temperature.textContent =
            `Temperature: ${data.current.temp_c}°C`;

        // Display weather condition
        condition.textContent =
            `Condition: ${data.current.condition.text}`;
           weatherIcon.src = "https:" + data.current.condition.icon;
            weatherIcon.alt = data.current.condition.text;
            weatherIcon.style.display = "block";

        // Display humidity
        humidity.textContent =
            `Humidity: ${data.current.humidity}%`;

        // Display wind speed
        wind.textContent =
            `Wind Speed: ${data.current.wind_kph} km/h`;

    } catch (error) {

        console.error("Weather Error:", error);

        alert(error.message);
    }
}

