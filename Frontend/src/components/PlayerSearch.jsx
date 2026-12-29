import { useEffect, useState } from "react";
import { getAllPlayers } from "../services/api";

const FILTERS = {
    Goalkeepers: ["GK"],
    Defenders: ["CB", "LB", "RB"],
    Midfielders: ["DM", "CM", "AM"],
    Attackers: ["LW", "RW", "ST"],
};

function PlayerSearch() {
    const [players, setPlayers] = useState([]);
    const [query, setQuery] = useState("");
    const [team, setTeam] = useState("");
    const [position, setPosition] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        getAllPlayers()
            .then(setPlayers)
            .catch((err) => setError(err.message));
    }, []);

    const teamNames = [...new Set(players.map((p) => p.teamName))].sort();

    const shown = players.filter((p) =>
        p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
        (!team || p.teamName === team) &&
        (!position || FILTERS[position].includes(p.position)));

    return (
        <>
            <h1>Players</h1>

            <div className="controls">
                <input
                    className="search"
                    style={{ margin: 0 }}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name..."
                />
                <select value={team} onChange={(e) => setTeam(e.target.value)}>
                    <option value="">All teams</option>
                    {teamNames.map((t) => <option key={t}>{t}</option>)}
                </select>
                <select value={position} onChange={(e) => setPosition(e.target.value)}>
                    <option value="">All positions</option>
                    {Object.keys(FILTERS).map((f) => <option key={f}>{f}</option>)}
                </select>
                <button onClick={() => { setQuery(""); setTeam(""); setPosition(""); }}>
                    Reset 
                </button>
            </div>

            {error && <p className="error">{error}</p>}
            <p>{shown.length} players</p>

            <ul className="squad-list">
                {shown.map((p) => (
                    <li key={p.id}>
                        <span className="number">{p.shirtNumber}</span>
                        {p.photoUrl && <img src={p.photoUrl} alt="" width="48" height="48" style={{ borderRadius: "50%" }} />}
                        <span>{p.name}<br /><small>{p.teamName}</small></span>
                        <span className="position">{p.position}</span>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default PlayerSearch;