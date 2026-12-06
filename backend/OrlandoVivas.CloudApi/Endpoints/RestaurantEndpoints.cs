using Microsoft.EntityFrameworkCore;
using OrlandoVivas.CloudApi.Data;
using OrlandoVivas.CloudApi.Models;

namespace OrlandoVivas.CloudApi.Endpoints;

public static class RestaurantEndpoints
{
    public const decimal VaMealsTaxRate = 0.06m;

    public static readonly IReadOnlyList<MenuItemDto> MenuCatalog = new List<MenuItemDto>
    {
        new(1, "Starters", "Guacamole & Warm Chips", 9.50m, "🥑", "Avocado, lime, cilantro, roasted jalapeno."),
        new(2, "Starters", "Crispy Yuca & Chicharrón", 11.00m, "🍟", "Golden cassava with house curtido & salsa."),
        new(3, "Mains", "Carne Asada Platter", 19.50m, "🥩", "Char-grilled steak, chimichurri, rice & plantains."),
        new(4, "Mains", "Grilled Mahi-Mahi Tacos", 16.00m, "🌮", "Three corn tortillas, mango slaw & chipotle crema."),
        new(5, "Mains", "Wood-Fired Pollo a la Brasa", 17.50m, "🍗", "Half citrus-marinated chicken with garlic herb sauce."),
        new(6, "Mains", "Pupusas Revueltas (3pc)", 12.50m, "🫓", "Handmade masa stuffed with cheese, beans & pork."),
        new(7, "Drinks", "Fresh Horchata de Morro", 4.50m, "🥛", "Chilled cinnamon-spiced traditional house drink."),
        new(8, "Drinks", "Passionfruit Agua Fresca", 4.75m, "🍹", "Pressed maracuya with mint over crushed ice."),
        new(9, "Desserts", "Tres Leches Cake", 7.50m, "🍰", "Sponge cake soaked in three milks & whipped cream."),
        new(10, "Desserts", "Cinnamon Churros", 6.75m, "🥨", "Warm crispy churros with dark chocolate dip.")
    };

    public static void MapRestaurantEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/restaurant").WithTags("Restaurant POS");

        // GET /api/restaurant/menu
        group.MapGet("/menu", () => Results.Ok(MenuCatalog));

        // GET /api/restaurant/orders
        group.MapGet("/orders", async (AppDbContext db) =>
        {
            var orders = await db.RestaurantOrders
                .AsNoTracking()
                .Include(o => o.Items)
                .OrderByDescending(o => o.Id)
                .Take(25)
                .ToListAsync();

            var totalRevenue = orders.Sum(o => o.Total);
            return Results.Ok(new
            {
                count = orders.Count,
                totalRevenue = Math.Round(totalRevenue, 2),
                orders
            });
        });

        // POST /api/restaurant/orders
        // Important security practice: prices, tax (6% VA), tip, and grand total
        // are ALWAYS calculated on the backend from MenuCatalog — never trusted from the client!
        group.MapPost("/orders", async (CreateOrderRequest req, AppDbContext db) =>
        {
            if (req.Items is null || req.Items.Count == 0)
            {
                return Results.BadRequest(new { error = "Order must include at least one menu item." });
            }

            if (req.TipRate < 0 || req.TipRate > 0.50m)
            {
                return Results.BadRequest(new { error = "Tip rate must be between 0% and 50%." });
            }

            var menuLookup = MenuCatalog.ToDictionary(m => m.Id);
            var orderItems = new List<RestaurantOrderItem>();
            decimal subtotal = 0m;

            foreach (var item in req.Items)
            {
                if (item.Quantity <= 0 || item.Quantity > 50)
                {
                    return Results.BadRequest(new { error = $"Invalid quantity for item {item.MenuItemId}." });
                }

                if (!menuLookup.TryGetValue(item.MenuItemId, out var menuDish))
                {
                    return Results.BadRequest(new { error = $"Menu item {item.MenuItemId} not found." });
                }

                subtotal += menuDish.Price * item.Quantity;
                orderItems.Add(new RestaurantOrderItem
                {
                    MenuItemId = menuDish.Id,
                    Name = menuDish.Name,
                    UnitPrice = menuDish.Price,
                    Quantity = item.Quantity
                });
            }

            var tax = Math.Round(subtotal * VaMealsTaxRate, 2);
            var tipAmount = Math.Round(subtotal * req.TipRate, 2);
            var total = Math.Round(subtotal + tax + tipAmount, 2);
            var nextNum = 10001 + await db.RestaurantOrders.CountAsync();

            var order = new RestaurantOrder
            {
                ReferenceCode = $"POS-{nextNum}",
                TableName = string.IsNullOrWhiteSpace(req.TableName) ? "Table 1 — Patio" : req.TableName.Trim(),
                PaymentMethod = string.IsNullOrWhiteSpace(req.PaymentMethod) ? "Card (Tap / Chip)" : req.PaymentMethod.Trim(),
                Subtotal = Math.Round(subtotal, 2),
                Tax = tax,
                TipRate = req.TipRate,
                TipAmount = tipAmount,
                Total = total,
                CreatedAtUtc = DateTime.UtcNow,
                Items = orderItems
            };

            db.RestaurantOrders.Add(order);
            await db.SaveChangesAsync();

            return Results.Created($"/api/restaurant/orders/{order.Id}", order);
        });

        // DELETE /api/restaurant/orders/{id}
        group.MapDelete("/orders/{id:int}", async (int id, AppDbContext db) =>
        {
            var order = await db.RestaurantOrders.FindAsync(id);
            if (order is null) return Results.NotFound(new { error = "Order not found." });

            db.RestaurantOrders.Remove(order);
            await db.SaveChangesAsync();
            return Results.NoContent();
        });
    }
}
