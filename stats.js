/**************************************** PAGE-4-STATISTICS ******************************************* */

const API_KEY = "3c4a1a51c1f74a9d9cce73ab59534d1a";
const LEAGUE_ID = 39; 
const SEASON = 2023; 

let allPlayersData = [];

async function fetchStats() {
    const scorersBody = document.getElementById('top-scorers-body');
    const cardsBody = document.getElementById('cards-body');

    try {
        const response = await fetch(`https://v3.football.api-sports.io/players/topscorers?league=${LEAGUE_ID}&season=${SEASON}`, {
            headers: {
                'x-apisports-key': API_KEY,
                'x-rapidapi-host': 'v3.football.api-sports.io'
            }
        });

        const data = await response.json();

        if (data.response && data.response.length > 0) {
            allPlayersData = data.response;
            renderAllTables(allPlayersData);
        } else {
            throw new Error("No API Data");
        }

    } catch (error) {
        console.warn("API Failed, showing fallback data:", error);
      
        allPlayersData = [
            { player: { name: "Erling Haaland", photo: "https://media.api-sports.io/football/players/1100.png" }, statistics: [{ team: { name: "Man City", logo: "https://media.api-sports.io/football/teams/50.png" }, goals: { total: 27 }, cards: { yellow: 1, red: 0 } }] },
            { player: { name: "Cole Palmer", photo: "https://media.api-sports.io/football/players/152983.png" }, statistics: [{ team: { name: "Chelsea", logo: "https://media.api-sports.io/football/teams/49.png" }, goals: { total: 22 }, cards: { yellow: 7, red: 0 } }] },
            { player: { name: "Alexander Isak", photo: "https://media.api-sports.io/football/players/30432.png" }, statistics: [{ team: { name: "Newcastle", logo: "https://media.api-sports.io/football/teams/34.png" }, goals: { total: 21 }, cards: { yellow: 2, red: 0 } }] }
        ];
        renderAllTables(allPlayersData);
    }
}

function renderAllTables(players) {
    const scorersBody = document.getElementById('top-scorers-body');
    const cardsBody = document.getElementById('cards-body');

    if (!scorersBody || !cardsBody) return;
    scorersBody.innerHTML = '';
    cardsBody.innerHTML = '';

    players.slice(0, 10).forEach((item, index) => {
        const p = item.player;
        const s = item.statistics[0];

        scorersBody.innerHTML += `
            <tr class="hover:bg-gray-50 border-b">
                <td class="p-4 text-center font-bold text-gray-400">${index + 1}</td>
                <td class="p-4 flex items-center space-x-3">
                    <img src="${p.photo}" class="w-8 h-8 rounded-full border">
                    <span class="font-bold text-gray-800">${p.name}</span>
                </td>
                <td class="p-4 text-center text-xs">${s.team.name}</td>
                <td class="p-4 text-center font-black text-blue-700">${s.goals.total}</td>
                <td class="p-4 text-center text-yellow-600">${s.cards.yellow}</td>
                <td class="p-4 text-center text-red-600">${s.cards.red}</td>
            </tr>`;

        cardsBody.innerHTML += `
            <tr class="hover:bg-gray-50 border-b">
                <td class="p-4 text-center font-bold text-gray-400">${index + 1}</td>
                <td class="p-4 font-bold text-gray-800">${p.name}</td>
                <td class="p-4 text-center text-xs text-gray-500">${s.team.name}</td>
                <td class="p-4 text-center font-bold text-yellow-600">${s.cards.yellow}</td>
                <td class="p-4 text-center font-bold text-red-600">${s.cards.red}</td>
            </tr>`;
    });
}

document.addEventListener('DOMContentLoaded', fetchStats);