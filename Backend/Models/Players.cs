
namespace Backend.Models;

public class Player
{
    public int Id { get; set; }

    public string Name { get; set; } = "";

    public string Position { get; set; } = "";

    public int Age { get; set; }

    public string Nationality { get; set; } = "";

    public int ShirtNumber { get; set; }

    // Foreign key
    public int TeamId { get; set; }

    // Navigation property
    public Team? Team { get; set; }

    public string? PhotoUrl { get; set; }
}
