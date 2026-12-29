import { useEffect, useState } from "react";

const cache = new Map();

function fetchBadge(name) {
    if (!cache.has(name)) {
        const url = `https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${encodeURIComponent(name)}`;

        cache.set(name, fetch(url)
            .then((r) => r.json())
            .then((data) => data.teams?.[0]?.strBadge ?? null)
            .catch(() => {
                cache.delete(name);   // allow a retry later
                return null;
            }));
    }
    return cache.get(name);
}

function TeamBadge({ name, size = 40 }) {
    const [src, setSrc] = useState(null);

    useEffect(() => {
        let ignore = false;
        fetchBadge(name).then((badge) => { if (!ignore) setSrc(badge); });
        return () => { ignore = true; };
    }, [name]);

    if (!src) return null;

    return <img src={src} alt={`${name} badge`} width={size} height={size} />;
}

export default TeamBadge;