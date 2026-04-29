-- ============================================================
-- 4.2 SQL QUERIES (PostgreSQL)
-- ============================================================

-- ----------------------------------------
-- Create Database
-- ----------------------------------------
-- Note: In PostgreSQL, CREATE DATABASE cannot use IF NOT EXISTS.
-- Run this from the `psql` shell or pgAdmin (not inside a transaction):

CREATE DATABASE btbs_db;

-- Connect to the database:
-- \c btbs_db

-- ----------------------------------------
-- Create Table (Bookings)
-- ----------------------------------------
-- PostgreSQL uses SERIAL instead of AUTO_INCREMENT
-- and NUMERIC instead of DECIMAL

CREATE TABLE IF NOT EXISTS bookings (
    booking_id    SERIAL PRIMARY KEY,
    user_id       INT,
    schedule_id   INT,
    booking_reference VARCHAR(20) UNIQUE,
    booking_date  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount  NUMERIC(10,2),
    booking_status VARCHAR(20),
    num_passengers INT
);

-- ----------------------------------------
-- Insert Query
-- ----------------------------------------

INSERT INTO bookings (user_id, schedule_id, booking_reference, total_amount, booking_status, num_passengers)
VALUES (1, 101, 'BTBS001', 1200.00, 'Confirmed', 2);

-- ----------------------------------------
-- View Records
-- ----------------------------------------

SELECT * FROM bookings;

-- ----------------------------------------
-- Update Status
-- ----------------------------------------

UPDATE bookings
SET booking_status = 'Cancelled'
WHERE booking_id = 1;

-- ----------------------------------------
-- Delete Record
-- ----------------------------------------

DELETE FROM bookings
WHERE booking_id = 1;

-- ----------------------------------------
-- Delete All Records
-- ----------------------------------------

DELETE FROM bookings;
