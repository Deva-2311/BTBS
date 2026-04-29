# BUS TICKET BOOKING SYSTEM (BTBS)
### DBMS Mini Project Report — Semester IV, B.E. Computer Science & Engineering

---

---

## STEP 1: PROJECT OVERVIEW

| Field | Details |
|---|---|
| **Project Title** | Bus Ticket Booking System (BTBS) |
| **Project Type** | Individual DBMS Mini Project |
| **Year / Semester** | 2nd Year / Semester IV |
| **Department** | B.E. Computer Science & Engineering |
| **Subject** | Database Management Systems (DBMS) |
| **Tech Stack** | PostgreSQL · NestJS · React (Vite) |
| **Backend Language** | TypeScript (NestJS Framework) |
| **Frontend Library** | React.js (Vite Bundler) |
| **Database** | PostgreSQL 16 |
| **Authentication** | JWT (JSON Web Token) + BCrypt |

### 1.1 What is BTBS?

The **Bus Ticket Booking System (BTBS)** is a fully working, full-stack web application that digitizes the entire process of booking bus tickets online. It allows passengers to search for available buses, view timings and fares, select their preferred seats, enter passenger details, make simulated payments, and receive a printable digital e-ticket.

The system also includes a complete **Admin Panel** for managing buses, routes, schedules, bookings, users, and generating reports.

### 1.2 Technology Stack Explanation

| Layer | Technology | Why Used |
|---|---|---|
| **Database** | PostgreSQL 16 | Relational DB with ACID compliance, supports triggers, views, functions |
| **Backend** | NestJS (Node.js) | Modular TypeScript framework, perfect for REST APIs |
| **Frontend** | React.js + Vite | Component-based UI, fast development with Vite bundler |
| **ORM** | TypeORM | Maps PostgreSQL tables to TypeScript entities |
| **Auth** | JWT + Passport.js | Industry-standard, stateless, role-based token authentication |
| **API Style** | REST API | Standard HTTP-based API design using GET/POST/PUT/DELETE |

### 1.3 Project Modules Summary

```
Bus Ticket Booking System
│
├── 👤 User Module
│   ├── Register / Login / Logout
│   ├── Profile Management
│   ├── Booking History
│   └── Ticket Download / Print
│
├── 🛡️ Admin Module
│   ├── Admin Login
│   ├── Dashboard with Stats
│   ├── Manage Buses / Routes / Schedules
│   ├── View All Bookings
│   └── Revenue Reports
│
├── 🚌 Bus Search & Booking Module
│   ├── Search by Source, Destination, Date
│   ├── View Available Buses & Fares
│   ├── Seat Selection (Interactive Map)
│   ├── Passenger Details Entry
│   └── Booking Confirmation
│
├── 🎫 Ticket & Payment Module
│   ├── Simulated Payment (UPI/Card/NetBanking/Wallet)
│   ├── Transaction Reference Generation
│   ├── Printable E-Ticket
│   └── Download Ticket
│
├── ❌ Cancellation Module
│   ├── Cancel Booking
│   ├── Time-based Refund Calculation
│   └── Cancellation Record Storage
│
└── 📊 Reports Module
    ├── Daily Booking Report
    ├── Revenue by Payment Method
    ├── Bus-wise Booking Report
    └── Admin Summary Dashboard
```

---

---

## STEP 2: PROBLEM STATEMENT

### 2.1 Existing System (Traditional / Manual)

In the traditional bus ticket booking system, passengers are required to:

- **Visit the bus stand** or a travel agency physically.
- **Wait in long queues** at ticket counters.
- **Inquire verbally** about bus schedules, seat availability, and fares.
- **Fill physical forms** for passenger details.
- **Carry paper tickets** which can be lost or damaged.
- Return to the counter again for **cancellations** or changes.

This approach is inefficient, time-consuming, and error-prone.

### 2.2 Drawbacks of the Existing System

| S.No | Drawback |
|---|---|
| 1 | No 24/7 availability — ticket counters have fixed hours |
| 2 | Manual record-keeping leads to human errors in seat allotment |
| 3 | No real-time seat availability information |
| 4 | Difficult to track booking history and revenue |
| 5 | Paper tickets can be lost, misplaced, or damaged |
| 6 | No centralized database — data scattered across counters |
| 7 | Cancellations require physical visit, causing delays |
| 8 | No digital payment support — only cash transactions |
| 9 | Report generation takes days — manual tallying required |
| 10 | No admin dashboard for management insights |

