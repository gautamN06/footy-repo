import { useEffect, useState } from "react";

const cache = new Map();

function fetchPhoto(name, team) {
    const key = `${name}|${team}`;

    if (!cache.has(key)) {
        const url = `https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=${encodeURIComponent(name)}`;

        cache.set(key, fetch(url)
            .then((r) => {
                if (!r.ok) throw new Error("Photo lookup failed");
                return r.json();
            })
            .then((data) => {
                const match = data.player?.find((p) => p.strTeam === team);
                return match?.strCutout || match?.strThumb || null;
            })
            .catch(() => {
                cache.delete(key);
                return null;
            }));
    }
    return cache.get(key);
}

function PlayerPhoto({ name, team, fallback }) {
    const [photo, setPhoto] = useState(null);

    useEffect(() => {
        let ignore = false;
        fetchPhoto(name, team).then((src) => {
            if (!ignore) setPhoto({ name, src });
        });
        return () => { ignore = true; };
    }, [name, team]);

    if (photo?.name !== name || !photo.src) return fallback;

    return <img src={photo.src} alt={name} draggable="false" />;
}

export default PlayerPhoto;