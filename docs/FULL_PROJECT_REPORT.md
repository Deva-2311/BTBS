# BUS TICKET BOOKING SYSTEM (BTBS)
## Full DBMS Mini-Project Report
### B.E. Computer Science & Engineering — Semester IV
### Subject: Database Management Systems (DBMS)

---

> **Student:** Devprasath
> **Project:** Bus Ticket Booking System (BTBS)
> **Tech Stack:** PostgreSQL 16 · NestJS · React (Vite)
> **Database:** 12 Normalized Tables (3NF) · 4 Triggers · 4 Functions · 5 Views · 6 Indexes

---

## TABLE OF CONTENTS

1. Abstract
2. Introduction
3. Problem Statement
4. Objectives
5. System Architecture
6. Module Description
7. Database Design — ER Diagram & Schema
8. Normalization (1NF → 2NF → 3NF)
9. DBMS Concepts Implemented
10. SQL Code — Key Queries
11. Conclusion
12. Future Enhancements

---

---

## 1. ABSTRACT

The **Bus Ticket Booking System (BTBS)** is a full-stack web application developed as a DBMS mini-project for Semester IV of B.E. Computer Science & Engineering. The system digitizes the complete lifecycle of bus ticket booking — from passenger registration and bus search to seat selection, payment processing, e-ticket generation, and online cancellation.

The backend is powered by **PostgreSQL 16**, a robust open-source relational database management system that provides ACID-compliant transaction support, advanced constraint enforcement, stored functions, triggers, and views. The application backend is built using **NestJS** (a TypeScript-based Node.js framework), and the frontend is a dynamic single-page application built with **React** and **Vite**.

The database schema is fully normalized to **Third Normal Form (3NF)**, comprising **12 relational tables**. The system demonstrates the practical application of core DBMS concepts including Primary Keys, Foreign Keys, UNIQUE constraints, CHECK constraints, Indexes for performance optimization, Triggers for automated business logic, Views for reporting, and Stored Functions for reusable computed operations.

BTBS provides a premium, glassmorphic user interface with real-time seat availability, role-based access control (RBAC) for passengers and administrators, and a comprehensive admin dashboard with business intelligence analytics.

---

---

## 2. INTRODUCTION

### 2.1 Background

Bus transportation remains one of the most widely used modes of travel in India, particularly for intercity travel. Despite its scale, traditional bus booking involves physical visits to ticket counters, manual record-keeping, and paper-based processes — all of which are inefficient, error-prone, and inaccessible to a modern, digital-first user base.

The advent of online booking platforms has revolutionized travel — yet many state-level transport systems and private operators still lack robust digital infrastructure. This project proposes and implements a complete digital solution for bus ticket booking.

### 2.2 Scope of the Project

BTBS covers the full end-to-end journey:

```
User Registration
       ↓
Search for Buses (by Source, Destination, Date)
       ↓
View Available Schedules & Fares
       ↓
Interactive Seat Selection
       ↓
Passenger Details Entry (multi-passenger)
       ↓
Simulated Payment (UPI / Card / NetBanking / Wallet)
       ↓
Booking Confirmation + Booking Reference (PNR)
       ↓
Digital E-Ticket (printable)
       ↓
Online Cancellation with Time-Based Refund
```

On the administrative side:
- Admin login (separate RBAC portal)
- Fleet, route, and schedule management
- Business analytics dashboard
- Revenue and occupancy reports

### 2.3 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Database** | PostgreSQL 16 | Relational DBMS with ACID, triggers, views, functions |
| **Backend** | NestJS (TypeScript) | REST API, business logic, JWT auth |
| **ORM** | TypeORM | Entity mapping, query building |
| **Frontend** | React + Vite | Component-based UI, SPA routing |
| **Auth** | JWT + BCrypt | Stateless authentication, secure password hashing |
| **UI Library** | Framer Motion + Lucide React | Animations, iconography |

---

---

## 3. PROBLEM STATEMENT

### 3.1 Existing System — Traditional Booking

In the current traditional system, passengers must:

1. **Visit the bus stand** or a travel agency physically.
2. **Wait in queues** at ticket counters, especially during peak season.
3. **Inquire verbally** about schedules, seat availability, and fares.
4. **Fill physical forms** for passenger details.
5. **Carry paper tickets** that can be lost, damaged, or forged.
6. **Return to the counter** for cancellations, which involves manual refund processing.

### 3.2 Drawbacks Identified

