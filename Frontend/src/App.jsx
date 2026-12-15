
import { useEffect, useState } from "react";
import NavigationBar from "./components/NavigationBar";
import Sidebar from "./components/Sidebar";
import { getTeams } from "./services/api";

function App() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

    return (
        <div className="app">
            <NavigationBar />

            <div className="app-body">
                <Sidebar teams={teams} />

                <main className="main-content">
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
                                <h3>{team.name}</h3>
                                <p>{team.country}</p>
                                <p>{team.playerCount} players</p>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
