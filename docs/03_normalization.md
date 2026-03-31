# Normalization — Bus Ticket Booking System

## What is Normalization?
Normalization is the process of organizing a relational database to reduce redundancy and improve data integrity. It involves dividing a large table into smaller, well-structured tables and defining relationships between them.

---

## Unnormalized Form (UNF) — Raw Data

Consider a raw booking record with all data in one table:

| booking_ref | user_name | user_email | user_phone | bus_number | bus_type | source | destination | travel_date | departure | arrival | seat_numbers | passenger_names | passenger_ages | fare | payment_method | payment_status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BK001 | Arun Kumar | arun@mail.com | 9876543210 | TN01AB1234 | AC | Chennai | Coimbatore | 2024-04-01 | 20:00 | 05:00 | A1, A2 | Arun Kumar, Priya A | 22, 20 | 1200 | UPI | Success |
| BK002 | Arun Kumar | arun@mail.com | 9876543210 | TN01AB1234 | AC | Chennai | Coimbatore | 2024-04-05 | 20:00 | 05:00 | B1 | Arun Kumar | 22 | 600 | Card | Success |

**Problems in UNF:**
- Repeating groups: seat_numbers, passenger_names, passenger_ages are multi-valued
- Redundant data: user details repeated for each booking
- Bus details repeated

---

## First Normal Form (1NF)

**Rule:** No multi-valued attributes; all values must be atomic (single-valued).

**Changes Made:**
- Separate rows for each seat and passenger
- Remove arrays/multi-valued columns

### Bookings Table (after 1NF)

| booking_id | booking_ref | user_name | user_email | user_phone | bus_number | bus_type | source | destination | travel_date | departure | arrival | seat_number | passenger_name | passenger_age | fare | payment_method | payment_status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | BK001 | Arun Kumar | arun@mail.com | 9876543210 | TN01AB1234 | AC | Chennai | Coimbatore | 2024-04-01 | 20:00 | 05:00 | A1 | Arun Kumar | 22 | 1200 | UPI | Success |
| 2 | BK001 | Arun Kumar | arun@mail.com | 9876543210 | TN01AB1234 | AC | Chennai | Coimbatore | 2024-04-01 | 20:00 | 05:00 | A2 | Priya A | 20 | 1200 | UPI | Success |

**Problems in 1NF:**
- Still has **partial dependencies** (user info depends on user, not on booking_id)
- Massive redundancy (user data, bus data repeated for every row)

---

## Second Normal Form (2NF)

**Rule:** Must be in 1NF, and every non-key attribute must be fully dependent on the **entire** primary key (no partial dependencies).

**Changes Made:**
- Identify partial dependencies and separate tables
- Create separate tables for User, Bus, Route, and Booking data

### Separated Tables:

**USERS table** — user info depends only on user_id
```
users(user_id, full_name, email, phone, password_hash, created_at)
```

**BUSES table** — bus info depends only on bus_id
```
buses(bus_id, bus_number, bus_type, total_seats)
```

**ROUTES table** — route info depends only on route_id
```
routes(route_id, source_city, destination_city, distance_km, base_fare)
```

**SCHEDULES table** — schedule info depends on schedule_id
```
schedules(schedule_id, bus_id, route_id, departure_time, arrival_time, travel_date, available_seats)
```

**BOOKINGS table** — booking depends on booking_id
```
bookings(booking_id, booking_reference, user_id, schedule_id, total_amount, booking_status)
```

**Problems in 2NF:**
- Transitive dependencies still exist within tables
- Example: In schedules, route info (source, destination) transitively depends on route_id → schedule_id

---

## Third Normal Form (3NF)

**Rule:** Must be in 2NF, and no **transitive dependencies** (non-key attributes must not depend on other non-key attributes).

**Analysis of each table:**

### Schedules Table — Transitive Dependency Found
```
schedule_id → route_id → source_city, destination_city
```
- `source_city` and `destination_city` depend on `route_id`, not `schedule_id` directly.
- **Fix:** Keep only `route_id` in schedules. Source/destination are in the ROUTES table.

### Bookings Table — No transitive dependency
```
booking_id → user_id (references USERS)
booking_id → schedule_id (references SCHEDULES)
```
✅ Already in 3NF — no transitive dependencies.

### Payments Table — No transitive dependency
```
payment_id → booking_id (references BOOKINGS)
```
✅ Already in 3NF.

---

## Final Normalized Schema (3NF)

After normalization, we have 12 tables:

| Table | Dependency | Normal Form |
|---|---|---|
| users | user_id → all attributes | 3NF ✅ |
| admins | admin_id → all attributes | 3NF ✅ |
| buses | bus_id → all attributes | 3NF ✅ |
| routes | route_id → all attributes | 3NF ✅ |
| stops | stop_id → (route_id, stop_name) | 3NF ✅ |
| schedules | schedule_id → (bus_id, route_id, dates) | 3NF ✅ |
| seats | seat_id → (bus_id, seat_number) | 3NF ✅ |
| bookings | booking_id → (user_id, schedule_id) | 3NF ✅ |
| booked_seats | booked_seat_id → (booking_id, seat_id) | 3NF ✅ |
| passengers | passenger_id → (booking_id, name, age) | 3NF ✅ |
| payments | payment_id → (booking_id, amount) | 3NF ✅ |
| cancellations | cancellation_id → (booking_id, refund) | 3NF ✅ |

**Benefits of 3NF Design:**
- ✅ No data redundancy
- ✅ No update anomalies
- ✅ No insertion anomalies
- ✅ No deletion anomalies
- ✅ Data integrity maintained through foreign keys