| # | Drawback |
|---|---|
| 1 | No 24/7 availability — ticket counters have fixed working hours |
| 2 | Manual record-keeping leads to human errors and double-booking |
| 3 | No real-time seat availability information for passengers |
| 4 | Difficult to maintain booking history and generate management reports |
| 5 | Paper tickets can be lost, misplaced, or easily duplicated (forged) |
| 6 | No centralized database — data scattered across multiple counters |
| 7 | Cancellations require physical visit; refund processing is slow |
| 8 | Only cash transactions supported |
| 9 | Revenue and occupancy reports require manual tallying (days of effort) |
| 10 | No digital mechanism for admin oversight of fleet, routes, and scheduling |

### 3.3 Proposed System

The proposed **Bus Ticket Booking System (BTBS)** addresses all identified drawbacks:

| Problem | BTBS Solution |
|---|---|
| Counter hours | 24/7 online booking portal |
| Double-booking | `UNIQUE(seat_id, schedule_id)` DB constraint prevents it |
| No real-time availability | PostgreSQL trigger auto-updates seat count |
| Paper tickets | Digital e-ticket with PNR, printable on demand |
| Manual cancellations | Online cancellation with trigger-based seat restoration |
| Cash-only | Simulated UPI, Card, NetBanking, Wallet |
| Manual reports | Real-time analytics dashboard with views and aggregate queries |
| No admin control | Full RBAC admin panel — fleet, routes, schedules |

---

---

## 4. OBJECTIVES

### 4.1 Primary Objectives

1. **Design a fully normalized relational database** using PostgreSQL with all major DBMS features — constraints, triggers, views, functions, and indexes.
2. **Implement a full-stack web application** (NestJS + React + PostgreSQL) that automates the complete bus ticket booking process.
3. **Demonstrate core DBMS concepts** practically — normalization (1NF → 2NF → 3NF), ER design, SQL joins, aggregate queries, and subqueries.
4. **Implement Role-Based Access Control (RBAC)** — separate, secure portals for regular Users and Administrators using JWT authentication.
5. **Use PostgreSQL Triggers** to automatically manage seat availability without manual application code.
6. **Implement Stored Functions** for fare calculation, refund computation, and booking reference generation.
7. **Create business intelligence Views** for admin reporting — revenue, occupancy, and daily bookings.
8. **Build an interactive seat selection UI** — preventing double-booking at the application and database layers.
9. **Demonstrate transaction integrity** — multi-step booking (booking + seats + passengers + payment) is atomic.

### 4.2 DBMS Concept Coverage

| # | DBMS Concept | Implementation |
|---|---|---|
| 1 | Normalization | 12 tables, all in 3NF |
| 2 | ER Diagram | 12 entities, 11 relationships |
| 3 | Primary Key | SERIAL PK on every table |
| 4 | Foreign Key | 12 FK relationships with ON DELETE rules |
| 5 | CHECK Constraint | Bus type, gender, payment method, booking status |
| 6 | UNIQUE Constraint | Email, phone, bus number, seat per schedule |
| 7 | Indexes | 6 composite and single-column indexes |
| 8 | Triggers | 4 AFTER triggers (booking, cancellation, reference) |
| 9 | Views | 5 views including available buses and revenue |
| 10 | Stored Functions | 4 functions (fare, refund, reference, count) |
| 11 | Joins | INNER JOIN across 5+ tables for booking details |
| 12 | Aggregate Queries | COUNT, SUM, GROUP BY, HAVING in reports |
| 13 | Subqueries | Used in frequent traveller and report queries |
| 14 | Transactions | ACID-compliant multi-table booking operations |

---

---

## 5. SYSTEM ARCHITECTURE

### 5.1 Three-Tier Architecture

BTBS follows a classic **three-tier client-server architecture**:

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRESENTATION TIER (Client)                   │
│   React.js + Vite SPA                                           │
│   Glassmorphic UI · Framer Motion · Lucide React                │
│   Pages: Home, Search, Seat Map, Passenger, Payment, Ticket     │
└───────────────────────────┬─────────────────────────────────────┘
                            │ HTTP REST (JSON)
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                    LOGIC TIER (Backend Server)                   │
│   NestJS (TypeScript) · REST API                                 │
│   Modules: Auth, Users, Buses, Routes, Schedules,               │
│            Bookings, Seats, Payments, Cancellations, Reports     │
│   Security: JWT Guard · Role Guard · BCrypt                      │
└───────────────────────────┬─────────────────────────────────────┘
                            │ TypeORM / SQL
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                    DATA TIER (Database)                          │
│   PostgreSQL 16                                                  │
│   12 Tables · 4 Triggers · 4 Functions · 5 Views · 6 Indexes    │
│   ACID Transactions · Constraints · Referential Integrity        │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 Backend Module Structure

