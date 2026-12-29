import { useEffect, useState } from "react";
import { getPlayers } from "../services/api";
import TeamBadge from "./TeamBadge";
import Schedule from "./Schedule";

const POSITION_GROUPS = [
    { label: "Goalkeepers", positions: ["GK"] },
    { label: "Defenders", positions: ["CB", "LB", "RB"] },
    { label: "Midfielders", positions: ["DM", "CM", "AM"] },
    { label: "Attackers", positions: ["LW", "RW", "ST"] },
];

function TeamPage({ team }) {
    const [players, setPlayers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        getPlayers(team.id)
            .then((data) => { if (!ignore) setPlayers(data); })
            .catch((err) => { if (!ignore) setError(err.message); });

        return () => { ignore = true; };
    }, [team.id]);

    return (
        <div className="team-page" style={{ "--club": team.name === "Liverpool" ? "#c8102e" : "#db0007" }}>
            <header className="team-hero">
                <TeamBadge name={team.name} size={140} />
                <div>
                    <h1>{team.name}</h1>
                    <p>{team.country}</p>
                </div>
            </header>
            <Schedule team={team.name} />
            {error && <p className="error">{error}</p>}

            {POSITION_GROUPS.map((group) => (
                <section key={group.label}>
                    <h3>{group.label}</h3>
                    <ul className="squad-list">
                        {players
                            .filter((p) => group.positions.includes(p.position))
                            .sort((a, b) => a.shirtNumber - b.shirtNumber)
                            .map((p) => (
                                <li key={p.id}>
                                    <span className="number">{p.shirtNumber}</span>
                                    {p.photoUrl && <img src={p.photoUrl} alt="" width="48" height="48" style={{ borderRadius: "50%" }} />}
                                    <span>{p.name}</span>
                                    <span className="position">{p.position}</span>
                                </li>
                            ))}
                    </ul>
                </section>
            ))}
        </div>
    );
}

export default TeamPage;