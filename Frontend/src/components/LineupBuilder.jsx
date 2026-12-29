import { useEffect, useRef, useState } from "react";
import { getPlayers, getLineups, saveLineup, deleteLineup } from "../services/api";
import TacticsPanel from "./TacticsPanel";

// [position, x%, y%]  (y = 0 is the attacking end)
const FORMATIONS = {
    "4-3-3": [["GK", 50, 90], ["LB", 15, 68], ["CB", 38, 73], ["CB", 62, 73], ["RB", 85, 68],
    ["CM", 28, 47], ["DM", 50, 55], ["CM", 72, 47], ["LW", 18, 20], ["ST", 50, 12], ["RW", 82, 20]],
    "4-4-2": [["GK", 50, 90], ["LB", 15, 68], ["CB", 38, 73], ["CB", 62, 73], ["RB", 85, 68],
    ["LM", 15, 42], ["CM", 38, 48], ["CM", 62, 48], ["RM", 85, 42], ["ST", 35, 16], ["ST", 65, 16]],
    "4-2-3-1": [["GK", 50, 90], ["LB", 15, 68], ["CB", 38, 73], ["CB", 62, 73], ["RB", 85, 68],
    ["DM", 35, 55], ["DM", 65, 55], ["LW", 18, 31], ["AM", 50, 33], ["RW", 82, 31], ["ST", 50, 10]],
    "3-5-2": [["GK", 50, 90], ["CB", 25, 72], ["CB", 50, 75], ["CB", 75, 72], ["LM", 10, 45],
    ["CM", 30, 48], ["DM", 50, 57], ["CM", 70, 48], ["RM", 90, 45], ["ST", 35, 16], ["ST", 65, 16]],
};

// Which player positions can fill each area
const GROUPS = [
    ["GK"],
    ["CB", "LB", "RB"],
    ["DM", "CM", "AM", "LM", "RM"],
    ["LW", "RW", "ST", "SS"],
];

const toSpots = (name) => FORMATIONS[name].map(([position, x, y]) => ({ position, x, y }));
const clamp = (n) => Math.min(92, Math.max(8, n));

// Work out a role from where the circle is
function roleAt(x, y) {
    const side = x < 50 ? "L" : "R";

    if (x <= 22 || x >= 78) {
        if (y < 37) return `${side}W`;
        if (y < 60) return `${side}M`;
        return `${side}B`;
    }

    if (y < 18) return "ST";
    if (y < 28) return "SS";
    if (y < 40) return "AM";
    if (y < 52) return "CM";
    if (y < 64) return "DM";
    return "CB";
}