```
src/
├── auth/           → JWT login, registration, admin login, RBAC guards
├── users/          → Passenger profile management
├── buses/          → Fleet CRUD (admin-only)
├── routes/         → Route CRUD (admin-only)
├── schedules/      → Schedule management → seat availability
├── seats/          → Seat map fetching per bus/schedule
├── bookings/       → Core booking flow (create, view, cancel)
├── passengers/     → Passenger details per booking
├── payments/       → Payment simulation and status
├── cancellations/  → Cancellation with refund logic
└── reports/        → Analytics queries (daily, revenue, bus-wise)
```

### 5.3 Booking Flow (End-to-End)

```
Frontend: Search → BusList → SeatSelection → PassengerDetails → Payment
                                                                    ↓
Backend: POST /bookings → INSERT bookings
                        → INSERT booked_seats [UNIQUE constraint prevents double booking]
                        → INSERT passengers
                        → TRIGGER: trg_reduce_seats_on_booking fires
                                   → UPDATE schedules SET available_seats = available_seats - n
                        → POST /payments → INSERT payments
                                        ↓
                        → GET /bookings/:id → JSON to frontend (e-ticket data)
```

---

---

## 6. MODULE DESCRIPTION

### Module 1: User Authentication Module

**Purpose:** Handles registration, login, and role-based access control.

**Features:**
- User registration with full name, email, phone, password, gender, DOB, address
- Password hashing using BCrypt (salt rounds: 10)
- Login returns a signed JWT token (expires: 7 days)
- JWT guard protects all private routes
- Admin login is separate — returns token with `role: 'admin'`
- Role guard (`@Roles('admin')`) protects all fleet/schedule/report endpoints

**Key APIs:**
```
POST /auth/register
POST /auth/login
POST /auth/admin-login
```

---

### Module 2: Bus Search & Booking Module

**Purpose:** Core passenger flow — search, seat selection, and booking.

**Features:**
- Search buses by source city, destination city, and travel date
- Results filtered from `vw_available_buses` view (only Active + future schedules with seats)
- Interactive seat map per bus — shows booked vs. available seats
- Multi-passenger support (1–6 passengers per booking)
- Booking reference generated by PostgreSQL function (`BTBS-YYMMDD-NNNN`)

**Key APIs:**
```
GET  /schedules?source=&destination=&date=
GET  /seats/bus/:id?scheduleId=
POST /bookings
GET  /bookings/:id
```

**Database Interaction:**
- `booked_seats` table enforces UNIQUE(seat_id, schedule_id) — prevents double-booking at DB level
- Trigger updates `available_seats` in `schedules` after every booking INSERT

---

### Module 3: Payment Module

**Purpose:** Simulates a payment gateway for booking completion.

**Payment Methods:** UPI, Credit/Debit Card, Net Banking, Wallet

**Features:**
- Payment method selection UI
- Simulated processing (500ms delay)
- Transaction ID auto-generated (`TXN-UPI-{timestamp}`)
- Payment status: Success / Failed / Pending stored in DB
- One booking can have exactly one payment (UNIQUE constraint on `booking_id` in payments table)

**Key APIs:**
```
POST /payments
GET  /payments/:id
```

---

### Module 4: Ticket & Cancellation Module

**Purpose:** E-ticket generation and online cancellation with refund.

**E-Ticket contains:**
- PNR / Booking Reference
- Route (Source → Destination)
- Bus name and registration number
- Travel date and departure time
- Passenger table (name, age, gender, seat number)
- Total amount paid and transaction ID

**Cancellation Logic (PostgreSQL Function):**
```
Hours before travel → Refund %
> 48 hours          → 90%
> 24 hours          → 75%
> 12 hours          → 50%
< 12 hours          → 0% (No refund)
```

**Trigger:** `trg_restore_seats_on_cancel` restores seat count in `schedules` table automatically on cancellation.

---

### Module 5: Admin Operations Module

**Purpose:** Full administrative control over the BTBS system.

