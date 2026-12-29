using System.Globalization;
using System.Text;
using System.Text.Json;
using Backend.Data;
using Microsoft.EntityFrameworkCore;

namespace Backend.Endpoints;

public static class PhotoSync
{
    public static void MapPhotoSync(this WebApplication app)
    {
        app.MapPost("/api/dev/sync-photos", async (FootballDbContext db) =>
        {
            var key = Environment.GetEnvironmentVariable("API_FOOTBALL_KEY");
            if (string.IsNullOrWhiteSpace(key)) return Results.Problem("API_FOOTBALL_KEY is not set.");

            using var http = new HttpClient();
            http.DefaultRequestHeaders.Add("x-apisports-key", key);

            var teamIds = new Dictionary<string, int> { ["Arsenal"] = 42, ["Liverpool"] = 40 };
            var missing = new List<string>();

            foreach (var (teamName, apiId) in teamIds)
            {
                var json = await http.GetStringAsync(
                    $"https://v3.football.api-sports.io/players/squads?team={apiId}");
                using var doc = JsonDocument.Parse(json);
                var response = doc.RootElement.GetProperty("response");
                if (response.GetArrayLength() == 0) return Results.Problem(json);

                var squad = response[0].GetProperty("players").EnumerateArray().ToList();
                var players = await db.Players.Where(p => p.Team!.Name == teamName).ToListAsync();

                foreach (var player in players)
                {
                    var sameName = squad.Where(a =>
                        Words(a.GetProperty("name").GetString()!)
                            .Intersect(Words(player.Name)).Any()).ToList();

                    // shirt number settles it when two share a name
                    var byNumber = sameName.Where(a =>
                        a.GetProperty("number").ValueKind == JsonValueKind.Number &&
                        a.GetProperty("number").GetInt32() == player.ShirtNumber).ToList();

                    var matches = byNumber.Count == 1 ? byNumber : sameName;

                    if (matches.Count == 1)
                        player.PhotoUrl = matches[0].GetProperty("photo").GetString();
                    else
                        missing.Add(player.Name);
                }
            }

            await db.SaveChangesAsync();
            return Results.Ok(new { missing });
        });
    }

    // "M. Ødegaard" -> ["odegaard"]
    private static IEnumerable<string> Words(string name)
    {
        var plain = new string(name.ToLowerInvariant().Replace('ø', 'o')
            .Normalize(NormalizationForm.FormD)
            .Where(c => CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark)
            .ToArray());

        return plain.Split(new[] { ' ', '.', '-' }, StringSplitOptions.RemoveEmptyEntries)
            .Where(w => w.Length > 1);
    }
}