### 2.3 Proposed System (Online Bus Ticket Booking System)

The proposed **Bus Ticket Booking System (BTBS)** is a web-based application that solves all the above problems:

- **24/7 Availability** — users can book tickets anytime from anywhere.
- **Real-time Seat Availability** — live updates using triggers in PostgreSQL.
- **Automatic Fare Calculation** — calculated by PostgreSQL function `fn_calculate_fare()`.
- **Digital E-Ticket** — printable ticket generated after booking.
- **Simulated Payment** — UPI / Card / NetBanking / Wallet supported.
- **Easy Online Cancellation** — with automatic time-based refund logic.
- **Admin Dashboard** — real-time stats on bookings, revenue, and users.
- **Normalized Database** — eliminates data redundancy (3NF).
- **Role-Based Access Control** — separate portals for Users and Admins.

### 2.4 Comparison Table: Existing vs Proposed System

| Feature | Existing System | Proposed System (BTBS) |
|---|---|---|
| Availability | Limited (counter hours) | 24/7 online access |
| Seat Selection | Assigned manually | Interactive seat map |
| Fare Calculation | Manual | Automatic (PostgreSQL function) |
| Ticket | Paper ticket | Digital e-ticket (printable) |
| Cancellation | Visit counter | Online with auto-refund |
| Payment | Cash only | UPI, Card, NetBanking, Wallet |
| Booking History | No record for user | Full history viewable |
| Data Redundancy | High (manual files) | Zero (normalized DB) |
| Reports | Manual, slow | Auto-generated, real-time |
| Seat Updates | Manual | Auto-trigger in PostgreSQL |

---

---

## STEP 3: OBJECTIVES OF THE PROJECT

The Bus Ticket Booking System aims to achieve the following objectives:

### 3.1 Primary Objectives

1. **To design a normalized relational database** using PostgreSQL with all major database concepts — Primary Keys, Foreign Keys, UNIQUE and CHECK constraints, Triggers, Views, Functions, and Indexes.

2. **To implement a full-stack web application** using NestJS (backend) and React (frontend) that connects to a PostgreSQL database.

3. **To automate the ticket booking process** — from bus search to seat selection, payment, and e-ticket generation.

4. **To implement role-based access control** — separate portals for regular users and admins.

5. **To demonstrate DBMS triggers** that automatically update seat availability without manual intervention.

6. **To implement a simulated payment system** with transaction tracking and payment history.

7. **To generate admin reports** — daily bookings, revenue by payment method, and bus-wise occupancy.

8. **To allow users to download and print e-tickets** for their booked journeys.

9. **To implement safe ticket cancellation** with time-based refund calculation using a PostgreSQL function.

10. **To produce a complete DBMS project report** covering ER Diagram, Normalization, Data Dictionary, SQL Code, and Viva Q&A — suitable for semester evaluation.

### 3.2 Specific DBMS Learning Objectives

| # | Concept | Implementation in BTBS |
|---|---|---|
| 1 | Normalization | All 12 tables in 3NF |
| 2 | ER Diagram | 12 entities with full mapping |
| 3 | Primary Key | Every table has a SERIAL PK |
| 4 | Foreign Key | 10+ FK relationships |
| 5 | Triggers | 4 triggers (seat update, cancellation, booking ref) |
| 6 | Views | 5 views (available buses, revenue, occupancy) |
| 7 | Functions | 4 functions (fare, refund, reference, seat count) |
| 8 | Indexes | 6 indexes for performance |
| 9 | Constraints | CHECK, UNIQUE, DEFAULT, NOT NULL |
| 10 | Joins | INNER JOIN, LEFT JOIN in all reports |
| 11 | Aggregate Queries | COUNT, SUM, GROUP BY, HAVING |
| 12 | Subqueries | Used in reports and user lookups |

---

---

## STEP 4: FUNCTIONAL MODULES

The BTBS system is divided into 6 major functional modules:

---

### Module 1: User Module

This module handles everything related to the end user — registration, login, and profile management.

**Features:**
- **User Registration** — New users sign up with name, email, phone, password, gender, DOB, and address.
- **User Login** — Authenticated using email + password. JWT token issued on success.
- **User Logout** — Token cleared from browser storage.
- **Profile Management** — Users can view and update their profile information.
- **Booking History** — Users can see all their past and upcoming bookings.
- **Ticket Download/Print** — Users can view and print their e-ticket.

**Database Tables Used:** `users`

