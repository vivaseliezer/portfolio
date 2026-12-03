-- ============================================================================
-- MedCare Clinic — Appointments, Doctors & Co-Pay Billing Schema (MySQL 8 · 3NF)
-- Author: Orlando Vivas
-- ============================================================================

CREATE DATABASE IF NOT EXISTS medcare_clinic_db;
USE medcare_clinic_db;

CREATE TABLE doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    specialty VARCHAR(80) NOT NULL,
    email VARCHAR(140) NOT NULL UNIQUE
);

CREATE TABLE patients (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    date_of_birth DATE NOT NULL,
    phone VARCHAR(24) NOT NULL,
    insurance_provider VARCHAR(80)
);

CREATE TABLE appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    scheduled_at DATETIME NOT NULL,
    visit_reason VARCHAR(200) NOT NULL,
    status ENUM('Scheduled', 'CheckedIn', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Scheduled',
    UNIQUE KEY uq_doctor_slot (doctor_id, scheduled_at),
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);

CREATE TABLE copay_payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL UNIQUE,
    amount DECIMAL(8,2) NOT NULL CHECK (amount >= 0),
    payment_method ENUM('Card', 'Cash', 'HSA/FSA') NOT NULL,
    paid_status ENUM('Pending', 'Paid', 'Refunded') NOT NULL DEFAULT 'Pending',
    paid_at TIMESTAMP NULL,
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE CASCADE
);

-- Analytical Query: Daily Clinic Schedule & Collected Co-Pays per Doctor
SELECT d.full_name AS doctor,
       d.specialty,
       COUNT(a.appointment_id) AS total_visits,
       COALESCE(SUM(CASE WHEN c.paid_status = 'Paid' THEN c.amount ELSE 0 END), 0) AS collected_copays
FROM doctors d
LEFT JOIN appointments a ON d.doctor_id = a.doctor_id
LEFT JOIN copay_payments c ON a.appointment_id = c.appointment_id
GROUP BY d.doctor_id, d.full_name, d.specialty
ORDER BY collected_copays DESC;
