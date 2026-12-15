
using Backend.Data;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Endpoints;

public static class TeamEndpoints
{
    public static void MapTeamEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/teams");

        // GET all teams
        group.MapGet("/", async (FootballDbContext db) =>
        {
            var teams = await db.Teams
                .OrderBy(t => t.Name)
                .Select(t => new
                {
                    t.Id,
                    t.Name,
                    t.Country,
                    t.LogoUrl,
                    PlayerCount = t.Players.Count
                })
                .ToListAsync();

            return Results.Ok(teams);
        });

        // GET one team
        group.MapGet("/{id:int}", async (
            int id,
            FootballDbContext db) =>
        {
            var team = await db.Teams
                .Include(t => t.Players)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (team is null)
                return Results.NotFound();

            return Results.Ok(team);
        });

        // CREATE team
        group.MapPost("/", async (
            Team team,
            FootballDbContext db) =>
        {
            if (string.IsNullOrWhiteSpace(team.Name) ||
                string.IsNullOrWhiteSpace(team.Country))
            {
                return Results.BadRequest(
                    "Team name and country are required."
                );
            }

            team.Name = team.Name.Trim();
            team.Country = team.Country.Trim();

            db.Teams.Add(team);
            await db.SaveChangesAsync();

            return Results.Created(
                $"/api/teams/{team.Id}",
                team
            );
        });
    }
}


