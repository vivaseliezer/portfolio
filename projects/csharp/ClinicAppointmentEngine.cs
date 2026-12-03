using System;
using System.Collections.Generic;
using System.Linq;

namespace OrlandoVivas.CSharpLab
{
    public enum AppointmentStatus { Scheduled, CheckedIn, Completed, Cancelled }

    public class ClinicAppointment
    {
        public int Id { get; init; }
        public string PatientName { get; init; } = "";
        public string DoctorName { get; init; } = "";
        public DateTime Slot { get; init; }
        public decimal CoPay { get; init; }
        public bool CoPayPaid { get; set; }
        public AppointmentStatus Status { get; set; } = AppointmentStatus.Scheduled;
    }

    public class ClinicAppointmentEngine
    {
        private readonly List<ClinicAppointment> _schedule = new();
        private int _nextId = 1;

        public ClinicAppointment Schedule(string patient, string doctor, DateTime slot, decimal coPay)
        {
            bool conflict = _schedule.Any(a =>
                a.Status != AppointmentStatus.Cancelled &&
                a.DoctorName.Equals(doctor, StringComparison.OrdinalIgnoreCase) &&
                a.Slot == slot);

            if (conflict)
                throw new InvalidOperationException($"{doctor} already has an appointment at {slot:g}.");

            var appt = new ClinicAppointment
            {
                Id = _nextId++,
                PatientName = patient.Trim(),
                DoctorName = doctor.Trim(),
                Slot = slot,
                CoPay = coPay
            };
            _schedule.Add(appt);
            return appt;
        }

        public bool CollectCoPay(int appointmentId)
        {
            var appt = _schedule.FirstOrDefault(a => a.Id == appointmentId);
            if (appt is null) return false;
            appt.CoPayPaid = true;
            return true;
        }

        public decimal TotalCoPaysCollected() => _schedule.Where(a => a.CoPayPaid).Sum(a => a.CoPay);

        public static void RunDemo()
        {
            var clinic = new ClinicAppointmentEngine();
            var a1 = clinic.Schedule("Lucia Navarro", "Dr. Elena Morales", new DateTime(2026, 12, 3, 9, 0, 0), 35m);
            var a2 = clinic.Schedule("David Kim", "Dr. Marcus Chen", new DateTime(2026, 12, 3, 10, 30, 0), 50m);
            a1.Status = AppointmentStatus.CheckedIn;
            clinic.CollectCoPay(a1.Id);
            clinic.CollectCoPay(a2.Id);

            Console.WriteLine($"[Clinic] Scheduled: 2 | Co-Pays Collected: ${clinic.TotalCoPaysCollected():F2}");
        }
    }
}
