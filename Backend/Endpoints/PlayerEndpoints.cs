using Backend.Data;
using Backend.DTOs;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Endpoints;

public static class PlayerEndpoints
{
    public static void MapPlayerEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/players");

        // GET all players
        group.MapGet("/", async (
            int? page,
            int? pageSize,
            int? teamId,
            string? position,
            FootballDbContext db) =>
        {
            var currentPage = page ?? 1;
            var currentPageSize = pageSize ?? 20;

            if (currentPage < 1 ||
                currentPageSize < 1 ||
                currentPageSize > 100)
            {
                return Results.BadRequest("Invalid pagination values.");
            }

            var query = db.Players
                .Include(p => p.Team)
                .AsQueryable();

            if (teamId.HasValue)
                query = query.Where(p => p.TeamId == teamId.Value);

            if (!string.IsNullOrWhiteSpace(position))
                query = query.Where(p => p.Position == position);

            var totalPlayers = await query.CountAsync();

            var players = await query
                .OrderBy(p => p.Name)
                .Skip((currentPage - 1) * currentPageSize)
                .Take(currentPageSize)
                .Select(p => new PlayerResponseDto(
                    p.Id,
                    p.Name,
                    p.Position,
                    p.Age,
                    p.Nationality,
                    p.ShirtNumber,
                    p.TeamId,
                    p.Team!.Name,
                    p.PhotoUrl
                ))
                .ToListAsync();

            return Results.Ok(new
            {
                page = currentPage,
                pageSize = currentPageSize,
                totalPlayers,
                players
            });
        });

        // GET one player
        group.MapGet("/{id:int}", async (
            int id,
            FootballDbContext db) =>
        {
            var player = await db.Players
                .Include(p => p.Team)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (player is null)
                return Results.NotFound();

            return Results.Ok(new PlayerResponseDto(
                player.Id,
                player.Name,
                player.Position,
                player.Age,
                player.Nationality,
                player.ShirtNumber,
                player.TeamId,
                player.Team!.Name,
                player.PhotoUrl
            ));
        });

        // SEARCH players
        group.MapGet("/search", async (
            string name,
            FootballDbContext db) =>
        {
            if (string.IsNullOrWhiteSpace(name))
                return Results.BadRequest("Search name is required.");

            var players = await db.Players
                .Include(p => p.Team)
                .Where(p => EF.Functions.ILike(p.Name, $"%{name}%"))
                .OrderBy(p => p.Name)
                .ToListAsync();

            return Results.Ok(players.Select(p => new PlayerResponseDto(
                p.Id,
                p.Name,
                p.Position,
                p.Age,
                p.Nationality,
                p.ShirtNumber,
                p.TeamId,
                p.Team!.Name,
                p.PhotoUrl
            )));
        });

        // CREATE player
        group.MapPost("/", async (
            CreatePlayerDto dto,
            FootballDbContext db) =>
        {
            if (!IsValid(dto))
                return Results.BadRequest("Invalid player information.");

            var teamExists = await db.Teams
                .AnyAsync(t => t.Id == dto.TeamId);

            if (!teamExists)
                return Results.BadRequest("Team does not exist.");

            var player = new Player
            {
                Name = dto.Name.Trim(),
                Position = dto.Position.Trim().ToUpperInvariant(),
                Age = dto.Age,
                Nationality = dto.Nationality.Trim(),
                ShirtNumber = dto.ShirtNumber,
                TeamId = dto.TeamId
            };

            db.Players.Add(player);
            await db.SaveChangesAsync();

            return Results.Created(
                $"/api/players/{player.Id}",
                player
            );
        });

        // UPDATE player
        group.MapPut("/{id:int}", async (
            int id,
            UpdatePlayerDto dto,
            FootballDbContext db) =>
        {
            if (!IsValid(dto))
                return Results.BadRequest("Invalid player information.");

            var player = await db.Players.FindAsync(id);

            if (player is null)
                return Results.NotFound();

            var teamExists = await db.Teams
                .AnyAsync(t => t.Id == dto.TeamId);

            if (!teamExists)
                return Results.BadRequest("Team does not exist.");

            player.Name = dto.Name.Trim();
            player.Position = dto.Position.Trim().ToUpperInvariant();
            player.Age = dto.Age;
            player.Nationality = dto.Nationality.Trim();
            player.ShirtNumber = dto.ShirtNumber;
            player.TeamId = dto.TeamId;

            await db.SaveChangesAsync();

            return Results.Ok(player);
        });

        // DELETE player
        group.MapDelete("/{id:int}", async (
            int id,
            FootballDbContext db) =>
        {
            var player = await db.Players.FindAsync(id);

            if (player is null)
                return Results.NotFound();

            db.Players.Remove(player);
            await db.SaveChangesAsync();

            return Results.NoContent();
        });
    }

    private static bool IsValid(CreatePlayerDto dto)
    {
        return !string.IsNullOrWhiteSpace(dto.Name)
            && !string.IsNullOrWhiteSpace(dto.Position)
            && !string.IsNullOrWhiteSpace(dto.Nationality)
            && dto.Name.Trim().Length >= 2
            && dto.Age >= 15 && dto.Age <= 60
            && dto.ShirtNumber >= 1 && dto.ShirtNumber <= 99
            && dto.TeamId > 0;
    }

    private static bool IsValid(UpdatePlayerDto dto)
    {
        return !string.IsNullOrWhiteSpace(dto.Name)
            && !string.IsNullOrWhiteSpace(dto.Position)
            && !string.IsNullOrWhiteSpace(dto.Nationality)
            && dto.Name.Trim().Length >= 2
            && dto.Age >= 15 && dto.Age <= 60
            && dto.ShirtNumber >= 1 && dto.ShirtNumber <= 99
            && dto.TeamId > 0;
    }
}


