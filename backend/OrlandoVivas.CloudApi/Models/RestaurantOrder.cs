using System.ComponentModel.DataAnnotations;

namespace OrlandoVivas.CloudApi.Models;

/// <summary>
/// Menu item served by the Restaurant POS API (source of truth for prices).
/// </summary>
public record MenuItemDto(
    int Id,
    string Cat,
    string Name,
    decimal Price,
    string Ic,
    string Desc
);

/// <summary>
/// SQL table entity representing a completed Restaurant POS order.
/// </summary>
public class RestaurantOrder
{
    public int Id { get; set; }

    [Required, MaxLength(32)]
    public string ReferenceCode { get; set; } = string.Empty;

    [Required, MaxLength(80)]
    public string TableName { get; set; } = string.Empty;

    [Required, MaxLength(48)]
    public string PaymentMethod { get; set; } = "Card (Tap / Chip)";

    public decimal Subtotal { get; set; }
    public decimal Tax { get; set; }
    public decimal TipRate { get; set; }
    public decimal TipAmount { get; set; }
    public decimal Total { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;

    public List<RestaurantOrderItem> Items { get; set; } = new();
}

/// <summary>
/// Child SQL table entity linked via Foreign Key (OrderId) to RestaurantOrder.
/// </summary>
public class RestaurantOrderItem
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public int MenuItemId { get; set; }

    [Required, MaxLength(120)]
    public string Name { get; set; } = string.Empty;

    public decimal UnitPrice { get; set; }
    public int Quantity { get; set; }
}

public record OrderItemInput(int MenuItemId, int Quantity);

public record CreateOrderRequest(
    string TableName,
    string PaymentMethod,
    decimal TipRate,
    List<OrderItemInput> Items
);
