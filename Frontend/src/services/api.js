const API_BASE_URL = "http://localhost:5219/api";

export async function getTeams() {
    const response = await fetch(`${API_BASE_URL}/teams`);

    if (!response.ok) {
        throw new Error("Failed to fetch teams");
    }

    return response.json();
}

export async function getPlayers(teamId) {
    const response = await fetch(
        `${API_BASE_URL}/players?teamId=${teamId}&pageSize=100`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch players");
    }

    const data = await response.json();

    return data.players;
}

export async function searchPlayers(name) {
    const response = await fetch(
        `${API_BASE_URL}/players/search?name=${encodeURIComponent(name)}`
    );

    if (!response.ok) {
        throw new Error("Search failed");
    }

    return response.json();
}