**APIs Used:**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users/profile`
- `PUT /api/users/profile`

---

### Module 2: Admin Module

This module gives administrators full control over the system's data and operations.

**Features:**
- **Admin Login** — Separate admin portal with username + password. Admin JWT role issued.
- **Dashboard** — Summary stats (total bookings, revenue, cancellations).
- **Manage Buses** — Add, edit, delete buses with details like bus number, type, and seat count.
- **Manage Routes** — Define bus routes (source, destination, distance, estimated duration, base fare).
- **Manage Schedules** — Assign buses to routes on specific dates, set departure/arrival times and fare multiplier.
- **View All Bookings** — See all user bookings with status.
- **Manage Users** — View all registered users.
- **Revenue Reports** — Daily, bus-wise, and payment-method reports.

**Database Tables Used:** `admins`, `buses`, `routes`, `schedules`, `bookings`, `users`

**APIs Used:**
- `POST /api/auth/admin-login`
- `GET/POST/PUT/DELETE /api/buses`
- `GET/POST/PUT/DELETE /api/routes`
- `GET/POST/PUT/DELETE /api/schedules`
- `GET /api/reports/summary`, `/daily`, `/revenue`, `/bus-wise`

---

### Module 3: Bus Search & Booking Module

This is the core module that enables users to find and book tickets.

**Features:**
- **Search Buses** — Filter buses by source city, destination city, and travel date.
- **View Available Buses** — See bus name, type, departure/arrival time, available seats, and fare.
- **Seat Selection** — Interactive seat map showing available, selected, and booked seats.
- **Passenger Details** — Enter name, age, gender, and ID proof for each passenger.
- **Booking Confirmation** — Confirmed booking with unique reference number (e.g., `BTBS-240401-0001`).

**Process Flow:**
```
Search → Bus List → Seat Map → Passenger Forms → Payment → Confirmation → Ticket
```

**Database Tables Used:** `schedules`, `buses`, `routes`, `seats`, `bookings`, `booked_seats`, `passengers`

**APIs Used:**
- `GET /api/schedules?source=&destination=&date=`
- `GET /api/seats/bus/:id`
- `POST /api/bookings`
- `GET /api/bookings/:id`

**PostgreSQL Trigger Involved:**
- `trg_reduce_seats_on_booking` — automatically reduces `available_seats` after each booking.

---

### Module 4: Payment Module

This module handles the simulated payment process.

**Features:**
- **Payment Method Selection** — UPI, Credit/Debit Card, Net Banking, Wallet.
- **Payment Processing** — Simulated with 95% success rate.
- **Transaction ID Generation** — Unique ID auto-generated (e.g., `TXN-UPI-1711987200000`).
- **Payment Status** — Success / Failed / Pending stored in database.
- **Payment History** — Each booking has exactly one payment record.

**Database Table Used:** `payments`

**APIs Used:**
- `POST /api/payments`
- `GET /api/payments/:id`

---

### Module 5: Ticket Cancellation Module

This module allows users to cancel their booked tickets with automatic refund calculation.

**Features:**
- **Cancel Booking** — User can cancel any confirmed booking from the booking history page.
- **Time-Based Refund Logic:**

| Time Before Travel | Refund Percentage |
|---|---|
| More than 48 hours | 90% refund |
| 24 – 48 hours | 75% refund |
| 12 – 24 hours | 50% refund |
| Less than 12 hours | 0% refund (no refund) |

- **Seat Restoration** — PostgreSQL trigger `trg_restore_seats_on_cancel` automatically adds the seats back.
- **Cancellation Record** — Stored in `cancellations` table with refund amount and status.

**Database Tables Used:** `cancellations`, `bookings`, `schedules`

**APIs Used:**
- `POST /api/cancellations`
- `DELETE /api/bookings/:id`

**PostgreSQL Trigger Involved:**
- `trg_restore_seats_on_cancel` — fires AFTER UPDATE on bookings when status changes to 'Cancelled'.
- `trg_auto_cancellation_record` — auto-creates cancellation entry with refund details.

---

### Module 6: Reports Module

This module provides business analytics to the admin.

**Features:**
- **Daily Bookings Report** — Count and revenue for each day (last 30 days).
- **Revenue by Payment Method** — Total revenue grouped by UPI, Card, NetBanking, Wallet.
- **Bus-wise Report** — Bookings and revenue per bus across all routes.
- **Admin Summary** — Total bookings, confirmed, cancelled, net revenue.

**Database Views Used:**
- `vw_admin_revenue_report` — daily revenue view
- `vw_bus_occupancy` — seat fill percentage per bus/schedule

**APIs Used:**
- `GET /api/reports/daily`
- `GET /api/reports/revenue`
- `GET /api/reports/bus-wise`
- `GET /api/reports/summary`

---

---

## STEP 5: DATABASE DESIGN

### 5.1 Design Approach

The database follows the **Relational Model** using **PostgreSQL**. The design goal was to create a **fully normalized schema** (3NF) that:
- Eliminates data redundancy
- Maintains referential integrity through foreign keys
- Supports all booking operations via SQL

### 5.2 Database: `btbs_db`

**Total Tables: 12**

| # | Table Name | Purpose |
|---|---|---|
| 1 | `users` | Stores all registered passengers |
| 2 | `admins` | Admin login credentials |
| 3 | `buses` | Bus fleet details |
| 4 | `routes` | Source-to-destination route definitions |
| 5 | `stops` | Intermediate stops on a route |
| 6 | `schedules` | A specific bus running on a route on a date |
| 7 | `seats` | All physical seats per bus |
| 8 | `bookings` | Master booking record |
| 9 | `booked_seats` | Which seats are booked for which schedule |
| 10 | `passengers` | Per-passenger details per booking |
| 11 | `payments` | Payment record per booking |
| 12 | `cancellations` | Cancellation and refund record |

---

### 5.3 Table Schemas

#### TABLE 1: `users`
```sql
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
```

#### TABLE 2: `admins`
```sql
CREATE TABLE admins (
    admin_id      SERIAL PRIMARY KEY,
    username      VARCHAR(50)  NOT NULL UNIQUE,
    email         VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name     VARCHAR(100) NOT NULL,
    created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);