**Sub-modules:**
1. **Fleet Management** — Add, edit, deactivate buses. KPI cards: total fleet, active buses, AC count.
2. **Route Network** — Define source-destination routes with distance, duration, base fare.
3. **Schedule Control** — Assign buses to routes on specific dates. Monitor seat availability via progress bars.
4. **Analytics & Reports** — Daily bookings, revenue by payment method, bus-wise performance.

**Admin Dashboard KPIs:**
- Total Bookings (all time)
- Confirmed / Cancelled ratio
- Net Revenue collected

---

---

## 7. DATABASE DESIGN

### 7.1 Entity-Relationship Overview

The BTBS database has **12 entities (tables)** connected through **11 foreign key relationships**.

#### Entities and Attributes

| Entity | Key Attributes |
|---|---|
| **USERS** | user_id (PK), full_name, email (UNIQUE), phone (UNIQUE), password_hash, gender, date_of_birth, is_active |
| **ADMINS** | admin_id (PK), username (UNIQUE), email (UNIQUE), password_hash, full_name |
| **BUSES** | bus_id (PK), bus_number (UNIQUE), bus_name, bus_type (CHECK), total_seats (CHECK > 0), amenities |
| **ROUTES** | route_id (PK), route_name, source_city, destination_city, distance_km (CHECK > 0), base_fare (CHECK > 0) |
| **STOPS** | stop_id (PK), route_id (FK), stop_name, stop_order (CHECK > 0), UNIQUE(route_id, stop_order) |
| **SCHEDULES** | schedule_id (PK), bus_id (FK), route_id (FK), travel_date, departure_time, arrival_time, available_seats (CHECK ≥ 0), fare_multiplier, status (CHECK), UNIQUE(bus_id, travel_date, departure_time) |
| **SEATS** | seat_id (PK), bus_id (FK), seat_number, seat_type (CHECK), deck (CHECK), UNIQUE(bus_id, seat_number) |
| **BOOKINGS** | booking_id (PK), user_id (FK), schedule_id (FK), booking_reference (UNIQUE), total_amount (CHECK > 0), booking_status (CHECK), num_passengers (CHECK > 0) |
| **BOOKED_SEATS** | booked_seat_id (PK), booking_id (FK), seat_id (FK), schedule_id (FK), UNIQUE(seat_id, schedule_id) |
| **PASSENGERS** | passenger_id (PK), booking_id (FK), passenger_name, passenger_age (CHECK > 0 AND ≤ 120), passenger_gender (CHECK), seat_number |
| **PAYMENTS** | payment_id (PK), booking_id (FK UNIQUE), amount (CHECK > 0), payment_method (CHECK), payment_status (CHECK), transaction_id (UNIQUE) |
| **CANCELLATIONS** | cancellation_id (PK), booking_id (FK UNIQUE), refund_amount (CHECK ≥ 0), refund_percentage (CHECK 0–100), refund_status (CHECK) |

#### Relationships and Cardinality

| Relationship | Type | Business Rule |
|---|---|---|
| USER → BOOKINGS | 1 : Many | One user can make many bookings |
| SCHEDULE → BOOKINGS | 1 : Many | One schedule can have many bookings |
| BOOKING → PASSENGERS | 1 : Many | One booking can include multiple passengers |
| BOOKING → BOOKED_SEATS | 1 : Many | One booking reserves multiple seats |
| BOOKING → PAYMENTS | 1 : 1 | Each booking has exactly one payment |
| BOOKING → CANCELLATIONS | 1 : 1 | A booking may have at most one cancellation |
| BUS → SCHEDULES | 1 : Many | One bus runs on multiple schedules |
| ROUTE → SCHEDULES | 1 : Many | One route can have multiple scheduled trips |
| BUS → SEATS | 1 : Many | One bus has many physical seats |
| ROUTE → STOPS | 1 : Many | A route passes through multiple stops |
| SEAT → BOOKED_SEATS | 1 : Many | One seat can be booked across different schedule dates |

#### ER Diagram (Textual)

```
┌──────────┐        ┌──────────────┐        ┌───────────────┐
│  USERS   │──1:M──▶│   BOOKINGS   │◀──M:1──│   SCHEDULES   │
│(user_id) │        │(booking_id)  │        │(schedule_id)  │
└──────────┘        └──────┬───────┘        └──┬────────────┘
                           │                    │
           ┌───────────────┼──────────┐    ┌────┴────┐
           │               │          │    │         │
    ┌──────▼───┐  ┌────────▼───┐  ┌──▼──▼──┐   ┌──▼─────┐
    │PASSENGERS│  │BOOKED_SEATS│  │  BUSES  │   │ ROUTES │
    └──────────┘  └────────────┘  └───┬─────┘   └───┬────┘
                        │             │              │
                   PAYMENTS       ┌───▼───┐      ┌──▼────┐
                CANCELLATIONS     │ SEATS │      │ STOPS │
                                  └───────┘      └───────┘
```

