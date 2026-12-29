using System.Security.Cryptography.X509Certificates;

namespace Backend.DTOs;

public record PlayerResponseDto(
    int Id,
    string Name,
    string Position,
    int Age,
    string Nationality,
    int ShirtNumber,
    int TeamId,
    string TeamName,
    string? PhotoUrl 
);