```

#### TABLE 3: `buses`
```sql
CREATE TABLE buses (
    bus_id       SERIAL PRIMARY KEY,
    bus_number   VARCHAR(20)  NOT NULL UNIQUE,
    bus_name     VARCHAR(100) NOT NULL,
    bus_type     VARCHAR(20)  NOT NULL
        CHECK (bus_type IN ('AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper')),
    total_seats  INTEGER      NOT NULL CHECK (total_seats > 0),
    amenities    TEXT,
    is_active    BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMP    NOT NULL DEFAULT NOW()
);
```

#### TABLE 4: `routes`
```sql
CREATE TABLE routes (
    route_id             SERIAL PRIMARY KEY,
    route_name           VARCHAR(100)  NOT NULL,
    source_city          VARCHAR(100)  NOT NULL,
    destination_city     VARCHAR(100)  NOT NULL,
    distance_km          NUMERIC(8,2)  NOT NULL CHECK (distance_km > 0),
    estimated_duration   INTERVAL      NOT NULL,
    base_fare            NUMERIC(10,2) NOT NULL CHECK (base_fare > 0),
    is_active            BOOLEAN       NOT NULL DEFAULT TRUE
);
```

#### TABLE 5: `stops`
```sql
CREATE TABLE stops (
    stop_id               SERIAL PRIMARY KEY,
    route_id              INTEGER      NOT NULL REFERENCES routes(route_id) ON DELETE CASCADE,
    stop_name             VARCHAR(100) NOT NULL,
    stop_order            INTEGER      NOT NULL CHECK (stop_order > 0),
    arrival_offset_mins   INTEGER      NOT NULL DEFAULT 0,
    departure_offset_mins INTEGER      NOT NULL DEFAULT 0,
    UNIQUE (route_id, stop_order)
);
```

#### TABLE 6: `schedules`
```sql
CREATE TABLE schedules (
    schedule_id      SERIAL PRIMARY KEY,
    bus_id           INTEGER       NOT NULL REFERENCES buses(bus_id),
    route_id         INTEGER       NOT NULL REFERENCES routes(route_id),
    departure_time   TIME          NOT NULL,
    arrival_time     TIME          NOT NULL,
    travel_date      DATE          NOT NULL,
    available_seats  INTEGER       NOT NULL CHECK (available_seats >= 0),
    fare_multiplier  NUMERIC(4,2)  NOT NULL DEFAULT 1.0,
    status           VARCHAR(20)   NOT NULL DEFAULT 'Active'
        CHECK (status IN ('Active', 'Cancelled', 'Completed')),
    created_at       TIMESTAMP     NOT NULL DEFAULT NOW(),
    UNIQUE (bus_id, travel_date, departure_time)
);
```

#### TABLE 7: `seats`
```sql
CREATE TABLE seats (
    seat_id     SERIAL PRIMARY KEY,
    bus_id      INTEGER     NOT NULL REFERENCES buses(bus_id) ON DELETE CASCADE,
    seat_number VARCHAR(10) NOT NULL,
    seat_type   VARCHAR(20) NOT NULL DEFAULT 'Aisle'
        CHECK (seat_type IN ('Window', 'Aisle', 'Middle')),
    deck        VARCHAR(10) NOT NULL DEFAULT 'Lower'
        CHECK (deck IN ('Upper', 'Lower')),
    UNIQUE (bus_id, seat_number)
);
```

#### TABLE 8: `bookings`
```sql
CREATE TABLE bookings (
    booking_id        SERIAL PRIMARY KEY,
    user_id           INTEGER        NOT NULL REFERENCES users(user_id),
    schedule_id       INTEGER        NOT NULL REFERENCES schedules(schedule_id),
    booking_reference VARCHAR(20)    NOT NULL UNIQUE,
    booking_date      TIMESTAMP      NOT NULL DEFAULT NOW(),
    total_amount      NUMERIC(10,2)  NOT NULL CHECK (total_amount > 0),
    booking_status    VARCHAR(20)    NOT NULL DEFAULT 'Confirmed'
        CHECK (booking_status IN ('Confirmed', 'Cancelled', 'Pending')),
    num_passengers    INTEGER        NOT NULL CHECK (num_passengers > 0),
    created_at        TIMESTAMP      NOT NULL DEFAULT NOW()
);
```

#### TABLE 9: `booked_seats`
```sql
CREATE TABLE booked_seats (
    booked_seat_id SERIAL PRIMARY KEY,
    booking_id     INTEGER NOT NULL REFERENCES bookings(booking_id) ON DELETE CASCADE,
    seat_id        INTEGER NOT NULL REFERENCES seats(seat_id),
    schedule_id    INTEGER NOT NULL REFERENCES schedules(schedule_id),
    UNIQUE (seat_id, schedule_id)
);
```

#### TABLE 10: `passengers`
```sql
CREATE TABLE passengers (
    passenger_id SERIAL PRIMARY KEY,
    booking_id   INTEGER      NOT NULL REFERENCES bookings(booking_id) ON DELETE CASCADE,
    name         VARCHAR(100) NOT NULL,
    age          INTEGER      NOT NULL CHECK (age > 0 AND age <= 120),
    gender       VARCHAR(10)  CHECK (gender IN ('Male', 'Female', 'Other')),
    id_type      VARCHAR(30),
    id_number    VARCHAR(50)
);
```

#### TABLE 11: `payments`
```sql
CREATE TABLE payments (
    payment_id     SERIAL PRIMARY KEY,
    booking_id     INTEGER        NOT NULL UNIQUE REFERENCES bookings(booking_id),
    amount         NUMERIC(10,2)  NOT NULL CHECK (amount > 0),
    payment_method VARCHAR(30)    NOT NULL
        CHECK (payment_method IN ('UPI', 'Card', 'NetBanking', 'Wallet')),
    payment_status VARCHAR(20)    NOT NULL DEFAULT 'Pending'
        CHECK (payment_status IN ('Success', 'Failed', 'Pending')),
    transaction_id VARCHAR(100)   UNIQUE,
    payment_date   TIMESTAMP      NOT NULL DEFAULT NOW()
);
```

#### TABLE 12: `cancellations`
```sql
CREATE TABLE cancellations (
    cancellation_id   SERIAL PRIMARY KEY,
    booking_id        INTEGER        NOT NULL UNIQUE REFERENCES bookings(booking_id),
    cancellation_date TIMESTAMP      NOT NULL DEFAULT NOW(),
    reason            TEXT,
    refund_amount     NUMERIC(10,2)  NOT NULL CHECK (refund_amount >= 0),
    refund_percentage INTEGER        NOT NULL DEFAULT 0
        CHECK (refund_percentage BETWEEN 0 AND 100),
    refund_status     VARCHAR(20)    NOT NULL DEFAULT 'Pending'
        CHECK (refund_status IN ('Pending', 'Processed'))
);
```

---

### 5.4 Indexes

```sql
-- Speed up bus search
CREATE INDEX idx_schedules_route_date ON schedules(route_id, travel_date);
-- Speed up user booking history
CREATE INDEX idx_bookings_user_id     ON bookings(user_id);
-- Speed up payment lookup
CREATE INDEX idx_payments_booking_id  ON payments(booking_id);
-- Speed up seat fetch per bus
CREATE INDEX idx_seats_bus_id         ON seats(bus_id);
-- Speed up booked seats per schedule
CREATE INDEX idx_booked_seats_schedule ON booked_seats(schedule_id);
-- Speed up route search
CREATE INDEX idx_routes_source_dest   ON routes(source_city, destination_city);
```

---

### 5.5 PostgreSQL Triggers

#### Trigger 1: Auto-Reduce Seats After Booking
```sql
CREATE OR REPLACE FUNCTION trg_fn_reduce_seats() RETURNS TRIGGER AS $$
BEGIN
    UPDATE schedules
    SET available_seats = available_seats - NEW.num_passengers
    WHERE schedule_id = NEW.schedule_id
      AND available_seats >= NEW.num_passengers;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Not enough seats available';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_reduce_seats_on_booking
