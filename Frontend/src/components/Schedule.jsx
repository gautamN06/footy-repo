import { useEffect, useState } from "react";

const when = (date) => new Date(date).toLocaleString([], {
    weekday: "short", month: "short", day: "numeric",
    hour: "numeric", minute: "2-digit",
});

function Match({ m }) {
    const played = m.status === "FINISHED";

    return (
        <li className="match">
            <small>{m.competition.name}</small>
            <span><img src={m.homeTeam.crest} alt="" /> {m.homeTeam.shortName}</span>
            <strong>
                {played ? `${m.score.fullTime.home} - ${m.score.fullTime.away}` : "v"}
            </strong>
            <span><img src={m.awayTeam.crest} alt="" /> {m.awayTeam.shortName}</span>
            <small>{when(m.utcDate)}</small>
        </li>
    );
}

function Schedule({ team }) {
    const [matches, setMatches] = useState([]);
    const [status, setStatus] = useState("Loading matches...");

    useEffect(() => {
        fetch(`http://localhost:5219/api/matches/${team}`)
            .then((r) => {
                if (!r.ok) throw new Error();
                return r.json();
            })
            .then((data) => {
                setMatches(data.matches);
                setStatus("");
            })
            .catch(() => setStatus("Could not load matches."));
    }, [team]);

    const upcoming = matches.filter((m) => ["SCHEDULED", "TIMED"].includes(m.status)).slice(0, 4);
    const results = matches.filter((m) => m.status === "FINISHED").slice(-4).reverse();

    return (
        <section>
            <h2>{team} fixtures</h2>
            {status && <p>{status}</p>}
            <ul className="matches">{upcoming.map((m) => <Match key={m.id} m={m} />)}</ul>

            <h2>Recent results</h2>
            <ul className="matches">{results.map((m) => <Match key={m.id} m={m} />)}</ul>
        </section>
    );
}
export default Schedule;
