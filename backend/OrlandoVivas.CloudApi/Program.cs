using Microsoft.EntityFrameworkCore;
using OrlandoVivas.CloudApi.Data;
using OrlandoVivas.CloudApi.Endpoints;

var builder = WebApplication.CreateBuilder(args);

// 1. Resolve persistent SQLite path:
//    - Azure App Service Linux:   /home/data/orlandovivas.db
//    - Azure App Service Windows: %HOME%\data\orlandovivas.db
//    - Local development:         ./data/orlandovivas.db
var isAzure = !string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("WEBSITE_SITE_NAME"));
var homeDir = Environment.GetEnvironmentVariable("HOME");
var dataDir = isAzure && !string.IsNullOrWhiteSpace(homeDir)
    ? Path.Combine(homeDir, "data")
    : Path.Combine(builder.Environment.ContentRootPath, "data");
Directory.CreateDirectory(dataDir);
var dbPath = Path.Combine(dataDir, "orlandovivas.db");

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite($"Data Source={dbPath}"));

// 2. OpenAPI / Swagger UI (enabled in production too so recruiters/clients can inspect live endpoints)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 3. CORS — allow Orlando's live Netlify portfolio + local dev servers
builder.Services.AddCors(options =>
{
    options.AddPolicy("PortfolioCors", policy =>
    {
        policy
            .WithOrigins(
                "https://orlandovivas.netlify.app",
                "https://vivaseliezer.github.io",
                "https://orlandovivas.pages.dev",
                "http://localhost:8765",
                "http://127.0.0.1:8765",
                "http://localhost:5500",
                "http://127.0.0.1:5500",
                "http://localhost:3000"
            )
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Ensure SQL database exists and seed starter records on first boot
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await AppDbContext.InitializeAndSeedAsync(db);
}

app.UseCors("PortfolioCors");
app.UseSwagger();
app.UseSwaggerUI(options =>
{
    options.DocumentTitle = "Orlando Vivas — .NET 10 Cloud API";
});

// Root info endpoint
app.MapGet("/", () => Results.Ok(new
{
    service = "Orlando Vivas — Full-Stack .NET 10 Cloud API",
    author = "Orlando Vivas (B.S. Software Development, BYU)",
    portfolio = "https://orlandovivas.netlify.app/",
    docs = "/swagger",
    health = "/api/health",
    modules = new[]
    {
        "/api/clinic/appointments",
        "/api/clinic/stats",
        "/api/restaurant/menu",
        "/api/restaurant/orders"
    }
})).WithTags("System");

// Health check + live SQL record counts
app.MapGet("/api/health", async (AppDbContext db) => Results.Ok(new
{
    status = "healthy",
    runtime = $".NET {Environment.Version}",
    database = "SQLite (EF Core)",
    hostedOnAzure = isAzure,
    clinicAppointments = await db.ClinicAppointments.CountAsync(),
    restaurantOrders = await db.RestaurantOrders.CountAsync(),
    utcTime = DateTime.UtcNow
})).WithTags("System");

// Register business modules
app.MapClinicEndpoints();
app.MapRestaurantEndpoints();

app.Run();
