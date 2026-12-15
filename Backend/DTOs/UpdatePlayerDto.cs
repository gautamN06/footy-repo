
using System.ComponentModel.DataAnnotations;

namespace Backend.DTOs;

public class UpdatePlayerDto
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string Name { get; set; } = "";

    [Required]
    public string Position { get; set; } = "";

    [Range(15, 60)]
    public int Age { get; set; }

    [Required]
    public string Nationality { get; set; } = "";

    [Range(1, 99)]
    public int ShirtNumber { get; set; }

    [Range(1, int.MaxValue)]
    public int TeamId { get; set; }
}