function LineupBuilder({ teams }) {
    const [teamId, setTeamId] = useState("");
    const [players, setPlayers] = useState([]);
    const [formation, setFormation] = useState("4-3-3");
    const [spots, setSpots] = useState(() => toSpots("4-3-3"));
    const [picks, setPicks] = useState({});
    const [name, setName] = useState("");
    const [saved, setSaved] = useState([]);
    const [error, setError] = useState("");
    const pitchRef = useRef(null);

    useEffect(() => {
        if (!teamId) return;
        let ignore = false;

        getPlayers(teamId)
            .then((data) => { if (!ignore) setPlayers(data); })
            .catch((err) => { if (!ignore) setError(err.message); });

        getLineups(teamId)
            .then((data) => { if (!ignore) setSaved(data); })
            .catch((err) => { if (!ignore) setError(err.message); });

        return () => { ignore = true; };
    }, [teamId]);

    const squad = players.filter((p) => p.teamId === Number(teamId));

    function changeFormation(next) {
        setFormation(next);
        setSpots(toSpots(next));
    }

    function drag(e, index) {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;

        const box = pitchRef.current.getBoundingClientRect();
        const x = clamp(((e.clientX - box.left) / box.width) * 100);
        const y = clamp(((e.clientY - box.top) / box.height) * 100);

        setSpots((old) => old.map((s, i) => (i === index ? { ...s, x, y } : s)));
    }

    function handleSave() {
        const slots = spots.map((s, i) => ({
            playerId: picks[i] ? Number(picks[i]) : null,
            x: s.x,
            y: s.y,
        }));

        saveLineup({ name, formation, teamId: Number(teamId), slots })
            .then((created) => {
                setSaved((old) => [created, ...old]);
                setName("");
                setError("");
            })
            .catch((err) => setError(err.message));
    }

    function loadLineup(lineup) {
        setFormation(lineup.formation);
        setSpots(toSpots(lineup.formation).map((s, i) =>
            ({ ...s, x: lineup.slots[i].x, y: lineup.slots[i].y })));
        setPicks(Object.fromEntries(lineup.slots.map((s, i) =>
            [i, s.playerId ? String(s.playerId) : ""])));
    }

    function handleDelete(lineup) {
        if (!window.confirm(`Are you sure you want to delete "${lineup.name}"?`)) return;

        deleteLineup(lineup.id)
            .then(() => setSaved((old) => old.filter((l) => l.id !== lineup.id)))
            .catch((err) => setError(err.message));
    }


    return (
        <div className="lineup">
            <h1>Lineup Builder</h1>

            <div className="controls">
                <select
                    value={teamId}
                    onChange={(e) => {
                        setTeamId(e.target.value);
                        setPicks({});
                        setError("");
                    }}
                >
                    <option value="">Choose a team</option>
                    {teams.map((t) => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                </select>

                <select value={formation} onChange={(e) => changeFormation(e.target.value)}>
                    {Object.keys(FORMATIONS).map((f) => (
                        <option key={f}>{f}</option>
                    ))}
                </select>

                <button onClick={() => setSpots(toSpots(formation))}>Reset positions</button>
            </div>

            {error && <p className="error">{error}</p>}

            {teamId && (
                <div className="controls" style={{ marginTop: 10 }}>
                    <input
                        className="search"
                        style={{ margin: 0 }}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Lineup name"
                    />
                    <button onClick={handleSave} disabled={!name.trim()}>
                        Save lineup
                    </button>
                    {saved
                        .filter((l) => l.teamId === Number(teamId))
                        .map((l) => (
                            <span key={l.id}>
                                <button onClick={() => loadLineup(l)}>Load: {l.name}</button>
                                <button onClick={() => handleDelete(l)} aria-label={`Delete ${l.name}`}>✕</button>
                            </span>
                        ))}
                </div>
            )}

            <div className="pitch" ref={pitchRef}>
                <div className="markings">
                    <div className="halfway" />
                    <div className="circle" />
                    <div className="box top" />
                    <div className="box bottom" />
                </div>

                {spots.map((spot, index) => {
                    const role = index === 0 ? "GK" : roleAt(spot.x, spot.y);
                    const allowed = GROUPS.find((group) => group.includes(role));
                    const selected = squad.find((p) => String(p.id) === picks[index]);
                    const options = squad.filter((p) =>
                        String(p.id) === picks[index] ||
                        (allowed.includes(p.position) &&
                            !Object.values(picks).includes(String(p.id))));

                    return (
                        <div
                            className="slot"
                            key={index}
                            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        >
                            <div
                                className="token"
                                onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
                                onPointerMove={(e) => drag(e, index)}
                            >
                                {selected
                                    ? selected.photoUrl
                                        ? <img src={selected.photoUrl} alt={selected.name} draggable="false" />
                                        : selected.shirtNumber
                                    : role}
                            </div>

                            <select
                                value={picks[index] ?? ""}
                                onChange={(e) => setPicks({ ...picks, [index]: e.target.value })}
                            >
                                <option value="">{role}</option>
                                {options.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.name} ({p.position})
                                    </option>
                                ))}
                            </select>
                        </div>
                    );
                })}
            </div>
            <TacticsPanel formation={formation} spots={spots} picks={picks} squad={squad} roleAt={roleAt} />
        </div>
    );
}

export default LineupBuilder;