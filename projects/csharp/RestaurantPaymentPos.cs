using System;
using System.Collections.Generic;
using System.Linq;

namespace OrlandoVivas.CSharpLab
{
    public record OrderLine(string DishName, decimal UnitPrice, int Quantity);

    public record PaymentReceipt(string ReferenceCode, int TableNumber, decimal Subtotal, decimal Tax, decimal Tip, decimal Total, string Method);

    public class RestaurantPaymentPos
    {
        private const decimal MealsTaxRate = 0.06m;
        private readonly List<OrderLine> _lines = new();
        public int TableNumber { get; }

        public RestaurantPaymentPos(int tableNumber)
        {
            TableNumber = tableNumber;
        }

        public void AddDish(string name, decimal price, int qty = 1)
        {
            if (price < 0 || qty <= 0) throw new ArgumentOutOfRangeException(nameof(qty));
            _lines.Add(new OrderLine(name, price, qty));
        }

        public PaymentReceipt ProcessPayment(decimal tipRate, string method = "Card")
        {
            decimal sub = _lines.Sum(l => l.UnitPrice * l.Quantity);
            decimal tax = Math.Round(sub * MealsTaxRate, 2);
            decimal tip = Math.Round(sub * tipRate, 2);
            decimal total = sub + tax + tip;
            string code = $"POS-T{TableNumber}-{DateTime.UtcNow:HHmmss}";
            return new PaymentReceipt(code, TableNumber, sub, tax, tip, total, method);
        }

        public static void RunDemo()
        {
            var pos = new RestaurantPaymentPos(tableNumber: 4);
            pos.AddDish("Carne Asada Platter", 19.50m, 2);
            pos.AddDish("Fresh Horchata", 4.50m, 2);
            pos.AddDish("Tres Leches Cake", 7.50m, 1);

            var receipt = pos.ProcessPayment(tipRate: 0.18m, method: "Tap Card");
            Console.WriteLine($"[RestaurantPOS] {receipt.ReferenceCode} | Sub: ${receipt.Subtotal:F2} | Tax: ${receipt.Tax:F2} | Tip: ${receipt.Tip:F2} | Total: ${receipt.Total:F2}");
        }
    }
}
