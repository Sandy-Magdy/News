
/****************************************PAGE-3-Live******************************************* */
const matchesData = [
    {
        id: 1,
        team1: "Real Madrid",
        logo1: "https://via.placeholder.com/48/FFFFFF/000000?text=RM",
        team2: "Barcelona",
        logo2: "https://via.placeholder.com/48/0000FF/FFFFFF?text=BAR",
        status: "finished",
        score: "3 - 1",
        date: "2025-03-10",
        time: "20:00"
    },
    {
        id: 2,
        team1: "Liverpool",
        logo1: "https://via.placeholder.com/48/FF0000/FFFFFF?text=LIV",
        team2: "Arsenal",
        logo2: "https://via.placeholder.com/48/FF0000/FFFFFF?text=ARS",
        status: "upcoming",
        date: "2025-03-17",
        time: "21:45"
    },
    {
        id: 3,
        team1: "Atletico Madrid",
        logo1: "https://via.placeholder.com/48/FF0000/FFFFFF?text=ATM",
        team2: "Real Sociedad",
        logo2: "https://via.placeholder.com/48/0033FF/FFFFFF?text=RSO",
        status: "live",
        score: "1 - 1",
        date: "2025-03-15",
        time: "19:30"
    },
    {
        id: 4,
        team1: "Manchester City",
        logo1: "https://via.placeholder.com/48/00BFFF/FFFFFF?text=MCI",
        team2: "Chelsea",
        logo2: "https://via.placeholder.com/48/0000FF/FFFFFF?text=CHE",
        status: "finished",
        score: "2 - 0",
        date: "2025-03-12",
        time: "22:00"
    },
    {
        id: 5,
        team1: "Al Hilal",
        logo1: "https://via.placeholder.com/48/0000FF/FFFFFF?text=HIL",
        team2: "Al Nassr",
        logo2: "https://via.placeholder.com/48/FF0000/FFFFFF?text=NAS",
        status: "upcoming",
        date: "2025-03-20",
        time: "20:30"
    }
];

function renderMatches(matches) {
    const container = document.getElementById('matches-container');
    container.innerHTML = '';

    matches.forEach(match => {
        let matchHTML = '';

        if (match.status === 'finished') {
            matchHTML = `
                <div class="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:border-green-300 transition">
                    <div class="flex flex-col items-center w-1/3">
                        <img src="${match.logo1}" class="w-14 h-14 rounded-full mb-2 object-cover border border-gray-200">
                        <span class="font-bold text-sm md:text-base">${match.team1}</span>
                    </div>
                    <div class="text-center w-1/3">
                        <div class="text-3xl font-black text-gray-800">${match.score}</div>
                        <span class="text-xs font-bold uppercase tracking-widest bg-green-100 text-green-700 px-3 py-1 rounded-full">Finished</span>
                    </div>
                    <div class="flex flex-col items-center w-1/3">
                        <img src="${match.logo2}" class="w-14 h-14 rounded-full mb-2 object-cover border border-gray-200">
                        <span class="font-bold text-sm md:text-base">${match.team2}</span>
                    </div>
                </div>`;
        }
        else if (match.status === 'live') {
            matchHTML = `
                <div class="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-red-300 flex items-center justify-between hover:border-red-400 transition relative">
                    <div class="flex flex-col items-center w-1/3">
                        <img src="${match.logo1}" class="w-14 h-14 rounded-full mb-2 object-cover border border-gray-200">
                        <span class="font-bold text-sm md:text-base">${match.team1}</span>
                    </div>
                    <div class="text-center w-1/3">
                        <div class="text-3xl font-black text-red-600">${match.score}</div>
                        <span class="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest bg-red-100 text-red-700 px-3 py-1 rounded-full">
                            <span class="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span> LIVE
                        </span>
                    </div>
                    <div class="flex flex-col items-center w-1/3">
                        <img src="${match.logo2}" class="w-14 h-14 rounded-full mb-2 object-cover border border-gray-200">
                        <span class="font-bold text-sm md:text-base">${match.team2}</span>
                    </div>
                </div>`;
        }
        else if (match.status === 'upcoming') {
            matchHTML = `
                <div class="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:border-blue-300 transition opacity-90">
                    <div class="flex flex-col items-center w-1/3">
                        <img src="${match.logo1}" class="w-14 h-14 rounded-full mb-2 object-cover border border-dashed border-gray-300">
                        <span class="font-bold text-sm md:text-base">${match.team1}</span>
                    </div>
                    <div class="text-center w-1/3">
                        <div class="text-2xl font-bold text-blue-600">${match.time}</div>
                        <div class="text-xs text-gray-500">${match.date}</div>
                    </div>
                    <div class="flex flex-col items-center w-1/3">
                        <img src="${match.logo2}" class="w-14 h-14 rounded-full mb-2 object-cover border border-dashed border-gray-300">
                        <span class="font-bold text-sm md:text-base">${match.team2}</span>
                    </div>
                </div>`;
        }

        container.innerHTML += matchHTML;
    });
}

function filterMatches() {
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;

    let filtered = matchesData;

    if (dateFrom) {
        filtered = filtered.filter(m => m.date >= dateFrom);
    }
    if (dateTo) {
        filtered = filtered.filter(m => m.date <= dateTo);
    }

    renderMatches(filtered);
}

async function fetchMatches() {
    try {

        const container = document.getElementById('matches-container');
        container.innerHTML = '';

        renderMatches(matchesData);

        console.log("✅ All matches loaded successfully!");

    } catch (error) {
        console.error("Error loading matches:", error);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    fetchMatches();

    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', filterMatches);
    }

    const dateFrom = document.getElementById('date-from');
    const dateTo = document.getElementById('date-to');
    if (dateFrom) dateFrom.addEventListener('change', filterMatches);
    if (dateTo) dateTo.addEventListener('change', filterMatches);
});



