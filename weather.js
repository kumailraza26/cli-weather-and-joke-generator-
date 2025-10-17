import readline from 'readline/promises'
const API_KEY = '588a4c0fe68a4910ba3d1c3d9d4f3bfa'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

const getweather = async (city) => {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    try {
        const response = await fetch(url);
        if (!response.ok) {
            const text = await response.text();
            throw new Error(`HTTP ${response.status}: ${text}`);
        }
        const weatherdata = await response.json();
        console.log('\nweather information:');
        console.log(`City: ${weatherdata.name}`);
        console.log(`Temperature: ${weatherdata.main.temp} \u00b0C`);
        console.log(`Humidity: ${weatherdata.main.humidity} %`);
        console.log(`Weather: ${weatherdata.weather[0].description}`);
    } catch (err) {
        console.error('Error fetching weather:', err.message || err);
    }
}

// Wrap in an async IIFE so the script works on Node versions that don't support top-level await
(async () => {
    const city = await rl.question('Which city do you want the weather for? ');
    await getweather(city);
    rl.close();
})();