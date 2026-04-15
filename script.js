const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');

// Your OpenWeatherMap API key
const API_KEY = '6eff8a5dd42069a07aa5c788f7db01f1';

// Function to fetch weather data
async function getWeather(city) {
    // Show loading message
    weatherResult.innerHTML = '<p>Loading...</p>';
    
    try {
        // Make the API request
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        
        // Check if city exists (404 means not found)
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling.');
            } else {
                throw new Error('Something went wrong. Try again later.');
            }
        }
        
        // Parse the JSON response
        const data = await response.json();
        
        // Extract useful data
        const cityName = data.name;
        const temperature = Math.round(data.main.temp);
        const feelsLike = Math.round(data.main.feels_like);
        const humidity = data.main.humidity;
        const windSpeed = data.wind.speed;
        const description = data.weather[0].description;
        const iconCode = data.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        
        // Display the weather
        weatherResult.innerHTML = `
            <h2>${cityName}</h2>
            <img class="weather-icon" src="${iconUrl}" alt="${description}">
            <p><strong>${temperature}°C</strong> (feels like ${feelsLike}°C)</p>
            <p>${description}</p>
            <p>💧 Humidity: ${humidity}%</p>
            <p>💨 Wind: ${windSpeed} m/s</p>
        `;
    } catch (error) {
        // Display error message
        weatherResult.innerHTML = `<p class="error">${error.message}</p>`;
    }
}

// Event listener for search button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city === '') {
        weatherResult.innerHTML = '<p class="error">Please enter a city name.</p>';
        return;
    }
    getWeather(city);
});

// Allow Enter key to search
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});