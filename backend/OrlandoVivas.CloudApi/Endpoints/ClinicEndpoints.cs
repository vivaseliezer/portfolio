using Microsoft.EntityFrameworkCore;
using OrlandoVivas.CloudApi.Data;
using OrlandoVivas.CloudApi.Models;

namespace OrlandoVivas.CloudApi.Endpoints;

public static class ClinicEndpoints
{
    public static void MapClinicEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/clinic").WithTags("Clinic Scheduling");

        // GET /api/clinic/appointments?doctor=All
        group.MapGet("/appointments", async (string? doctor, AppDbContext db) =>
        {
            var query = db.ClinicAppointments.AsNoTracking().AsQueryable();
            if (!string.IsNullOrWhiteSpace(doctor) && !doctor.Equals("All", StringComparison.OrdinalIgnoreCase))
            {
                query = query.Where(a => a.Doctor == doctor);
            }

            var list = await query.OrderBy(a => a.Id).ToListAsync();
            return Results.Ok(list);
        });

        // GET /api/clinic/stats
        group.MapGet("/stats", async (AppDbContext db) =>
        {
            var all = await db.ClinicAppointments.AsNoTracking().ToListAsync();
            return Results.Ok(new
            {
                total = all.Count,
                checkedIn = all.Count(a => a.Status == "CheckedIn"),
                completed = all.Count(a => a.Status == "Completed"),
                copaysCollected = all.Where(a => a.Paid).Sum(a => a.Copay)
            });
        });

        // POST /api/clinic/appointments
        group.MapPost("/appointments", async (CreateAppointmentRequest req, AppDbContext db) =>
        {
            if (string.IsNullOrWhiteSpace(req.Patient) || string.IsNullOrWhiteSpace(req.Doctor) || string.IsNullOrWhiteSpace(req.Reason))
            {
                return Results.BadRequest(new { error = "Patient, doctor, and reason are required." });
            }

            if (req.Copay < 0 || req.Copay > 2000)
            {
                return Results.BadRequest(new { error = "Co-pay must be between $0 and $2,000." });
            }

            var appt = new ClinicAppointment
            {
                Time = string.IsNullOrWhiteSpace(req.Time) ? "09:00 AM" : req.Time.Trim(),
                Patient = req.Patient.Trim(),
                Doctor = req.Doctor.Trim(),
                Reason = req.Reason.Trim(),
                Status = "Scheduled",
                Copay = Math.Round(req.Copay, 2),
                Paid = false,
                CreatedAtUtc = DateTime.UtcNow
            };

            db.ClinicAppointments.Add(appt);
            await db.SaveChangesAsync();
            return Results.Created($"/api/clinic/appointments/{appt.Id}", appt);
        });

        // PATCH /api/clinic/appointments/{id}/advance
        group.MapPatch("/appointments/{id:int}/advance", async (int id, AppDbContext db) =>
        {
            var appt = await db.ClinicAppointments.FindAsync(id);
            if (appt is null) return Results.NotFound(new { error = "Appointment not found." });

            appt.Status = appt.Status switch
            {
                "Scheduled" => "CheckedIn",
                "CheckedIn" => "Completed",
                _ => appt.Status
            };

            await db.SaveChangesAsync();
            return Results.Ok(appt);
        });

        // PATCH /api/clinic/appointments/{id}/pay
        group.MapPatch("/appointments/{id:int}/pay", async (int id, AppDbContext db) =>
        {
            var appt = await db.ClinicAppointments.FindAsync(id);
            if (appt is null) return Results.NotFound(new { error = "Appointment not found." });

            appt.Paid = true;
            await db.SaveChangesAsync();
            return Results.Ok(appt);
        });

        // DELETE /api/clinic/appointments/{id}
        group.MapDelete("/appointments/{id:int}", async (int id, AppDbContext db) =>
        {
            var appt = await db.ClinicAppointments.FindAsync(id);
            if (appt is null) return Results.NotFound(new { error = "Appointment not found." });

            db.ClinicAppointments.Remove(appt);
            await db.SaveChangesAsync();
            return Results.NoContent();
        });
    }
}
