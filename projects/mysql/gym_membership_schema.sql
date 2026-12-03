-- ============================================================================
-- IronPeak Gym — Memberships, Check-Ins & Group Classes Schema (MySQL 8 · 3NF)
-- Author: Orlando Vivas
-- ============================================================================

CREATE DATABASE IF NOT EXISTS ironpeak_gym_db;
USE ironpeak_gym_db;

CREATE TABLE membership_plans (
    plan_id INT AUTO_INCREMENT PRIMARY KEY,
    plan_name ENUM('Basic', 'Pro', 'VIP') NOT NULL UNIQUE,
    monthly_fee DECIMAL(7,2) NOT NULL CHECK (monthly_fee > 0),
    includes_classes BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE members (
    member_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(140) NOT NULL UNIQUE,
    plan_id INT NOT NULL,
    joined_on DATE NOT NULL,
    account_status ENUM('Active', 'PastDue', 'Frozen') NOT NULL DEFAULT 'Active',
    FOREIGN KEY (plan_id) REFERENCES membership_plans(plan_id)
);

CREATE TABLE check_ins (
    checkin_id INT AUTO_INCREMENT PRIMARY KEY,
    member_id INT NOT NULL,
    checked_in_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE
);

CREATE TABLE group_classes (
    class_id INT AUTO_INCREMENT PRIMARY KEY,
    class_title VARCHAR(100) NOT NULL,
    coach_name VARCHAR(80) NOT NULL,
    schedule_time DATETIME NOT NULL,
    max_capacity INT NOT NULL CHECK (max_capacity > 0)
);

CREATE TABLE class_enrollments (
    enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
    class_id INT NOT NULL,
    member_id INT NOT NULL,
    UNIQUE KEY uq_class_member (class_id, member_id),
    FOREIGN KEY (class_id) REFERENCES group_classes(class_id) ON DELETE CASCADE,
    FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE
);

-- Analytical Query: Monthly Recurring Revenue (MRR) & Active Member Count by Plan
SELECT p.plan_name,
       COUNT(m.member_id) AS active_members,
       ROUND(SUM(p.monthly_fee), 2) AS monthly_recurring_revenue
FROM membership_plans p
LEFT JOIN members m ON p.plan_id = m.plan_id AND m.account_status = 'Active'
GROUP BY p.plan_id, p.plan_name
ORDER BY monthly_recurring_revenue DESC;
