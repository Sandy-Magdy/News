/* ==================== 1. WEATHER ==================== */
async function updateWeather() {
    const tempElement = document.getElementById('temp-display');
    const cityElement = document.getElementById('city-display');
    const iconElement = document.getElementById('weather-icon');

   
    let lat = 30.0444, lon = 31.2357; 

    const fetchWeather = async (latitude, longitude, cityName = "Cairo") => {
        try {
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
            const data = await res.json();
            cityElement.innerText = cityName;
            tempElement.innerText = `${Math.round(data.current_weather.temperature)}°C`;
            iconElement.innerHTML = "☀️"; 
        } catch (e) {
            tempElement.innerText = "25°C";
            cityElement.innerText = "Cairo";
        }
    };

    navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, "Your Location"),
        () => fetchWeather(lat, lon, "Cairo")
    );
}

/* ==================== 2. EXCHANGE RATES ==================== */
async function getCurrencyRates() {
    const usdElement = document.getElementById('usd-rate');
    const sarElement = document.getElementById('sar-rate');
    try {
        const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
        const data = await res.json();
        usdElement.innerText = `${data.rates.EGP.toFixed(2)} EGP`;
        sarElement.innerText = `${(data.rates.EGP / data.rates.SAR).toFixed(2)} EGP`;
    } catch (e) {
        usdElement.innerText = "50.00 EGP";
        sarElement.innerText = "13.30 EGP";
    }
}

/* ==================== 3. LIVE MATCHES (Fixed CORS & Data) ==================== */
async function fetchLiveMatches() {
    const container = document.getElementById('live-matches-container');
    const apiKey = "3c4a1a51c1f74a9d9cce73ab59534d1a";

    try {
        const res = await fetch(`https://v3.football.api-sports.io/fixtures?live=all`, {
            headers: { 'x-apisports-key': apiKey }
        });
        const json = await res.json();
        const matches = json.response || [];

        container.innerHTML = matches.length ? '' : '<p class="text-center text-gray-400 py-4">No Live Matches</p>';
        
        matches.slice(0, 3).forEach(m => {
            container.innerHTML += `
                <div class="flex items-center justify-between bg-gray-50 p-2 rounded-lg border border-gray-100 mb-2">
                    <img src="${m.teams.home.logo}" class="w-6 h-6">
                    <span class="text-xs font-bold">${m.goals.home}-${m.goals.away}</span>
                    <img src="${m.teams.away.logo}" class="w-6 h-6">
                </div>`;
        });
    } catch (e) {
        container.innerHTML = '<p class="text-center text-xs text-gray-400">Scores temporarily unavailable</p>';
    }
}

/* ==================== 4. NEWS (Using a more stable source) ==================== */
async function fetchNews(category, elementId) {
    const container = document.getElementById(elementId);
    // جرب Key جديد أو البديل ده
    const apiKey = 'ff8f199d20124f9aac25e0f4272e1781'; 
    const url = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&max=3&apikey=${apiKey}`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        const articles = data.articles || [];

        container.innerHTML = '';
        articles.forEach(art => {
            container.innerHTML += `
                <article class="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden h-full">
                    <img src="${art.image || 'https://via.placeholder.com/300x200'}" class="w-full h-32 object-cover">
                    <div class="p-3">
                        <h3 class="font-bold text-xs mb-1 line-clamp-2">${art.title}</h3>
                        <a href="${art.url}" target="_blank" class="text-blue-600 text-[10px] font-bold">Read More</a>
                    </div>
                </article>`;
        });
    } catch (e) {
        container.innerHTML = '<p class="text-center text-gray-400 py-10">News API Limit Reached</p>';
    }
}

/* ==================== START EVERYTHING ==================== */
document.addEventListener('DOMContentLoaded', () => {
    updateWeather();
    getCurrencyRates();
    fetchLiveMatches();
    fetchNews('world', 'politics-news');
    fetchNews('sports', 'sports-news');
    fetchNews('business', 'economy-news');
});