AFTER INSERT ON bookings
FOR EACH ROW EXECUTE FUNCTION trg_fn_reduce_seats();
```
> **Purpose:** Automatically decrements `available_seats` in `schedules` after every new booking.

---

#### Trigger 2: Restore Seats on Cancellation
```sql
CREATE OR REPLACE FUNCTION trg_fn_restore_seats() RETURNS TRIGGER AS $$
BEGIN
    IF NEW.booking_status = 'Cancelled' AND OLD.booking_status != 'Cancelled' THEN
        UPDATE schedules
        SET available_seats = available_seats + OLD.num_passengers
        WHERE schedule_id = OLD.schedule_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_restore_seats_on_cancel
AFTER UPDATE OF booking_status ON bookings
FOR EACH ROW EXECUTE FUNCTION trg_fn_restore_seats();
```
> **Purpose:** Restores seat count when a booking is cancelled.

---

#### Trigger 3: Auto-Generate Booking Reference
```sql
CREATE OR REPLACE FUNCTION trg_fn_set_booking_ref() RETURNS TRIGGER AS $$
BEGIN
    IF NEW.booking_reference IS NULL THEN
        NEW.booking_reference := fn_generate_booking_reference();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_set_booking_reference
BEFORE INSERT ON bookings
FOR EACH ROW EXECUTE FUNCTION trg_fn_set_booking_ref();
```
> **Purpose:** Auto-generates a booking reference like `BTBS-240401-0001` before every INSERT.

---

### 5.6 PostgreSQL Functions

#### Function 1: Calculate Fare
```sql
CREATE OR REPLACE FUNCTION fn_calculate_fare(
    p_route_id INTEGER, p_schedule_id INTEGER, p_num_passengers INTEGER
) RETURNS NUMERIC AS $$
DECLARE
    v_base_fare NUMERIC; v_multiplier NUMERIC;
