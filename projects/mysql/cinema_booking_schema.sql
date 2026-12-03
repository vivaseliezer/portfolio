-- ============================================================================
-- CineMax — Movie Catalog, Showtimes & Seat Reservation Schema (MySQL 8 · 3NF)
-- Author: Orlando Vivas
-- ============================================================================

CREATE DATABASE IF NOT EXISTS cinemax_db;
USE cinemax_db;

CREATE TABLE movies (
    movie_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    genre VARCHAR(60) NOT NULL,
    duration_min INT NOT NULL CHECK (duration_min > 0),
    rating DECIMAL(3,1) CHECK (rating BETWEEN 0 AND 10)
);

CREATE TABLE auditoriums (
    auditorium_id INT AUTO_INCREMENT PRIMARY KEY,
    screen_name VARCHAR(40) NOT NULL UNIQUE,
    format ENUM('Standard', 'IMAX', 'Dolby Atmos') NOT NULL DEFAULT 'Standard',
    seat_capacity INT NOT NULL CHECK (seat_capacity > 0)
);

CREATE TABLE showtimes (
    showtime_id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    auditorium_id INT NOT NULL,
    starts_at DATETIME NOT NULL,
    ticket_price DECIMAL(6,2) NOT NULL CHECK (ticket_price > 0),
    FOREIGN KEY (movie_id) REFERENCES movies(movie_id),
    FOREIGN KEY (auditorium_id) REFERENCES auditoriums(auditorium_id)
);

CREATE TABLE ticket_bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    showtime_id INT NOT NULL,
    customer_email VARCHAR(140) NOT NULL,
    seat_code VARCHAR(6) NOT NULL,
    total_paid DECIMAL(8,2) NOT NULL,
    booked_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_showtime_seat (showtime_id, seat_code),
    FOREIGN KEY (showtime_id) REFERENCES showtimes(showtime_id) ON DELETE CASCADE
);

-- Analytical Query: Box Office Revenue & Occupancy % by Movie
SELECT m.title,
       COUNT(tb.booking_id) AS tickets_sold,
       ROUND(SUM(tb.total_paid), 2) AS box_office_revenue
FROM movies m
INNER JOIN showtimes s ON m.movie_id = s.movie_id
LEFT JOIN ticket_bookings tb ON s.showtime_id = tb.showtime_id
GROUP BY m.movie_id, m.title
ORDER BY box_office_revenue DESC;
