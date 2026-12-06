using Microsoft.EntityFrameworkCore;
using OrlandoVivas.CloudApi.Models;

namespace OrlandoVivas.CloudApi.Data;

/// <summary>
/// Entity Framework Core DbContext — maps C# classes to real SQL tables.
/// Uses SQLite ($0/month on Azure App Service persistent storage) and can
/// switch to Azure SQL Server with a single line in Program.cs.
/// </summary>
public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<ClinicAppointment> ClinicAppointments => Set<ClinicAppointment>();
    public DbSet<RestaurantOrder> RestaurantOrders => Set<RestaurantOrder>();
    public DbSet<RestaurantOrderItem> RestaurantOrderItems => Set<RestaurantOrderItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<ClinicAppointment>(entity =>
        {
            entity.ToTable("ClinicAppointments");
            entity.HasKey(a => a.Id);
            entity.Property(a => a.Copay).HasPrecision(10, 2);
        });

        modelBuilder.Entity<RestaurantOrder>(entity =>
        {
            entity.ToTable("RestaurantOrders");
            entity.HasKey(o => o.Id);
            entity.Property(o => o.Subtotal).HasPrecision(10, 2);
            entity.Property(o => o.Tax).HasPrecision(10, 2);
            entity.Property(o => o.TipRate).HasPrecision(5, 4);
            entity.Property(o => o.TipAmount).HasPrecision(10, 2);
            entity.Property(o => o.Total).HasPrecision(10, 2);
            entity.HasMany(o => o.Items)
                  .WithOne()
                  .HasForeignKey(i => i.OrderId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<RestaurantOrderItem>(entity =>
        {
            entity.ToTable("RestaurantOrderItems");
            entity.HasKey(i => i.Id);
            entity.Property(i => i.UnitPrice).HasPrecision(10, 2);
        });
    }

    public static async Task InitializeAndSeedAsync(AppDbContext db)
    {
        await db.Database.EnsureCreatedAsync();

        if (!await db.ClinicAppointments.AnyAsync())
        {
            db.ClinicAppointments.AddRange(
                new ClinicAppointment { Time = "09:00 AM", Patient = "Lucia Navarro", Doctor = "Dr. Elena Morales", Reason = "Pediatric Wellness", Status = "Completed", Copay = 30m, Paid = true },
                new ClinicAppointment { Time = "10:15 AM", Patient = "David Kim", Doctor = "Dr. Marcus Chen", Reason = "EKG Follow-up", Status = "CheckedIn", Copay = 50m, Paid = true },
                new ClinicAppointment { Time = "11:30 AM", Patient = "Ana Gutierrez", Doctor = "Dr. Sofia Patel", Reason = "Lab Review", Status = "Scheduled", Copay = 25m, Paid = false },
                new ClinicAppointment { Time = "01:45 PM", Patient = "Robert Miller", Doctor = "Dr. Marcus Chen", Reason = "Blood Pressure Check", Status = "Scheduled", Copay = 45m, Paid = false }
            );
        }

        if (!await db.RestaurantOrders.AnyAsync())
        {
            db.RestaurantOrders.Add(new RestaurantOrder
            {
                ReferenceCode = "POS-10001",
                TableName = "Table 2 — Window",
                PaymentMethod = "Card (Tap / Chip)",
                Subtotal = 36.50m,
                Tax = 2.19m,
                TipRate = 0.18m,
                TipAmount = 6.57m,
                Total = 45.26m,
                Items = new List<RestaurantOrderItem>
                {
                    new() { MenuItemId = 3, Name = "Carne Asada Platter", UnitPrice = 19.50m, Quantity = 1 },
                    new() { MenuItemId = 6, Name = "Pupusas Revueltas (3pc)", UnitPrice = 12.50m, Quantity = 1 },
                    new() { MenuItemId = 7, Name = "Fresh Horchata de Morro", UnitPrice = 4.50m, Quantity = 1 }
                }
            });
        }

        await db.SaveChangesAsync();
    }
}
