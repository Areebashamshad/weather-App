
async function getWeather() {

    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name!");
        return;
    }

    let result = document.getElementById("result");

    result.innerHTML = "Loading...";

    try {

        // City ki location find karo
        let geoURL =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        let geoResponse = await fetch(geoURL);
        let geoData = await geoResponse.json();

        if (!geoData.results) {
            result.innerHTML = "City not found!";
            return;
        }

        let latitude = geoData.results[0].latitude;
        let longitude = geoData.results[0].longitude;
        let cityName = geoData.results[0].name;

        // Weather data lao
        let weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

        let weatherResponse = await fetch(weatherURL);
        let weatherData = await weatherResponse.json();

        let current = weatherData.current;

        // Weather show karo
        result.innerHTML = `
            <h2>${cityName}</h2>
            <h1>${current.temperature_2m}°C</h1>
            <p>Humidity: ${current.relative_humidity_2m}%</p>
            <p>Wind Speed: ${current.wind_speed_10m} km/h</p>
            <p>Weather Code: ${current.weather_code}</p>
        `;

    } catch (error) {

        result.innerHTML = "Something went wrong!";

    }
}
