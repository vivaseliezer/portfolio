using System;
using System.Collections.Generic;
using System.Linq;

namespace OrlandoVivas.CSharpLab
{
    public record HotelBooking(int RoomNumber, string GuestName, DateOnly CheckIn, DateOnly CheckOut, decimal NightlyRate, decimal TotalWithTax);

    public class HotelReservationManager
    {
        private const decimal OccupancyTax = 0.11m;
        private readonly List<HotelBooking> _bookings = new();

        public bool IsRoomAvailable(int roomNumber, DateOnly checkIn, DateOnly checkOut) =>
            !_bookings.Any(b => b.RoomNumber == roomNumber && checkIn < b.CheckOut && checkOut > b.CheckIn);

        public HotelBooking BookRoom(int roomNumber, string guestName, DateOnly checkIn, DateOnly checkOut, decimal nightlyRate)
        {
            int nights = checkOut.DayNumber - checkIn.DayNumber;
            if (nights <= 0) throw new ArgumentException("Check-out must be after check-in.");
            if (!IsRoomAvailable(roomNumber, checkIn, checkOut))
                throw new InvalidOperationException($"Room {roomNumber} is already booked for those dates.");

            decimal subtotal = nights * nightlyRate;
            decimal total = Math.Round(subtotal * (1m + OccupancyTax), 2);
            var booking = new HotelBooking(roomNumber, guestName.Trim(), checkIn, checkOut, nightlyRate, total);
            _bookings.Add(booking);
            return booking;
        }

        public static void RunDemo()
        {
            var hotel = new HotelReservationManager();
            var b1 = hotel.BookRoom(202, "Elena Ramirez", new DateOnly(2026, 12, 10), new DateOnly(2026, 12, 13), 239m);
            bool overlapFree = hotel.IsRoomAvailable(202, new DateOnly(2026, 12, 11), new DateOnly(2026, 12, 12));

            Console.WriteLine($"[Hotel] Room {b1.RoomNumber} booked for {b1.GuestName}: ${b1.TotalWithTax:F2} | Overlap Free? {overlapFree}");
        }
    }
}
