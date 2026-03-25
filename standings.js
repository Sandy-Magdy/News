/**************************************** PAGE-3-STANDINGS (FINAL) ******************************************* */

async function fetchLeagueTable() {
    const container = document.getElementById('standings-table-body');
    const apiKey = "3c4a1a51c1f74a9d9cce73ab59534d1a";
    
    if (!container) return;
    container.innerHTML = `<tr><td colspan="10" class="text-center py-10 italic">جاري تحميل البيانات...</td></tr>`;

    try {
        
        const response = await fetch(`https://v3.football.api-sports.io/standings?league=39&season=2024`, {
            headers: { 'x-apisports-key': apiKey }
        });

        const data = await response.json();

        if (data.response && data.response.length > 0) {
            renderTable(data.response[0].league.standings[0]);
        } else {
            throw new Error("Empty Response");
        }

    } catch (error) {
        console.warn("API Failed, showing demo data:", error);
    
        const demoData = [
            { rank: 1, team: { name: "Liverpool", logo: "https://media.api-sports.io/football/teams/40.png" }, all: { played: 28, win: 20, draw: 4, lose: 4, goals: { for: 65, against: 30 } }, goalsDiff: 35, points: 64 },
            { rank: 2, team: { name: "Man City", logo: "https://media.api-sports.io/football/teams/50.png" }, all: { played: 28, win: 19, draw: 6, lose: 3, goals: { for: 63, against: 28 } }, goalsDiff: 35, points: 63 },
            { rank: 3, team: { name: "Arsenal", logo: "https://media.api-sports.io/football/teams/42.png" }, all: { played: 28, win: 19, draw: 4, lose: 5, goals: { for: 60, against: 25 } }, goalsDiff: 35, points: 61 }
        ];
        renderTable(demoData);
    }
}

function renderTable(standings) {
    const container = document.getElementById('standings-table-body');
    container.innerHTML = ''; 

    standings.forEach(item => {
        container.innerHTML += `
            <tr class="border-b hover:bg-gray-50 transition text-center">
                <td class="py-3 px-2 font-bold">${item.rank}</td>
                <td class="py-3 px-2 flex items-center justify-start space-x-3">
                    <img src="${item.team.logo}" class="w-6 h-6 object-contain">
                    <span class="font-semibold">${item.team.name}</span>
                </td>
                <td class="py-3 px-2">${item.all.played} [cite: 49]</td>
                <td class="py-3 px-2 text-green-600 font-bold">${item.all.win} [cite: 50]</td>
                <td class="py-3 px-2 text-gray-500">${item.all.draw} [cite: 51]</td>
                <td class="py-3 px-2 text-red-600">${item.all.lose} [cite: 52]</td>
                <td class="py-3 px-2">${item.all.goals.for} [cite: 53]</td>
                <td class="py-3 px-2">${item.all.goals.against} [cite: 54]</td>
                <td class="py-3 px-2 font-medium">${item.goalsDiff} [cite: 55]</td>
                <td class="py-3 px-2 font-black text-blue-700 bg-blue-50">${item.points} [cite: 56]</td>
            </tr>
        `;
    });
}

document.addEventListener('DOMContentLoaded', fetchLeagueTable);