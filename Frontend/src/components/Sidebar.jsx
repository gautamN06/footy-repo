
function Sidebar({ teams = [], onSelectTeam }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-section">
                <h3>Squad Management</h3>

                <button className="sidebar-item active">
                    Dashboard
                </button>

                <button className="sidebar-item">
                    Players
                </button>

                <button className="sidebar-item">
                    Lineup Builder
                </button>

            </div>

            <div className="sidebar-section">
                <h3>My Teams</h3>

                {teams.map((team) => (
                    <button 
                    className="sidebar-item" 
                    key={team.id}
                    onClick={() => onSelectTeam(team)}
                    >
                        {team.name}
                    </button>
                ))}
            </div>
        </aside>
    );
}

export default Sidebar;


