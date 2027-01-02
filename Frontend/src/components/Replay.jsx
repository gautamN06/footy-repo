import { useEffect, useState } from "react";

function Replay() {
    const [events, setEvents] = useState([]);
    const [step, setStep] = useState(0);

    // Load the match once, keeping only events that have a location
    useEffect(() => {
        fetch("/match.json")
            .then((res) => res.json())
            .then((data) => setEvents(data.filter((e) => e.location)));
    }, []);

    // Every half second, go to the next event
    useEffect(() => {
        if (step >= events.length - 1) return;
        const timer = setTimeout(() => setStep(step + 1), 500);
        return () => clearTimeout(timer);
    }, [step, events]);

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
            <svg viewBox="0 0 120 80" width="600">
                <rect width="120" height="80" fill="green" />
                <line x1="60" y1="0" x2="60" y2="80" stroke="white" strokeWidth="0.5" />
                <circle cx="60" cy="40" r="10" fill="none" stroke="white" strokeWidth="0.5" />
                <circle cx={x} cy={y} r="1.5" fill="yellow"
                    style={{ transition: "cx 0.4s, cy 0.4s" }} />
            </svg>
            <p>{event.minute}:{String(event.second).padStart(2, "0")} {event.type.name}, {event.player.name}</p>
        </div>
    );
}

export default Replay;