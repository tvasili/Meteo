document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("input-city");
  const getWeatherButton = document.getElementById("get-weather-button");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperature = document.getElementById("temperature");
  const description = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const API_KEY = "41f6dca99152d75688d1a9d8f5111ce6";

  getWeatherButton.addEventListener('click', async () => {
    const city = cityInput.value.trim();
    if (!city) {
      alert("Please enter a city name.");
      return;
    }
    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    } catch (error) {
      showError();
    }
  });

  async function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }
    return await response.json();
  }

  function displayWeatherData(data) {
    cityNameDisplay.textContent = data.name;
    temperature.textContent = `Temperature: ${Math.round(data.main.temp)}°C`;
    description.textContent = `Condition: ${data.weather[0].description}`;
    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');
  }

  function showError() {
    weatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden');
  }
});