### 7.2 Foreign Key Map

```
users.user_id          ──FK──▶ bookings.user_id
schedules.schedule_id  ──FK──▶ bookings.schedule_id
bookings.booking_id    ──FK──▶ payments.booking_id
bookings.booking_id    ──FK──▶ cancellations.booking_id
bookings.booking_id    ──FK──▶ passengers.booking_id
bookings.booking_id    ──FK──▶ booked_seats.booking_id
buses.bus_id           ──FK──▶ schedules.bus_id
routes.route_id        ──FK──▶ schedules.route_id
buses.bus_id           ──FK──▶ seats.bus_id
routes.route_id        ──FK──▶ stops.route_id
seats.seat_id          ──FK──▶ booked_seats.seat_id
schedules.schedule_id  ──FK──▶ booked_seats.schedule_id
```

---

---

## 8. NORMALIZATION

### 8.1 Starting Point — Unnormalized Form (UNF)

All booking data in a single flat table:

| booking_ref | user_name | email | bus_number | source | destination | travel_date | seat_numbers | passenger_names | fare | payment_method |
|---|---|---|---|---|---|---|---|---|---|---|
| BK001 | Arun Kumar | arun@mail.com | TN01AB1234 | Chennai | Coimbatore | 2024-04-01 | A1, A2 | Arun Kumar, Priya A | 1200 | UPI |

**Problems:**
- Multi-valued attributes: `seat_numbers`, `passenger_names` contain comma-separated values
- Massive data redundancy: user email repeated for every booking
- Update anomaly: if user's email changes, every row must be updated

---

### 8.2 First Normal Form (1NF)

**Rule:** Every attribute must be atomic (single-valued). No repeating groups.

**Fix:** Separate each seat/passenger into an individual row.

| booking_id | booking_ref | user_name | email | bus_number | source | destination | travel_date | seat_number | passenger_name | passenger_age | fare |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | BK001 | Arun Kumar | arun@mail.com | TN01AB1234 | Chennai | Coimbatore | 2024-04-01 | A1 | Arun Kumar | 22 | 1200 |
| 2 | BK001 | Arun Kumar | arun@mail.com | TN01AB1234 | Chennai | Coimbatore | 2024-04-01 | A2 | Priya A | 20 | 1200 |

**Remaining Problems:** Partial dependencies — user data depends on user, not on the booking.

---

### 8.3 Second Normal Form (2NF)

**Rule:** Must be 1NF + No partial dependencies (every non-key attribute must fully depend on the entire primary key).

**Fix:** Separate independent entities into their own tables.

```
USERS(user_id PK, full_name, email, phone, password_hash)
BUSES(bus_id PK, bus_number, bus_name, bus_type, total_seats)
ROUTES(route_id PK, source_city, destination_city, distance_km, base_fare)
SCHEDULES(schedule_id PK, bus_id FK, route_id FK, travel_date, departure_time)
BOOKINGS(booking_id PK, user_id FK, schedule_id FK, total_amount, booking_status)
```

**Remaining Problems:** Transitive dependencies — within `schedules`, source/destination depend on `route_id`, not `schedule_id`.

---

### 8.4 Third Normal Form (3NF)

**Rule:** Must be 2NF + No transitive dependencies (non-key attributes must not depend on other non-key attributes).

**Transitive Dependency Found:**
```
schedule_id → route_id → source_city, destination_city
```

`source_city` depends on `route_id` which itself depends on `schedule_id`. This is a transitive dependency.

**Fix:** Store `source_city` and `destination_city` only in the ROUTES table. SCHEDULES only stores `route_id` as a foreign key.

#### Final 3NF Verification

