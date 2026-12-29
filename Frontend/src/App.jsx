import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import Sidebar from "./components/Sidebar";
import { getTeams, getPlayers } from "./services/api";
import PlayerSearch from "./components/PlayerSearch";
import LineupBuilder from "./components/LineupBuilder";
import TeamBadge from "./components/TeamBadge";

const POSITION_GROUPS = [
    { label: "Goalkeepers", positions: ["GK"] },
    { label: "Defenders", positions: ["CB", "LB", "RB"] },
    { label: "Midfielders", positions: ["DM", "CM", "AM"] },
    { label: "Attackers", positions: ["LW", "RW", "ST"] },
];

function App() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [view, setView] = useState("dashboard");

    useEffect(() => {
        async function loadTeams() {
            try {
                const data = await getTeams();
                setTeams(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadTeams();
    }, []);

    const [selectedTeam, setSelectedTeam] = useState(null);
    const [players, setPlayers] = useState([]);

    useEffect(() => {
        if (!selectedTeam) return;
        let ignore = false;

        getPlayers(selectedTeam.id)
            .then((data) => { if (!ignore) setPlayers(data); })
            .catch((err) => { if (!ignore) setError(err.message); });

        return () => { ignore = true; };
    }, [selectedTeam]);

    const squad = players.filter((p) => p.teamId === selectedTeam?.id)

    return (
        <div className="app">
            <NavigationBar />

            <div className="app-body">
                <Sidebar
                    teams={teams}
                    view={view}
                    onChangeView={setView}
                    onSelectTeam={setSelectedTeam}
                />
                <main className="main-content">
                    {view === "dashboard" && (
                        <>
                            <h1>Footy Dashboard</h1>
                            <p>Your football squad management workspace.</p>

                            <h2>My Teams</h2>

                            {loading && <p>Loading teams...</p>}

                            {error && <p className="error">{error}</p>}

                            {!loading && !error && teams.length === 0 && (
                                <p>No teams found.</p>
                            )}

                            <div className="team-list">
                                {teams.map((team) => (
                                    <div className="team-card" key={team.id}>
                                        <TeamBadge name={team.name} size={64} />
                                        <h3>{team.name}</h3>
                                        <p>{team.country}</p>
                                        <p>{team.playerCount} players</p>
                                    </div>
                                ))}
                            </div>
                            {selectedTeam && (
                                <>
                                    <h2>{selectedTeam.name} squad</h2>
                                    {POSITION_GROUPS.map((group) => (
                                        <section key={group.label}>
                                            <h3>{group.label}</h3>
                                            <ul className="squad-list">
                                                {squad
                                                    .filter((p) => group.positions.includes(p.position))
                                                    .sort((a, b) => a.shirtNumber - b.shirtNumber)
                                                    .map((p) => (
                                                        <li key={p.id}>
                                                            <span className="number">{p.shirtNumber}</span>
                                                            <span>{p.name}</span>
                                                            <span className="position">{p.position}</span>
                                                        </li>
                                                    ))}
                                            </ul>
                                        </section>
                                    ))}
                                </>
                            )}
                        </>
                    )}
                    {view === "players" && <PlayerSearch />}
                    {view === "lineup" && <LineupBuilder teams={teams}/>}
                </main>
            </div>
        </div>
    );
}

export default App;
