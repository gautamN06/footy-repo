import TeamBadge from "./TeamBadge";

const VIEWS = [
    { id: "dashboard", label: "Dashboard" },
    { id: "players", label: "Players" },
    { id: "lineup", label: "Lineup Builder" },
];

function Sidebar({ teams = [], view, onChangeView, onSelectTeam }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-section">
                <h3>Squad Management</h3>

                {VIEWS.map((item) => (
                    <button
                        className={`sidebar-item ${view === item.id ? "active" : ""}`}
                        key={item.id}
                        onClick={() => onChangeView(item.id)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="sidebar-section">
                <h3>My Teams</h3>

                {teams.map((team) => (
                    <button
                        className="sidebar-item"
                        key={team.id}
                        onClick={() => {
                            onSelectTeam(team);
                            onChangeView("dashboard");
                        }}
                    >
                        <TeamBadge name={team.name} size={20} /> {team.name}
                    </button>
                ))}
            </div>
        </aside>
    );
}

export default Sidebar;

