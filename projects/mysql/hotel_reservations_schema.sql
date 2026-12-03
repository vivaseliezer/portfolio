-- ============================================================================
-- Grand Vista Hotel — Rooms, Guest Reservations & Folios Schema (MySQL 8 · 3NF)
-- Author: Orlando Vivas
-- ============================================================================

CREATE DATABASE IF NOT EXISTS grand_vista_hotel_db;
USE grand_vista_hotel_db;

CREATE TABLE room_types (
    type_id INT AUTO_INCREMENT PRIMARY KEY,
    tier_name VARCHAR(60) NOT NULL UNIQUE,
    nightly_rate DECIMAL(8,2) NOT NULL CHECK (nightly_rate > 0),
    max_guests INT NOT NULL CHECK (max_guests > 0)
);

CREATE TABLE rooms (
    room_id INT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(10) NOT NULL UNIQUE,
    type_id INT NOT NULL,
    floor_num INT NOT NULL,
    status ENUM('Available', 'Occupied', 'Maintenance') NOT NULL DEFAULT 'Available',
    FOREIGN KEY (type_id) REFERENCES room_types(type_id)
);

CREATE TABLE guests (
    guest_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(140) NOT NULL UNIQUE,
    phone VARCHAR(24) NOT NULL
);

CREATE TABLE reservations (
    reservation_id INT AUTO_INCREMENT PRIMARY KEY,
    room_id INT NOT NULL,
    guest_id INT NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    total_folio DECIMAL(10,2) NOT NULL CHECK (total_folio >= 0),
    payment_status ENUM('Pending', 'Authorized', 'Paid', 'Cancelled') NOT NULL DEFAULT 'Pending',
    CHECK (check_out > check_in),
    FOREIGN KEY (room_id) REFERENCES rooms(room_id),
    FOREIGN KEY (guest_id) REFERENCES guests(guest_id)
);

-- Analytical Query: Revenue & Average Stay Length by Room Tier
SELECT rt.tier_name,
       COUNT(res.reservation_id) AS bookings,
       ROUND(AVG(DATEDIFF(res.check_out, res.check_in)), 1) AS avg_nights,
       ROUND(SUM(res.total_folio), 2) AS total_revenue
FROM room_types rt
INNER JOIN rooms r ON rt.type_id = r.type_id
INNER JOIN reservations res ON r.room_id = res.room_id
WHERE res.payment_status = 'Paid'
GROUP BY rt.type_id, rt.tier_name
ORDER BY total_revenue DESC;
