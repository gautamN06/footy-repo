const groupOf = (pos) =>
    pos === "GK" ? 0
        : ["CB", "LB", "RB"].includes(pos) ? 1
            : ["DM", "CM", "AM", "LM", "RM"].includes(pos) ? 2
                : 3;
// Returns [mood, what he says]
function judge(spots, picks, squad, roleAt) {
    const outfield = spots.slice(1);
    const count = (test) => outfield.filter(test).length;
    const back = (s) => s.y >= 60;
    const bad = [];    // makes him furious
    const meh = [];    // makes him annoyed

    if (spots[0].y < 75) bad.push("GET BACK IN YOUR GOAL!");
    if (count(back) < 3) bad.push("Where is my defence?!");
    if (!count((s) => back(s) && s.x >= 35 && s.x <= 65)) bad.push("The middle of our defence is wide open!");
    if (!count((s) => s.y >= 55 && s.x < 30)) bad.push("Who's covering the left at the back?!");
    if (!count((s) => s.y >= 55 && s.x > 70)) bad.push("Who's covering the right at the back?!");
    if (count((s) => s.y >= 35 && s.y < 62) < 2) bad.push("We have no midfield!");
    if (Math.abs(count((s) => s.x < 45) - count((s) => s.x > 55)) >= 3)
        bad.push("Why is everyone on one side?!");
    if (!count((s) => s.y < 30)) meh.push("And who's going to score?");
    if (count((s) => s.y < 30) >= 5) bad.push("You can't ALL be strikers!");

    if (spots.some((a, i) => spots.some((b, j) =>
        j > i && Math.hypot(a.x - b.x, a.y - b.y) < 10)))
        meh.push("Spread out! You're on top of each other.");

    spots.forEach((s, i) => {
        const p = squad.find((x) => String(x.id) === picks[i]);
        if (!p || i === 0) return;
        const gap = Math.abs(groupOf(p.position) - groupOf(roleAt(s.x, s.y)));
        if (gap > 1) bad.push(`What is ${p.name} doing there?!`);
        else if (gap === 1) meh.push(`Hmm. ${p.name}, out of position?`);
    });

    const problems = [...bad, ...meh];
    if (!problems.length) return ["happy", "That'll do. Nice and balanced."];

    const extra = problems.length > 1 ? ` (+${problems.length - 1} more)` : "";
    return [bad.length ? "furious" : "annoyed", problems[0] + extra];
}

const MOUTHS = {
    happy: "M78 100 Q100 122 122 100",
    annoyed: "M82 108 L118 108",
    furious: "M80 114 Q100 88 120 114 Z",
};

const BROWS = {
    happy: "M70 62 L90 62 M110 62 L130 62",
    annoyed: "M70 60 L90 66 M110 66 L130 60",
    furious: "M68 54 L92 70 M108 70 L132 54",
};

function Manager({ spots, picks, squad, roleAt }) {
    const [mood, line] = judge(spots, picks, squad, roleAt);

    return (
        <div className={`manager ${mood}`}>
            <p className="bubble" aria-live="polite">{line}</p>
            <svg viewBox="0 0 200 200" role="img" aria-label={`The manager looks ${mood}`}>
                <path d="M45 200 Q50 135 100 135 Q150 135 155 200 Z" fill="#2c2c3a" />
                <path d="M88 137 L100 175 L112 137 Z" fill="white" />
                <g className="arms" stroke="#2c2c3a" strokeWidth="18" strokeLinecap="round">
                    <path d={mood === "furious" ? "M60 160 L22 90" : "M60 160 L45 200"} />
                    <path d={mood === "furious" ? "M140 160 L178 90" : "M140 160 L155 200"} />
                </g>
                <circle cx="100" cy="82" r="52" fill={mood === "furious" ? "#ff7a66" : "#f1c7a3"} />
                <g fill="#2b1d14">
                    {[[56, 60, 13], [63, 44, 15], [79, 33, 16], [98, 28, 17], [118, 31, 16], [135, 43, 15], [144, 60, 13],
                    [76, 42, 11], [93, 40, 11], [110, 40, 11], [126, 45, 10]].map(([x, y, r]) => (
                        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
                    ))}
                </g>
                <circle cx="80" cy="78" r="5" fill="#111" />
                <circle cx="120" cy="78" r="5" fill="#111" />
                <path d={BROWS[mood]} stroke="#111" strokeWidth="5" strokeLinecap="round" />
                <path d={MOUTHS[mood]} stroke="#111" strokeWidth="5" strokeLinecap="round"
                    fill={mood === "furious" ? "#5a1010" : "none"} />
            </svg>
        </div>
    );
}

export default Manager;