| Table | Dependency | ✅ 3NF? |
|---|---|---|
| users | user_id → {all attributes} | ✅ Yes |
| admins | admin_id → {all attributes} | ✅ Yes |
| buses | bus_id → {all attributes} | ✅ Yes |
| routes | route_id → {all attributes} | ✅ Yes |
| stops | stop_id → {route_id, stop_name, order} | ✅ Yes |
| schedules | schedule_id → {bus_id, route_id, date, time} | ✅ Yes |
| seats | seat_id → {bus_id, seat_number, type, deck} | ✅ Yes |
| bookings | booking_id → {user_id, schedule_id, amount, status} | ✅ Yes |
| booked_seats | booked_seat_id → {booking_id, seat_id, schedule_id} | ✅ Yes |
| passengers | passenger_id → {booking_id, name, age, gender} | ✅ Yes |
| payments | payment_id → {booking_id, amount, method, status} | ✅ Yes |
| cancellations | cancellation_id → {booking_id, refund_amount, %} | ✅ Yes |

**Benefits Achieved by 3NF:**
- ✅ Zero data redundancy — user details stored once
- ✅ No update anomalies — change user email in one place
- ✅ No insertion anomalies — add a route without needing a booking
- ✅ No deletion anomalies — delete a booking without losing route data
- ✅ Referential integrity enforced through foreign keys

---

---

## 9. DBMS CONCEPTS IMPLEMENTED

### 9.1 Constraints

#### Primary Keys
Every table uses a SERIAL (auto-incrementing integer) Primary Key:
```sql
user_id  SERIAL PRIMARY KEY,
bus_id   SERIAL PRIMARY KEY,
...
```

#### Foreign Keys with Cascade Rules
```sql
-- Cascade delete: if a booking is deleted, its seats/passengers are also deleted
booking_id INTEGER NOT NULL REFERENCES bookings(booking_id) ON DELETE CASCADE,

-- Restrict: cannot delete a bus that has schedules
bus_id INTEGER NOT NULL REFERENCES buses(bus_id)
```

#### CHECK Constraints
```sql
-- Bus type validation
bus_type VARCHAR(20) CHECK (bus_type IN ('AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper'))

-- Age validation
age INTEGER CHECK (age > 0 AND age <= 120)

-- Seat availability cannot go negative
available_seats INTEGER CHECK (available_seats >= 0)

-- Fare must be positive
total_amount NUMERIC(10,2) CHECK (total_amount > 0)
```

#### UNIQUE Constraints
```sql
email   VARCHAR(150) UNIQUE,  -- No duplicate accounts
phone   VARCHAR(15)  UNIQUE,

-- Prevents double-booking: same seat on same schedule
UNIQUE (seat_id, schedule_id)

-- Bus cannot run two schedules at same time on same date
UNIQUE (bus_id, travel_date, departure_time)
```

---

### 9.2 Indexes for Performance

```sql
-- Speeds up bus search (most frequent query)
CREATE INDEX idx_schedules_route_date  ON schedules(route_id, travel_date);

-- Speeds up user booking history
CREATE INDEX idx_bookings_user_id      ON bookings(user_id);

-- Speeds up seat availability check
CREATE INDEX idx_booked_seats_schedule ON booked_seats(schedule_id);

-- Speeds up payment lookup
CREATE INDEX idx_payments_booking_id   ON payments(booking_id);

-- Speeds up route search by city
CREATE INDEX idx_routes_source_dest    ON routes(source_city, destination_city);

-- Speeds up seat fetch per bus
CREATE INDEX idx_seats_bus_id          ON seats(bus_id);
```

**Impact:** Without `idx_schedules_route_date`, a search query does a full table scan (O(n)). With the index, PostgreSQL uses B-tree lookup (O(log n)), critical as schedule records grow.

---

### 9.3 Triggers

#### Trigger 1: Auto-Reduce Seat Count on Booking

```sql
CREATE OR REPLACE FUNCTION trg_fn_reduce_seats() RETURNS TRIGGER AS $$
BEGIN
    UPDATE schedules
    SET available_seats = available_seats - NEW.num_passengers
    WHERE schedule_id = NEW.schedule_id
      AND available_seats >= NEW.num_passengers;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Insufficient seats available for this schedule';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_reduce_seats_on_booking
AFTER INSERT ON bookings
FOR EACH ROW EXECUTE FUNCTION trg_fn_reduce_seats();
```

> **Explanation:** Automatically decrements `available_seats` after every new booking. The `IF NOT FOUND` clause prevents overbooking — if seats are insufficient, the entire transaction is rolled back (ACID atomicity).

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

> **Explanation:** Fires AFTER UPDATE on `booking_status`. Only restores seats if the status transitions *to* 'Cancelled' — preventing double-restoration.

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

