using Backend.Data;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Endpoints;

public static class LineupEndpoints
{
    public static void MapLineupEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/lineups");

        group.MapGet("/", async (int teamId, FootballDbContext db) =>
            await db.Lineups
                .Where(l => l.TeamId == teamId)
                .OrderByDescending(l => l.Id)
                .ToListAsync());

        group.MapPost("/", async (Lineup lineup, FootballDbContext db) =>
        {
            if (string.IsNullOrWhiteSpace(lineup.Name) || lineup.Slots.Count != 11)
                return Results.BadRequest("A name and 11 slots are required.");

            if (!await db.Teams.AnyAsync(t => t.Id == lineup.TeamId))
                return Results.BadRequest("Team does not exist.");

            var ids = lineup.Slots
                .Where(s => s.PlayerId != null)
                .Select(s => s.PlayerId!.Value)
                .ToList();

            var valid = await db.Players
                .CountAsync(p => ids.Contains(p.Id) && p.TeamId == lineup.TeamId);

            // also catches the same player picked twice
            if (valid != ids.Count)
                return Results.BadRequest("Invalid player selection.");

            lineup.Id = 0;   // let the database choose
            db.Lineups.Add(lineup);
            await db.SaveChangesAsync();

            return Results.Created($"/api/lineups/{lineup.Id}", lineup);
        });

        group.MapDelete("/{id:int}", async (int id, FootballDbContext db) =>
        {
            var lineup = await db.Lineups.FindAsync(id);
            if (lineup == null) return Results.NotFound();

            db.Lineups.Remove(lineup);
            await db.SaveChangesAsync();
            return Results.NoContent();
        });
    }
}