-- ============================================================================
-- Sabor & Brasa — Restaurant Menu, Orders & Payments Schema (MySQL 8 · 3NF)
-- Author: Orlando Vivas
-- ============================================================================

CREATE DATABASE IF NOT EXISTS restaurant_pos_db;
USE restaurant_pos_db;

CREATE TABLE dining_tables (
    table_id INT AUTO_INCREMENT PRIMARY KEY,
    table_number VARCHAR(12) NOT NULL UNIQUE,
    zone ENUM('Patio', 'Main Hall', 'Window', 'VIP Booth', 'Counter') NOT NULL,
    capacity INT NOT NULL CHECK (capacity > 0)
);

CREATE TABLE menu_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    dish_name VARCHAR(120) NOT NULL,
    category ENUM('Starters', 'Mains', 'Drinks', 'Desserts') NOT NULL,
    unit_price DECIMAL(8,2) NOT NULL CHECK (unit_price >= 0),
    is_available BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    table_id INT NOT NULL,
    status ENUM('Open', 'In Kitchen', 'Served', 'Paid', 'Cancelled') NOT NULL DEFAULT 'Open',
    opened_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (table_id) REFERENCES dining_tables(table_id)
);

CREATE TABLE order_items (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(8,2) NOT NULL CHECK (unit_price >= 0),
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id)
);

CREATE TABLE payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL UNIQUE,
    method ENUM('Card', 'Cash', 'Mobile Pay') NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) NOT NULL,
    tip_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    total_paid DECIMAL(10,2) NOT NULL,
    paid_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);

-- Analytical Query: Top-Selling Dishes & Gross Sales by Category
SELECT m.category,
       m.dish_name,
       SUM(oi.quantity) AS units_sold,
       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS gross_sales
FROM order_items oi
INNER JOIN menu_items m ON oi.item_id = m.item_id
INNER JOIN orders o ON oi.order_id = o.order_id
WHERE o.status = 'Paid'
GROUP BY m.category, m.dish_name
ORDER BY gross_sales DESC;
