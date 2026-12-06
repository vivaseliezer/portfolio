using System.ComponentModel.DataAnnotations;

namespace OrlandoVivas.CloudApi.Models;

/// <summary>
/// SQL table entity representing a medical clinic appointment.
/// </summary>
public class ClinicAppointment
{
    public int Id { get; set; }

    [Required, MaxLength(24)]
    public string Time { get; set; } = string.Empty;

    [Required, MaxLength(120)]
    public string Patient { get; set; } = string.Empty;

    [Required, MaxLength(120)]
    public string Doctor { get; set; } = string.Empty;

    [Required, MaxLength(200)]
    public string Reason { get; set; } = string.Empty;

    /// <summary>Scheduled | CheckedIn | Completed</summary>
    [Required, MaxLength(24)]
    public string Status { get; set; } = "Scheduled";

    public decimal Copay { get; set; }

    public bool Paid { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}

/// <summary>
/// Request payload sent by the Clinic frontend when booking a new appointment.
/// </summary>
public record CreateAppointmentRequest(
    string Time,
    string Patient,
    string Doctor,
    string Reason,
    decimal Copay
);
