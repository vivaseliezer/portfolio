using System;

namespace OrlandoVivas.CSharpLab
{
    internal static class Program
    {
        private static void Main()
        {
            Console.WriteLine("=== Orlando Vivas — C# / .NET 10 Project Suite (11 Modules) ===\n");
            InventoryManager.RunDemo();
            Console.WriteLine();
            BankAccount.RunDemo();
            Console.WriteLine();
            TaskBoardManager.RunDemo();
            Console.WriteLine();
            SecurityToolkit.RunDemo();
            Console.WriteLine();
            ExpenseAnalytics.RunDemo();
            Console.WriteLine();
            MiniJsonApi.RunSelfCheck();
            Console.WriteLine();
            ClinicAppointmentEngine.RunDemo();
            Console.WriteLine();
            RestaurantPaymentPos.RunDemo();
            Console.WriteLine();
            HotelReservationManager.RunDemo();
            Console.WriteLine();
            GymMembershipBilling.RunDemo();
            Console.WriteLine();
            PriorityQueueAlgorithm.RunDemo();
            Console.WriteLine("\nAll 11 C# modules executed cleanly.");
        }
    }
}