BEGIN
    SELECT r.base_fare, s.fare_multiplier INTO v_base_fare, v_multiplier
    FROM routes r JOIN schedules s ON s.route_id = r.route_id
    WHERE r.route_id = p_route_id AND s.schedule_id = p_schedule_id;
    RETURN ROUND(v_base_fare * v_multiplier * p_num_passengers, 2);
END;
$$ LANGUAGE plpgsql;
```

#### Function 2: Calculate Refund
```sql
CREATE OR REPLACE FUNCTION fn_calculate_refund(p_booking_id INTEGER)
RETURNS TABLE(refund_amount NUMERIC, refund_percentage INTEGER) AS $$
DECLARE
    v_travel_date DATE; v_total_amount NUMERIC; v_hours_left NUMERIC; v_pct INTEGER;
BEGIN
    SELECT s.travel_date, bk.total_amount INTO v_travel_date, v_total_amount
    FROM bookings bk JOIN schedules s ON bk.schedule_id = s.schedule_id
    WHERE bk.booking_id = p_booking_id;
    v_hours_left := EXTRACT(EPOCH FROM (v_travel_date::TIMESTAMP - NOW())) / 3600;
    IF    v_hours_left > 48 THEN v_pct := 90;
    ELSIF v_hours_left > 24 THEN v_pct := 75;
    ELSIF v_hours_left > 12 THEN v_pct := 50;
    ELSE                         v_pct := 0;
    END IF;
    refund_amount := ROUND(v_total_amount * v_pct / 100.0, 2);
    refund_percentage := v_pct;
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql;
```

---

### 5.7 PostgreSQL Views

#### View 1: Available Buses
```sql
CREATE OR REPLACE VIEW vw_available_buses AS
SELECT s.schedule_id, b.bus_name, b.bus_type, b.amenities,
       r.source_city, r.destination_city, r.distance_km,
       s.travel_date, s.departure_time, s.arrival_time,
       s.available_seats,
       ROUND(r.base_fare * s.fare_multiplier, 2) AS fare
