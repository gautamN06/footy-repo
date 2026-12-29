namespace Backend.Models;

public class Lineup
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Formation { get; set; } = "";
    public int TeamId { get; set; }
    public List<LineupSlot> Slots { get; set; } = new();
}

public class LineupSlot
{
    public int? PlayerId { get; set; }   // null = empty spot
    public double X { get; set; }
    public double Y { get; set; }
}

