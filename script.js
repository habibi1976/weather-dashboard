const API_KEY = "f2c4c41478a411e3ef5d4d76a308818e";


const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weather = document.getElementById("weather");
const city = document.getElementById("city");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const description = document.getElementById("description");
const error = document.getElementById("error");

async function getWeather(cityName) {

    error.textContent = "";
    weather.style.display = "none";

    try {

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        console.log(data); // Check API response in Console

        if (response.status === 401) {
            throw new Error("Invalid API Key");
        }

        if (response.status === 404) {
            throw new Error("City Not Found");
        }

        if (!response.ok) {
            throw new Error(data.message || "Something went wrong");
        }

        city.textContent = `${data.name}, ${data.sys.country}`;
        temp.textContent = `🌡 Temperature : ${data.main.temp} °C`;
        humidity.textContent = `💧 Humidity : ${data.main.humidity}%`;
        wind.textContent = `🌬 Wind Speed : ${data.wind.speed} m/s`;
        description.textContent = `☁ Weather : ${data.weather[0].description}`;

        weather.style.display = "block";

    } catch (err) {
        error.textContent = err.message;
        console.error(err);
    }
}

searchBtn.addEventListener("click", () => {

    const cityName = cityInput.value.trim();

    if (cityName === "") {
        error.textContent = "Please enter a city name.";
        return;
    }

    getWeather(cityName);

});

cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});