
namespace Backend.Models;

public class Team
{
    public int Id { get; set; }

    public string Name { get; set; } = "";

    public string Country { get; set; } = "";

    public string? LogoUrl { get; set; }

    // A team can have many players
    public ICollection<Player> Players { get; set; } = new List<Player>();
}
