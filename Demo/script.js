async function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "Por favor ingresa una ciudad.";
        return;
    }

    try {
        // Primero obtenemos coordenadas
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            result.innerHTML = "Ciudad no encontrada.";
            return;
        }

        const { latitude, longitude } = geoData.results[0];

        // Luego obtenemos el clima
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherResponse.json();

        result.innerHTML = `
            <p>Temperatura: ${weatherData.current_weather.temperature}°C</p>
            <p>Viento: ${weatherData.current_weather.windspeed} km/h</p>
        `;
    } catch (error) {
        result.innerHTML = "Error al obtener datos.";
        console.error(error);
    }
}