FROM schedules s
JOIN buses  b ON s.bus_id   = b.bus_id
JOIN routes r ON s.route_id = r.route_id
WHERE s.status = 'Active' AND s.available_seats > 0 AND s.travel_date >= CURRENT_DATE;
```

#### View 2: User Booking History
```sql
CREATE OR REPLACE VIEW vw_user_booking_history AS
SELECT bk.booking_reference, u.full_name, u.email,
       r.source_city, r.destination_city, s.travel_date,
       s.departure_time, b.bus_name, bk.total_amount, bk.booking_status,
       p.payment_method, p.transaction_id
FROM bookings bk
JOIN users     u ON bk.user_id     = u.user_id
JOIN schedules s ON bk.schedule_id = s.schedule_id
JOIN routes    r ON s.route_id     = r.route_id
JOIN buses     b ON s.bus_id       = b.bus_id
LEFT JOIN payments p ON bk.booking_id = p.booking_id;
```

---

---

## STEP 6: ER DIAGRAM EXPLANATION

### 6.1 What is an ER Diagram?

An **Entity-Relationship (ER) Diagram** is a visual representation of the database structure. It shows:
- **Entities** (tables)
- **Attributes** (columns of each table)
- **Relationships** (connections between tables)
- **Cardinality** (how many records in one table relate to another)

---

### 6.2 Entities and Their Attributes

| Entity | Key Attributes |
|---|---|
| **USERS** | user_id (PK), full_name, email, phone, password_hash, gender, date_of_birth, is_active |
| **ADMINS** | admin_id (PK), username, email, password_hash, full_name |
| **BUSES** | bus_id (PK), bus_number, bus_name, bus_type, total_seats, amenities |
| **ROUTES** | route_id (PK), source_city, destination_city, distance_km, estimated_duration, base_fare |
| **STOPS** | stop_id (PK), route_id (FK), stop_name, stop_order, arrival_offset_mins |
| **SCHEDULES** | schedule_id (PK), bus_id (FK), route_id (FK), travel_date, departure_time, arrival_time, available_seats, fare_multiplier |
| **SEATS** | seat_id (PK), bus_id (FK), seat_number, seat_type, deck |
| **BOOKINGS** | booking_id (PK), user_id (FK), schedule_id (FK), booking_reference, total_amount, booking_status, num_passengers |
| **BOOKED_SEATS** | booked_seat_id (PK), booking_id (FK), seat_id (FK), schedule_id (FK) |
| **PASSENGERS** | passenger_id (PK), booking_id (FK), name, age, gender, id_type, id_number |
| **PAYMENTS** | payment_id (PK), booking_id (FK), amount, payment_method, payment_status, transaction_id |
| **CANCELLATIONS** | cancellation_id (PK), booking_id (FK), refund_amount, refund_percentage, refund_status |

---

### 6.3 ER Diagram (Textual Representation)

```
┌──────────┐         ┌──────────────┐         ┌───────────────┐
│  USERS   │───1:M───│   BOOKINGS   │───M:1───│   SCHEDULES   │
│(user_id) │         │(booking_id)  │         │(schedule_id)  │
└──────────┘         └──────┬───────┘         └──┬────────────┘
                            │                     │
                    ┌───────┴────────┐       ┌────┴──────┐
                    │               │        │           │
              ┌─────▼────┐  ┌──────▼────┐  ┌▼──────┐  ┌▼──────┐
              │PASSENGERS│  │BOOKED_SEATS│  │ BUSES │  │ROUTES │
              └──────────┘  └─────┬──────┘  └───┬───┘  └───┬───┘
                                  │              │           │
                            ┌─────▼─────┐  ┌───▼────┐  ┌──▼────┐
                            │   SEATS   │  │  SEATS │  │ STOPS │
                            └───────────┘  └────────┘  └───────┘
                            
 BOOKINGS ──1:1── PAYMENTS
 BOOKINGS ──1:1── CANCELLATIONS
