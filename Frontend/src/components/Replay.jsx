import { useEffect, useState } from "react";

function Replay() {
    const [events, setEvents] = useState([]);
    const [step, setStep] = useState(0);
    const [playing, setPlaying] = useState(true);

    // Load the match once, keeping only events that have a location
    useEffect(() => {
        fetch("/match.json")
            .then((res) => res.json())
            .then((data) => {
                const ballEvents = ["Pass", "Carry", "Shot"];
                setEvents(data.filter((e) => e.location && ballEvents.includes(e.type.name)));
            });
    }, []);

    // Every half second, go to the next event
    useEffect(() => {
        if (!playing || step >= events.length - 1) return;
        const timer = setTimeout(() => setStep(step + 1), 500);
        return () => clearTimeout(timer);
    }, [step, events, playing]);

    const event = events[step];
    if (!event) return <p>Loading match...</p>;

    let [x, y] = event.location;
    // Flip France so the two teams attack opposite ways
    if (event.team.name === "France") {
        x = 120 - x;
        y = 80 - y;
    }

    return (
        <div>
            <button onClick={() => setPlaying(!playing)}>
                {playing ? "Pause" : "Play"}
            </button>
            <svg viewBox="-8 -6 136 92" width="100%" style={{ maxWidth: 900 }}>
                <rect width="120" height="80" fill="green" />
                <line x1="60" y1="0" x2="60" y2="80" stroke="white" strokeWidth="0.5" />
                <circle cx="60" cy="40" r="10" fill="none" stroke="white" strokeWidth="0.5" />
                <circle cx={x} cy={y} r="2"
                    fill={event.team.name === "France" ? "blue" : "skyblue"}
                    stroke="white" strokeWidth="0.4"
                    style={{ transition: "cx 0.6s, cy 0.6s" }} />
                <text x={x} y={y < 8 ? y + 5 : y - 3} fontSize="3" fill="white" textAnchor="middle">
                    {event.player.name}
                </text>
            </svg>
            <p>{event.minute}:{String(event.second).padStart(2, "0")} {event.type.name}, {event.player.name}</p>
        </div>
    );
}

export default Replay;