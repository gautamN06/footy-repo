import { useState } from "react";
import Manager from "./Manager";

function TacticsPanel({ formation, spots, picks, squad, roleAt }) {
    const [text, setText] = useState("");
    const [thinking, setThinking] = useState(false);

    async function analyze() {
        setThinking(true);
        setText("");

        const players = spots.map((s, i) => ({
            role: i === 0 ? "GK" : roleAt(s.x, s.y),
            x: Math.round(s.x),
            y: Math.round(s.y),
            name: squad.find((p) => String(p.id) === picks[i])?.name ?? null,
        }));

        try {
            const r = await fetch("http://localhost:5219/api/tactics", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ formation, players }),
            });
            const data = await r.json().catch(() => null);

            setText(r.ok
                ? data.analysis
                : `Analysis failed (${r.status}). ${data?.detail ?? ""}`);
        } catch {
            setText("Could not reach the backend. Is it running?");
        }
        setThinking(false);
    }

    return (
        <aside className="tactics">
            <Manager spots={spots} picks={picks} squad={squad} roleAt={roleAt} />
            <h2>Tactics</h2>
            <button onClick={analyze} disabled={thinking}>
                {thinking ? "Analyzing..." : "Analyze this shape"}
            </button>
            <p>{text || "Move your players around, then get a read on the shape."}</p>
        </aside>
    );
}

export default TacticsPanel;
