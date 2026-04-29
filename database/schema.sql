-- ============================================================
-- BUS TICKET BOOKING SYSTEM (BTBS)
-- PostgreSQL Database Schema
-- DBMS Mini Project — Semester IV, B.E. CSE
-- ============================================================

-- Drop tables if they exist (for re-initialization)
DROP TABLE IF EXISTS cancellations CASCADE;
DROP TABLE IF EXISTS payments CASCADE;
DROP TABLE IF EXISTS passengers CASCADE;
DROP TABLE IF EXISTS booked_seats CASCADE;
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS seats CASCADE;
DROP TABLE IF EXISTS schedules CASCADE;
DROP TABLE IF EXISTS stops CASCADE;
DROP TABLE IF EXISTS routes CASCADE;
DROP TABLE IF EXISTS buses CASCADE;
DROP TABLE IF EXISTS admins CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================================
-- TABLE 1: users
-- ============================================================
CREATE TABLE users (
    user_id       SERIAL PRIMARY KEY,
    full_name     VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL UNIQUE,
    phone         VARCHAR(15)  NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    date_of_birth DATE,
    gender        VARCHAR(10)  CHECK (gender IN ('Male', 'Female', 'Other')),
    address       TEXT,
    is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLE 2: admins
-- ============================================================
CREATE TABLE admins (
    admin_id      SERIAL PRIMARY KEY,
    username      VARCHAR(50)  NOT NULL UNIQUE,
    email         VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name     VARCHAR(100) NOT NULL,
    created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLE 3: buses
-- ============================================================
CREATE TABLE buses (
    bus_id       SERIAL PRIMARY KEY,
    bus_number   VARCHAR(20)  NOT NULL UNIQUE,
    bus_name     VARCHAR(100) NOT NULL,
    bus_type     VARCHAR(20)  NOT NULL CHECK (bus_type IN ('AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper')),
    total_seats  INTEGER      NOT NULL CHECK (total_seats > 0),
    amenities    TEXT,
    is_active    BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLE 4: routes
-- ============================================================
CREATE TABLE routes (
    route_id             SERIAL PRIMARY KEY,
    route_name           VARCHAR(100) NOT NULL,
    source_city          VARCHAR(100) NOT NULL,
    destination_city     VARCHAR(100) NOT NULL,
    distance_km          NUMERIC(8,2) NOT NULL CHECK (distance_km > 0),
    estimated_duration   INTERVAL     NOT NULL,
    base_fare            NUMERIC(10,2) NOT NULL CHECK (base_fare > 0),
    is_active            BOOLEAN      NOT NULL DEFAULT TRUE
);

-- ============================================================
-- TABLE 5: stops
-- ============================================================
CREATE TABLE stops (
    stop_id               SERIAL PRIMARY KEY,
    route_id              INTEGER      NOT NULL REFERENCES routes(route_id) ON DELETE CASCADE,
    stop_name             VARCHAR(100) NOT NULL,
    stop_order            INTEGER      NOT NULL CHECK (stop_order > 0),
    arrival_offset_mins   INTEGER      NOT NULL DEFAULT 0,
    departure_offset_mins INTEGER      NOT NULL DEFAULT 0,
    CONSTRAINT chk_stop_timing CHECK (departure_offset_mins >= arrival_offset_mins),
    UNIQUE (route_id, stop_order)
);

-- ============================================================
-- TABLE 6: schedules
-- ============================================================
CREATE TABLE schedules (
    schedule_id      SERIAL PRIMARY KEY,
    bus_id           INTEGER       NOT NULL REFERENCES buses(bus_id) ON DELETE RESTRICT,
    route_id         INTEGER       NOT NULL REFERENCES routes(route_id) ON DELETE RESTRICT,
    departure_time   TIME          NOT NULL,
    arrival_time     TIME          NOT NULL,
    travel_date      DATE          NOT NULL,
    available_seats  INTEGER       NOT NULL CHECK (available_seats >= 0),
    fare_multiplier  NUMERIC(4,2)  NOT NULL DEFAULT 1.0 CHECK (fare_multiplier BETWEEN 0.5 AND 5.0),
    status           VARCHAR(20)   NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Cancelled', 'Completed')),
    created_at       TIMESTAMP     NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_times CHECK (arrival_time != departure_time),
    UNIQUE (bus_id, travel_date, departure_time)
);

-- ============================================================
-- TABLE 7: seats
-- ============================================================
CREATE TABLE seats (
    seat_id     SERIAL PRIMARY KEY,
    bus_id      INTEGER     NOT NULL REFERENCES buses(bus_id) ON DELETE CASCADE,
    seat_number VARCHAR(10) NOT NULL,
    seat_type   VARCHAR(20) NOT NULL DEFAULT 'Aisle' CHECK (seat_type IN ('Window', 'Aisle', 'Middle')),
    deck        VARCHAR(10) NOT NULL DEFAULT 'Lower' CHECK (deck IN ('Upper', 'Lower')),
    UNIQUE (bus_id, seat_number)
);

-- ============================================================
-- TABLE 8: bookings
-- ============================================================
CREATE TABLE bookings (
    booking_id        SERIAL PRIMARY KEY,
    user_id           INTEGER        NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT,
    schedule_id       INTEGER        NOT NULL REFERENCES schedules(schedule_id) ON DELETE RESTRICT,
    booking_reference VARCHAR(20)    NOT NULL UNIQUE,
    booking_date      TIMESTAMP      NOT NULL DEFAULT NOW(),
    total_amount      NUMERIC(10,2)  NOT NULL CHECK (total_amount > 0),
    booking_status    VARCHAR(20)    NOT NULL DEFAULT 'Confirmed' CHECK (booking_status IN ('Confirmed', 'Cancelled', 'Pending')),
    num_passengers    INTEGER        NOT NULL CHECK (num_passengers > 0),
    created_at        TIMESTAMP      NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLE 9: booked_seats
-- ============================================================
CREATE TABLE booked_seats (
    booked_seat_id SERIAL PRIMARY KEY,
    booking_id     INTEGER NOT NULL REFERENCES bookings(booking_id) ON DELETE CASCADE,
    seat_id        INTEGER NOT NULL REFERENCES seats(seat_id) ON DELETE RESTRICT,
    schedule_id    INTEGER NOT NULL REFERENCES schedules(schedule_id) ON DELETE RESTRICT,
    UNIQUE (seat_id, schedule_id)
);

-- ============================================================
-- TABLE 10: passengers
-- ============================================================
CREATE TABLE passengers (
    passenger_id SERIAL PRIMARY KEY,
    booking_id   INTEGER     NOT NULL REFERENCES bookings(booking_id) ON DELETE CASCADE,
    name         VARCHAR(100) NOT NULL,
    age          INTEGER      NOT NULL CHECK (age > 0 AND age <= 120),
    gender       VARCHAR(10)  CHECK (gender IN ('Male', 'Female', 'Other')),
    id_type      VARCHAR(30),
    id_number    VARCHAR(50)
);

-- ============================================================
-- TABLE 11: payments
-- ============================================================
CREATE TABLE payments (
    payment_id     SERIAL PRIMARY KEY,
    booking_id     INTEGER        NOT NULL UNIQUE REFERENCES bookings(booking_id) ON DELETE RESTRICT,
    amount         NUMERIC(10,2)  NOT NULL CHECK (amount > 0),
    payment_method VARCHAR(30)    NOT NULL CHECK (payment_method IN ('UPI', 'Card', 'NetBanking', 'Wallet', 'Cash')),
    payment_status VARCHAR(20)    NOT NULL DEFAULT 'Pending' CHECK (payment_status IN ('Success', 'Failed', 'Pending')),
    transaction_id VARCHAR(100)   UNIQUE,
    payment_date   TIMESTAMP      NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLE 12: cancellations
-- ============================================================
CREATE TABLE cancellations (
    cancellation_id   SERIAL PRIMARY KEY,
    booking_id        INTEGER        NOT NULL UNIQUE REFERENCES bookings(booking_id) ON DELETE RESTRICT,
    cancellation_date TIMESTAMP      NOT NULL DEFAULT NOW(),
    reason            TEXT,
    refund_amount     NUMERIC(10,2)  NOT NULL CHECK (refund_amount >= 0),
    refund_percentage INTEGER        NOT NULL DEFAULT 0 CHECK (refund_percentage BETWEEN 0 AND 100),
    refund_status     VARCHAR(20)    NOT NULL DEFAULT 'Pending' CHECK (refund_status IN ('Pending', 'Processed'))
);

-- ============================================================
-- INDEXES
-- ============================================================

-- Speed up bus search by route
CREATE INDEX idx_schedules_route_date ON schedules(route_id, travel_date);

-- Speed up user booking history lookup
CREATE INDEX idx_bookings_user_id ON bookings(user_id);

-- Speed up payment lookup
CREATE INDEX idx_payments_booking_id ON payments(booking_id);

-- Speed up seat lookup by bus
CREATE INDEX idx_seats_bus_id ON seats(bus_id);

-- Speed up available seat check
CREATE INDEX idx_booked_seats_schedule ON booked_seats(schedule_id);

-- Speed up route search
CREATE INDEX idx_routes_source_dest ON routes(source_city, destination_city);

-- Speed up schedule search (Composite)
CREATE INDEX idx_schedules_search_v2 ON schedules(travel_date, status, route_id);

-- Speed up booking history reporting
CREATE INDEX idx_bookings_date ON bookings(booking_date);

-- Speed up passenger lookup
CREATE INDEX idx_passengers_booking ON passengers(booking_id);

COMMENT ON TABLE users IS 'Stores registered user accounts';
COMMENT ON TABLE schedules IS 'Each row is a bus running on a specific route on a specific date';
COMMENT ON TABLE booked_seats IS 'Junction table tracking which seat is booked for which schedule';