> **Explanation:** A BEFORE INSERT trigger that auto-populates `booking_reference` with a unique PNR like `BTBS-240401-0001` using a sequence for race-condition safety.

---

### 9.4 Stored Functions

#### Function 1: Calculate Fare

```sql
CREATE OR REPLACE FUNCTION fn_calculate_fare(
    p_route_id INTEGER, p_schedule_id INTEGER, p_num_passengers INTEGER
) RETURNS NUMERIC AS $$
DECLARE
    v_base_fare  NUMERIC;
    v_multiplier NUMERIC;
BEGIN
    SELECT r.base_fare, s.fare_multiplier
    INTO v_base_fare, v_multiplier
    FROM routes r
    JOIN schedules s ON s.route_id = r.route_id
    WHERE r.route_id = p_route_id AND s.schedule_id = p_schedule_id;

    RETURN ROUND(v_base_fare * v_multiplier * p_num_passengers, 2);
END;
$$ LANGUAGE plpgsql;
```

**Usage:** `SELECT fn_calculate_fare(1, 5, 3);` → Returns total fare for 3 passengers.

---

#### Function 2: Calculate Refund

```sql
CREATE OR REPLACE FUNCTION fn_calculate_refund(p_booking_id INTEGER)
RETURNS TABLE(refund_amount NUMERIC, refund_percentage INTEGER) AS $$
DECLARE
    v_travel_date  DATE;
    v_total_amount NUMERIC;
    v_hours_left   NUMERIC;
    v_pct          INTEGER;
BEGIN
    SELECT s.travel_date, bk.total_amount
    INTO v_travel_date, v_total_amount
    FROM bookings bk
    JOIN schedules s ON bk.schedule_id = s.schedule_id
    WHERE bk.booking_id = p_booking_id;

    v_hours_left := EXTRACT(EPOCH FROM (v_travel_date::TIMESTAMP - NOW())) / 3600;

    IF    v_hours_left > 48 THEN v_pct := 90;
    ELSIF v_hours_left > 24 THEN v_pct := 75;
    ELSIF v_hours_left > 12 THEN v_pct := 50;
    ELSE                         v_pct := 0;
    END IF;

    refund_amount     := ROUND(v_total_amount * v_pct / 100.0, 2);
    refund_percentage := v_pct;
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql;
```

---

### 9.5 Views

#### View 1: Available Buses (Used by Search)

```sql
CREATE OR REPLACE VIEW vw_available_buses AS
SELECT
    s.schedule_id, b.bus_name, b.bus_type, b.amenities,
    r.source_city, r.destination_city, r.distance_km,
    s.travel_date, s.departure_time, s.arrival_time,
    s.available_seats,
    ROUND(r.base_fare * s.fare_multiplier, 2) AS fare
FROM schedules s
JOIN buses  b ON s.bus_id   = b.bus_id
JOIN routes r ON s.route_id = r.route_id
WHERE s.status = 'Active'
  AND s.available_seats > 0
  AND s.travel_date >= CURRENT_DATE;
```

> **Explanation:** This view encapsulates a 3-table join with multiple filter conditions. The backend simply queries `SELECT * FROM vw_available_buses WHERE source_city = $1 AND destination_city = $2 AND travel_date = $3` — making the API clean and simple.

---

#### View 2: Daily Revenue Report

```sql
CREATE OR REPLACE VIEW vw_admin_revenue_report AS
SELECT
    DATE(bk.booking_date)  AS booking_day,
    COUNT(bk.booking_id)   AS total_bookings,
    SUM(bk.total_amount)   AS total_revenue,
    COUNT(CASE WHEN bk.booking_status='Cancelled' THEN 1 END) AS cancellations
FROM bookings bk
WHERE bk.booking_status != 'Pending'
GROUP BY DATE(bk.booking_date)
ORDER BY booking_day DESC;
```

---

### 9.6 Key SQL Queries

#### Multi-Table JOIN — Booking Detail

```sql
SELECT
    bk.booking_reference,
    u.full_name,
    u.email,
    b.bus_name,
    b.bus_number,
    r.source_city,
    r.destination_city,
    s.travel_date,
    s.departure_time,
    bk.total_amount,
    bk.booking_status,
    p.payment_method,
    p.transaction_id
FROM bookings bk
JOIN users     u  ON bk.user_id     = u.user_id
JOIN schedules s  ON bk.schedule_id = s.schedule_id
JOIN buses     b  ON s.bus_id       = b.bus_id
JOIN routes    r  ON s.route_id     = r.route_id
LEFT JOIN payments p ON bk.booking_id = p.booking_id
WHERE bk.booking_id = $1;
```

