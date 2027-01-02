import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import Sidebar from "./components/Sidebar";
import PlayerSearch from "./components/PlayerSearch";
import LineupBuilder from "./components/LineupBuilder";
import TeamBadge from "./components/TeamBadge";
import TeamPage from "./components/TeamPage";
import { getTeams } from "./services/api";
import Schedule from "./components/Schedule";
import Replay from "./components/Replay";

function App() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [view, setView] = useState("dashboard");
    const [selectedTeam, setSelectedTeam] = useState(null);

    useEffect(() => {
        getTeams()
            .then(setTeams)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    function openTeam(team) {
        setSelectedTeam(team);
        setView("team");
    }

    return (
        <div className="app">
            <NavigationBar />

            <div className="app-body">
                <Sidebar
                    teams={teams}
                    view={view}
                    onChangeView={setView}
                    onSelectTeam={openTeam}
                />

                <main className="main-content">
                    {view === "dashboard" && (
                        <>
                            <Replay />
                            <h1>Footy Dashboard</h1>
                            <p>Your football squad management workspace.</p>

                            <h2>My Teams</h2>
                            {loading && <p>Loading teams...</p>}
                            {error && <p className="error">{error}</p>}

                            <div className="team-list">
                                {teams.map((team) => (
                                    <div
                                        className="team-card"
                                        key={team.id}
                                        onClick={() => openTeam(team)}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <TeamBadge name={team.name} size={64} />
                                        <h3>{team.name}</h3>
                                        <p>{team.country}</p>
                                        <p>{team.playerCount} players</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {view === "team" && selectedTeam && (
                        <TeamPage key={selectedTeam.id} team={selectedTeam} />
                    )}
                    {view === "players" && <PlayerSearch />}
                    {view === "lineup" && <LineupBuilder teams={teams} />}
                </main>
            </div>
        </div>
    );
}

export default App;