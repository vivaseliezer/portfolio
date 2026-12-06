# OrlandoVivas.CloudApi — Full-Stack .NET 10 Web API + SQL

Real production C# (.NET 10) REST API backed by **Entity Framework Core + SQLite**, designed to run at **\$0/month on Microsoft Azure App Service (Free F1)** and power the live frontends on [orlandovivas.netlify.app](https://orlandovivas.netlify.app/).

## Architecture
- `Models/` — Strongly typed C# entities (`ClinicAppointment`, `RestaurantOrder`, `RestaurantOrderItem`) and request DTOs.
- `Data/AppDbContext.cs` — EF Core `DbContext` with relational schema (`OrderId` foreign key + cascade delete) and automatic first-boot seed data.
- `Endpoints/ClinicEndpoints.cs` — Full CRUD REST API (`/api/clinic/appointments`, `/stats`, `/advance`, `/pay`).
- `Endpoints/RestaurantEndpoints.cs` — Menu & POS Orders REST API (`/api/restaurant/menu`, `/api/restaurant/orders`) with **server-side price, 6% VA tax, tip, and total calculation**.
- `Program.cs` — Persistent Azure `/home/data/orlandovivas.db` storage, CORS policy for Netlify + localhost, Swagger UI (`/swagger`), and `/api/health`.

## Run Locally
```powershell
cd backend/OrlandoVivas.CloudApi
dotnet run --urls "http://127.0.0.1:5080"
```
Then open:
- Health Check: http://127.0.0.1:5080/api/health
- Interactive Swagger UI: http://127.0.0.1:5080/swagger
