var builder = WebApplication.CreateBuilder(args);

const string FrontendPolicy = "AllowFrontend";

builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendPolicy, policy =>
        {
            policy
                .WithOrigins(
                    "http://frontend:5173",
                    "http://frontend",
                    "https://frontend:5173",
                    "https://frontend",
                    "http://localhost:5173",
                    "http://localhost",
                    "https://localhost:5173",
                    "https://localhost",
                    "http://127.0.0.1:5173",
                    "http://127.0.0.1",
                    "https://127.0.0.1:5173",
                    "https://127.0.0.1"
                )
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowCredentials();
        });
});

var app = builder.Build();

app.UseCors(FrontendPolicy);

var api = app.MapGroup("/api");

api.MapGet("/health", () => Results.Ok(new { healthy = true }));

app.Run();
