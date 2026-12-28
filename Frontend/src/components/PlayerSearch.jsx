import { useEffect, useState } from "react";
import { searchPlayers } from "../services/api";

function PlayerSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!query.trim()) return;
        let ignore = false;

        searchPlayers(query.trim())
            .then((data) => {
                if (!ignore) {
                    setResults(data);
                    setError("");
                }
            })
            .catch((err) => { if (!ignore) setError(err.message); });

        return () => { ignore = true; };
    }, [query]);

    const shown = query.trim() ? results : [];

    return (
        <>
            <h1>Players</h1>
            <input
                className="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name..."
            />

            {error && <p className="error">{error}</p>}

            <ul className="squad-list">
                {shown.map((p) => (
                    <li key={p.id}>
                        <span className="number">{p.shirtNumber}</span>
                        <span>{p.name}<br /><small>{p.teamName}</small></span>
                        <span className="position">{p.position}</span>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default PlayerSearch;