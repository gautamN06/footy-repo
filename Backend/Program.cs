using Backend.Data;
using Backend.Endpoints;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddOpenApi();

var connectionString =
    builder.Configuration.GetConnectionString("DefaultConnection");

var password =
    Environment.GetEnvironmentVariable("POSTGRES_PASSWORD");

if (string.IsNullOrWhiteSpace(connectionString))
{
    throw new InvalidOperationException(
        "Database connection string is missing."
    );
}

if (!string.IsNullOrWhiteSpace(password))
{
    connectionString += $";Password={password}";
}

builder.Services.AddDbContext<FootballDbContext>(options =>
    options.UseNpgsql(connectionString));

builder.Services.AddMemoryCache();

var app = builder.Build();

app.UseCors("ReactFrontend");

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapPhotoSync();
    app.MapMatchEndpoints();
    app.MapTacticsEndpoints();

    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<FootballDbContext>();
    DbSeeder.Seed(db);
    DbSeeder.AddMissingPlayers(db);
}

app.MapPlayerEndpoints();
app.MapLineupEndpoints();
app.MapTeamEndpoints();

app.Run();