```

---

### 6.4 Relationships and Cardinality

| Relationship | Type | Explanation |
|---|---|---|
| USER → BOOKINGS | **One-to-Many (1:M)** | One user can make many bookings. But one booking belongs to only one user. |
| SCHEDULE → BOOKINGS | **One-to-Many (1:M)** | One schedule can have many bookings (different passengers on same bus). |
| BOOKING → PASSENGERS | **One-to-Many (1:M)** | One booking can have 1 or more passengers (e.g., family booking). |
| BOOKING → BOOKED_SEATS | **One-to-Many (1:M)** | One booking can reserve multiple seats. |
| BOOKING → PAYMENTS | **One-to-One (1:1)** | Each booking has exactly one payment record. |
| BOOKING → CANCELLATIONS | **One-to-One (1:1)** | A booking can have at most one cancellation record. |
| BUS → SCHEDULES | **One-to-Many (1:M)** | One bus can run on many different schedules (different dates/routes). |
| ROUTE → SCHEDULES | **One-to-Many (1:M)** | One route can have multiple scheduled trips. |
| BUS → SEATS | **One-to-Many (1:M)** | One bus has many physical seats (e.g., 40 seats per bus). |
| ROUTE → STOPS | **One-to-Many (1:M)** | One route passes through multiple stops. |
| SEAT → BOOKED_SEATS | **One-to-Many (1:M)** | One seat can be booked across many dates/schedules. |

---

### 6.5 Cardinality Explanation (Simple DBMS Language)

> **Suitable for Viva Explanation:**

- **USER to BOOKING** → *"One user can make many bookings. This is a one-to-many relationship."*

- **SCHEDULE to BOOKING** → *"One schedule (a bus on a specific date) can have multiple bookings from different users."*

- **BOOKING to PAYMENT** → *"Each booking has one and only one payment. This is a one-to-one relationship enforced by a UNIQUE constraint on booking_id in the payments table."*

- **BUS to SEATS** → *"A bus with 40 seats has 40 rows in the seats table, all linked by bus_id. One-to-many."*

- **ROUTE to STOPS** → *"A route from Chennai to Coimbatore may have intermediate stops like Vellore and Salem. Each stop is a row in the stops table linked to this route."*

- **BOOKING to PASSENGERS** → *"If a user books 3 seats, there are 3 rows in the passengers table — one for each traveller."*

---

### 6.6 Foreign Key Relationship Map

```
users.user_id       ←── bookings.user_id
schedules.schedule_id ←── bookings.schedule_id
bookings.booking_id   ←── payments.booking_id
bookings.booking_id   ←── cancellations.booking_id
bookings.booking_id   ←── passengers.booking_id
bookings.booking_id   ←── booked_seats.booking_id
buses.bus_id          ←── schedules.bus_id
routes.route_id       ←── schedules.route_id
buses.bus_id          ←── seats.bus_id
routes.route_id       ←── stops.route_id
seats.seat_id         ←── booked_seats.seat_id
schedules.schedule_id ←── booked_seats.schedule_id
```

---

---

## STEP 7: USER EXPERIENCE (UX) IMMERSION

### 7.1 Design Philosophy: "Glassmorphic Night Drive"

BTBS uses a premium **Glassmorphic** design system, inspired by modern "Night Drive" aesthetics. This design language emphasizes depth, transparency, and vibrant neon accents to create a high-end feel.

| Element | Description |
|---|---|
| **Backdrop Blur** | Cards use `backdrop-filter: blur(12px)` for a frosted-glass effect. |
| **Gradients** | Primary actions utilize vibrant Amethyst Purple to Electric Teal gradients. |
| **Micro-Animations** | Integrated `framer-motion` for smooth page transitions and interactive hover states. |
| **Dark Mode** | Optimized for eye comfort with deep carbon backgrounds and high-contrast typography. |

### 7.2 Key UX Innovations

1. **Interactive Seat Floor Plan**:
   - Realistic dual-deck bus layout.
   - Real-time seat status feedback (Available, Selected, Booked).
   - Touch-optimized seat selection for mobile responsiveness.

2. **Smart Search Hub**:
   - Centralized search controls with quick-select options for frequent cities.
   - Live schedule filtering and real-time fare calculation.

3. **Celebratory Confirmation**:
   - Booking confirmation page with celebratory animations.
   - Immediate access to printable digital e-tickets.

4. **Atomic Component Library**:
   - Built with reusable UI primitives (Card, Button, Badge, Input).
   - Ensures consistent aesthetics across the entire user journey.

### 7.3 Frontend Architecture

The frontend is built with **React 18** and **Vite**, utilizing **Lucide React** for consistent iconography and **Framer Motion** for premium physics-based animations. It communicates with the NestJS backend via a standardized Axios-based API service.

---

*End of Steps 1–7*

*Steps 8–13 (Normalization, Data Dictionary, SQL Code, Backend Code, Sample Outputs, Viva Q&A) are available in separate documentation files.*