#### Aggregate Query — Revenue by Payment Method

```sql
SELECT
    payment_method AS method,
    COUNT(*)        AS count,
    SUM(amount)     AS total
FROM payments
WHERE payment_status = 'Success'
GROUP BY payment_method
ORDER BY total DESC;
```

#### Subquery — Find Frequent Travellers

```sql
SELECT full_name, email, total_bookings
FROM users u
JOIN (
    SELECT user_id, COUNT(*) AS total_bookings
    FROM bookings
    WHERE booking_status = 'Confirmed'
    GROUP BY user_id
    HAVING COUNT(*) > 1
) bk_count ON u.user_id = bk_count.user_id
ORDER BY total_bookings DESC;
```

#### HAVING Clause — Popular Routes

```sql
SELECT
    r.source_city,
    r.destination_city,
    COUNT(bk.booking_id) AS total_bookings
FROM bookings bk
JOIN schedules s ON bk.schedule_id = s.schedule_id
JOIN routes    r ON s.route_id     = r.route_id
GROUP BY r.source_city, r.destination_city
HAVING COUNT(bk.booking_id) > 5
ORDER BY total_bookings DESC;
```

---

---

## 10. CONCLUSION

The **Bus Ticket Booking System (BTBS)** successfully demonstrates the practical implementation of a production-grade relational database application using PostgreSQL 16, all core DBMS concepts have been implemented and verified:

| Concept | Implementation Status |
|---|---|
| Normalization to 3NF | ✅ All 12 tables verified in 3NF |
| ER Diagram (12 entities) | ✅ Fully mapped with cardinalities |
| Primary & Foreign Keys | ✅ Every table, 12 FK relationships |
| CHECK & UNIQUE constraints | ✅ Bus type, seat uniqueness, email uniqueness |
| Triggers (4) | ✅ Seat reduce, restore, booking reference, capacity check |
| Stored Functions (4) | ✅ Fare calculation, refund, reference generation |
| Views (5) | ✅ Available buses, revenue, occupancy, history |
| Indexes (6) | ✅ Route-date, user, seat, booking indexes |
| Multi-table JOINs | ✅ 5-table join for booking details |
| Aggregate Queries | ✅ Revenue reports, passenger counts |
| Subqueries | ✅ Frequent traveller queries |
| Transactions (ACID) | ✅ Booking flow is atomic |
| RBAC | ✅ Passenger vs. Admin role enforcement |

The project proved that proper database design — specifically normalization, constraint enforcement, and intelligent use of triggers and views — dramatically reduces application-level code complexity while improving data integrity, performance, and security.

---

---

## 11. FUTURE ENHANCEMENTS

| # | Enhancement | DBMS/Technical Relevance |
|---|---|---|
| 1 | **Real Payment Gateway Integration** (Razorpay/Stripe) | Add webhook handlers to update `payments.payment_status` via secure DB transactions |
| 2 | **Live Seat Updates (WebSockets)** | Use PostgreSQL `LISTEN/NOTIFY` for real-time seat availability push to all connected clients |
| 3 | **Partitioned Tables** | Partition `bookings` by year using PostgreSQL table partitioning for performance at scale |
| 4 | **Full-Text Search** | Add `tsvector` columns on routes for faster city name search using GIN indexes |
| 5 | **Mobile App** | React Native frontend consuming the same NestJS REST API |
| 6 | **PDF E-Ticket Generation** | Server-side PDF generation (Puppeteer/jsPDF) stored in S3/object storage |
| 7 | **Materialized Views** | Replace real-time report views with scheduled materialized views for near-instant admin report loading |
| 8 | **Audit Log Table** | Add a `booking_audit_log` table with a trigger to capture all booking state changes (who, when, what) |
| 9 | **Dynamic Pricing Engine** | Extend `fare_multiplier` logic with a function that adjusts based on seat occupancy percentage |
| 10 | **AI Recommendation Engine** | Suggest routes and optimal travel times based on user booking history (machine learning integration) |

---

---

*End of Report*

*BTBS — Bus Ticket Booking System | DBMS Mini Project | Semester IV | B.E. CSE*
*Tech Stack: PostgreSQL 16 · NestJS · React (Vite) · TypeORM · JWT · BCrypt*
