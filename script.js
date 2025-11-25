console.log("Iniciando App del Clima...");

// Diccionario simple para interpretar los códigos WMO de Open-Meteo
function getWmoDescription(code) {
    const codes = {
        0: "Cielo despejado ☀️",
        1: "Mayormente despejado 🌤️",
        2: "Parcialmente nublado ⛅",
        3: "Nublado ☁️",
        45: "Niebla 🌫️",
        48: "Niebla con escarcha 🌫️",
        51: "Llovizna ligera 🌦️",
        53: "Llovizna moderada 🌦️",
        55: "Llovizna densa 🌧️",
        61: "Lluvia ligera 🌧️",
        63: "Lluvia moderada 🌧️",
        65: "Lluvia fuerte ⛈️",
        80: "Chubascos leves 💧",
        81: "Chubascos moderados 💧",
        82: "Chubascos violentos ⛈️",
        95: "Tormenta eléctrica ⚡",
    };
    return codes[code] || "Condición desconocida";
}

async function fetchWeatherData(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error en la red o en la API");
        }
        const data = await response.json();
        return data.current_weather;
    } catch (error) {
        console.error("Falló la petición:", error);
        alert("No se pudo obtener el clima. Verifica tu conexión.");
        return null;
    }
}

async function handleFetchClick() {
    const latInput = document.getElementById("latitude-input");
    const longInput = document.getElementById("longitude-input");
    const loading = document.getElementById("loading");
    const results = document.getElementById("results");

    // Validación básica
    if (!latInput.value || !longInput.value) {
        alert("Por favor ingresa latitud y longitud");
        return;
    }

    // Mostrar loading, ocultar resultados previos
    loading.classList.remove("hidden");
    results.classList.add("hidden");

    const currentWeather = await fetchWeatherData(latInput.value, longInput.value);

    loading.classList.add("hidden");

    if (currentWeather) {
        document.getElementById("temp-display").textContent = currentWeather.temperature;
        document.getElementById("wind-display").textContent = currentWeather.windspeed;
        
        // Mostrar descripción del clima
        const conditionText = getWmoDescription(currentWeather.weathercode);
        document.getElementById("condition-display").textContent = conditionText;

        results.classList.remove("hidden");
    }
}

// Función extra: Obtener ubicación del navegador
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                document.getElementById("latitude-input").value = position.coords.latitude.toFixed(6);
                document.getElementById("longitude-input").value = position.coords.longitude.toFixed(6);
                // Opcional: Consultar automáticamente al obtener la ubicación
                handleFetchClick();
            },
            (error) => {
                alert("No se pudo obtener tu ubicación. Asegúrate de dar permisos al navegador.");
                console.error(error);
            }
        );
    } else {
        alert("Tu navegador no soporta geolocalización.");
    }
}

