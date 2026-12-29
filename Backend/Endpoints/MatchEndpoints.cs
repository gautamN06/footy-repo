using Microsoft.Extensions.Caching.Memory;

namespace Backend.Endpoints;

public static class MatchEndpoints
{
    public static void MapMatchEndpoints(this WebApplication app)
    {
        var http = new HttpClient();

        app.MapGet("/api/matches/{team}", async (string team, IMemoryCache cache) =>
        {
            var teamId = team switch { "Liverpool" => 64, "Arsenal" => 57, _ => 0 };
            if (teamId == 0) return Results.NotFound();

            if (cache.TryGetValue($"matches-{teamId}", out string? saved))
                return Results.Content(saved!, "application/json");

            var key = Environment.GetEnvironmentVariable("FOOTBALL_DATA_KEY");
            if (string.IsNullOrWhiteSpace(key))
                return Results.Problem("FOOTBALL_DATA_KEY is not set.");

            var request = new HttpRequestMessage(HttpMethod.Get,
                $"https://api.football-data.org/v4/teams/{teamId}/matches");
            request.Headers.Add("X-Auth-Token", key);

            var response = await http.SendAsync(request);
            if (!response.IsSuccessStatusCode)
                return Results.Problem($"Match service returned {(int)response.StatusCode}.");

            var json = await response.Content.ReadAsStringAsync();
            cache.Set($"matches-{teamId}", json, TimeSpan.FromMinutes(10));
            return Results.Content(json, "application/json");
        });
    }
}