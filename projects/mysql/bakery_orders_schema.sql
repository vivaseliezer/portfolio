-- ============================================================================
-- La Espiga Bakery — Daily Oven Batches, Ingredients & Cake Orders (MySQL 8 · 3NF)
-- Author: Orlando Vivas
-- ============================================================================

CREATE DATABASE IF NOT EXISTS la_espiga_bakery_db;
USE la_espiga_bakery_db;

CREATE TABLE bakery_products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(120) NOT NULL UNIQUE,
    category ENUM('Pan Dulce', 'Artisan Bread', 'Pastries', 'Custom Cakes') NOT NULL,
    retail_price DECIMAL(7,2) NOT NULL CHECK (retail_price > 0),
    daily_stock INT NOT NULL DEFAULT 0 CHECK (daily_stock >= 0)
);

CREATE TABLE ingredients (
    ingredient_id INT AUTO_INCREMENT PRIMARY KEY,
    ingredient_name VARCHAR(80) NOT NULL UNIQUE,
    unit ENUM('kg', 'liters', 'units') NOT NULL,
    stock_on_hand DECIMAL(10,2) NOT NULL CHECK (stock_on_hand >= 0),
    reorder_threshold DECIMAL(10,2) NOT NULL
);

CREATE TABLE custom_cake_orders (
    cake_order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(120) NOT NULL,
    cake_size ENUM('6-inch', '8-inch', '10-inch') NOT NULL,
    flavor VARCHAR(80) NOT NULL,
    inscription VARCHAR(60),
    pickup_date DATE NOT NULL,
    price DECIMAL(8,2) NOT NULL CHECK (price > 0),
    payment_status ENUM('Deposit Paid', 'Paid in Full', 'Picked Up') NOT NULL DEFAULT 'Paid in Full'
);

-- Analytical Query: Low-Stock Ingredients Needing Morning Supplier Restock
SELECT ingredient_name,
       stock_on_hand,
       reorder_threshold,
       unit
FROM ingredients
WHERE stock_on_hand <= reorder_threshold
ORDER BY stock_on_hand ASC;
