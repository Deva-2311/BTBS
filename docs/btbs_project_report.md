# 🚍 BTBS — Bus Ticket Booking System
### Complete Project Report · Semester IV DBMS Mini Project · B.E. CSE

---

## 📌 1. Project Overview

**BTBS (Bus Ticket Booking System)** is a full-stack web application that simulates a real-world online bus ticket booking portal — similar to RedBus or AbhiBus — but built completely from scratch as a DBMS mini-project.

The system has **two types of users**:
- 🧑 **Passengers (Users)** — Register, search buses, pick seats, fill passenger details, pay, and track their bookings.
- 🛡️ **Admin** — Manage the entire fleet, routes, schedules, view analytics, handle cancellations, and monitor user activity.

> The project is named **"Voyager"** in its UI theme — a dark, space-inspired, premium design system.

---

## 🛠️ 2. Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js (Vite), React Router v6, Axios, Framer Motion, Lucide Icons |
| **Backend** | NestJS (Node.js framework), TypeORM, JWT Auth, Bcrypt |
| **Database** | PostgreSQL (running on `localhost:5432`, DB name: `btbs_db`) |
| **Styling** | Vanilla CSS with a custom design system (dark "Voyager" theme) |
| **Dev Tools** | Concurrently (runs backend + frontend together), `start.sh` startup script |

### Port Configuration
| Service | Port |
|---------|------|
| Backend REST API | `http://localhost:3001/api` |
| Frontend (Vite) | `http://localhost:5173` |
| PostgreSQL | `localhost:5432` |

---

## 🗂️ 3. Project Folder Structure

```
BTBS/
├── backend/           ← NestJS backend (REST API)
│   └── src/
│       ├── auth/          ← Authentication (JWT + bcrypt)
│       ├── users/         ← User accounts
│       ├── admin/         ← Admin accounts
│       ├── buses/         ← Bus fleet management
│       ├── routes/        ← Travel routes
│       ├── schedules/     ← Schedules (bus + route + date)
│       ├── seats/         ← Individual seat records
│       ├── bookings/      ← Booking transactions
│       ├── payments/      ← Payment records
│       ├── cancellations/ ← Cancellation + refund logic
│       └── reports/       ← Analytics & reporting queries
│
├── frontend/          ← React frontend (Vite)
│   └── src/
│       ├── pages/         ← All UI pages (user + admin)
│       ├── components/    ← Reusable components (Navbar, ProtectedRoute, UI kit)
│       ├── services/      ← Axios API client
│       ├── context/       ← Auth context (global login state)
│       └── styles/        ← CSS design system
│
├── database/          ← Raw SQL files
│   ├── schema.sql              ← Table creation
│   ├── sample_data.sql         ← Dummy data for demo
│   ├── procedures_triggers.sql ← Views, Functions, Triggers, Queries
│   └── verify_upgrade.sql      ← Verification script
│
├── start.sh           ← One-click startup script
└── package.json       ← Root workspace (runs both backend + frontend)
```

---

## 🗄️ 4. Database Design — All 12 Tables

The entire database schema is in `database/schema.sql`. There are **12 tables** with proper constraints, foreign keys, and indexes.

### Table 1: `users`
Stores registered passenger accounts.
| Column | Type | Notes |
|--------|------|-------|
| `user_id` | SERIAL PK | Auto-increment |
| `full_name` | VARCHAR(100) | NOT NULL |
| `email` | VARCHAR(150) | UNIQUE, NOT NULL |
| `phone` | VARCHAR(15) | UNIQUE, NOT NULL |
| `password_hash` | VARCHAR(255) | bcrypt hashed |
| `date_of_birth` | DATE | Optional |
| `gender` | VARCHAR(10) | Male/Female/Other |
| `address` | TEXT | Optional |
| `is_active` | BOOLEAN | Default TRUE |
| `created_at` | TIMESTAMP | Auto-set |

---

### Table 2: `admins`
Stores admin credentials (separate from users).
| Column | Type | Notes |
|--------|------|-------|
| `admin_id` | SERIAL PK | |
| `username` | VARCHAR(50) | UNIQUE |
| `email` | VARCHAR(150) | UNIQUE |
| `password_hash` | VARCHAR(255) | bcrypt |
| `full_name` | VARCHAR(100) | |
| `created_at` | TIMESTAMP | |

> **Default Admin Login:** username: `admin`, password: `Admin@123`

---

### Table 3: `buses`
The fleet — physical buses.
| Column | Type | Notes |
|--------|------|-------|
| `bus_id` | SERIAL PK | |
| `bus_number` | VARCHAR(20) | UNIQUE (e.g., TN01AB1234) |
| `bus_name` | VARCHAR(100) | e.g., "Tamil Nadu Express" |
| `bus_type` | VARCHAR(20) | AC / Non-AC / Sleeper / Semi-Sleeper |
| `total_seats` | INTEGER | Must be > 0 |
| `amenities` | TEXT | Comma-separated e.g., "WiFi,Charging Port" |
| `is_active` | BOOLEAN | Default TRUE |

---

### Table 4: `routes`
Source-to-destination travel paths.
| Column | Type | Notes |
|--------|------|-------|
| `route_id` | SERIAL PK | |
| `route_name` | VARCHAR(100) | e.g., "Chennai - Coimbatore" |
| `source_city` | VARCHAR(100) | |
| `destination_city` | VARCHAR(100) | |
| `distance_km` | NUMERIC(8,2) | Must be > 0 |
| `estimated_duration` | INTERVAL | e.g., '8 hours' |
| `base_fare` | NUMERIC(10,2) | Base price (multiplied by fare_multiplier) |
| `is_active` | BOOLEAN | Default TRUE |

---

### Table 5: `stops`
Intermediate stops along a route (in order).
| Column | Type | Notes |
|--------|------|-------|
| `stop_id` | SERIAL PK | |
| `route_id` | FK → routes | CASCADE DELETE |
| `stop_name` | VARCHAR(100) | City/town name |
| `stop_order` | INTEGER | 1 = source, last = destination |
| `arrival_offset_mins` | INTEGER | Minutes after departure |
| `departure_offset_mins` | INTEGER | Must be ≥ arrival_offset |

---

### Table 6: `schedules`
A specific bus running on a specific route on a specific date.
| Column | Type | Notes |
|--------|------|-------|
| `schedule_id` | SERIAL PK | |
| `bus_id` | FK → buses | RESTRICT on delete |
| `route_id` | FK → routes | RESTRICT on delete |
| `departure_time` | TIME | e.g., '20:00' |
| `arrival_time` | TIME | e.g., '04:30' |
| `travel_date` | DATE | The specific journey date |
| `available_seats` | INTEGER | Decrements on booking |
| `fare_multiplier` | NUMERIC(4,2) | 0.5 – 5.0, default 1.0 |
| `status` | VARCHAR(20) | Active / Cancelled / Completed |

> **Unique constraint:** A bus can only have one schedule per date+departure_time combination.

---

### Table 7: `seats`
Individual physical seats in a bus.
| Column | Type | Notes |
|--------|------|-------|
| `seat_id` | SERIAL PK | |
| `bus_id` | FK → buses | CASCADE DELETE |
| `seat_number` | VARCHAR(10) | e.g., A1, U3 |
| `seat_type` | VARCHAR(20) | Window / Aisle / Middle |
| `deck` | VARCHAR(10) | Upper / Lower |

---

### Table 8: `bookings`
Core booking transaction table.
| Column | Type | Notes |
|--------|------|-------|
| `booking_id` | SERIAL PK | |
| `user_id` | FK → users | RESTRICT delete |
| `schedule_id` | FK → schedules | RESTRICT delete |
| `booking_reference` | VARCHAR(20) | e.g., BTBS-240401-0001, UNIQUE |
| `booking_date` | TIMESTAMP | When booking was made |
| `total_amount` | NUMERIC(10,2) | Fare × multiplier × passengers |
| `booking_status` | VARCHAR(20) | Confirmed / Cancelled / Pending |
| `num_passengers` | INTEGER | Number of passengers |

---

### Table 9: `booked_seats`
Junction table — maps seats to bookings for a specific schedule.
| Column | Type | Notes |
|--------|------|-------|
| `booked_seat_id` | SERIAL PK | |
| `booking_id` | FK → bookings | CASCADE delete |
| `seat_id` | FK → seats | RESTRICT delete |
| `schedule_id` | FK → schedules | RESTRICT delete |

> **Unique constraint:** A seat cannot be double-booked for the same schedule.

---

### Table 10: `passengers`
Individual passenger info per booking.
| Column | Type | Notes |
|--------|------|-------|
| `passenger_id` | SERIAL PK | |
| `booking_id` | FK → bookings | CASCADE delete |
| `name` | VARCHAR(100) | Passenger's name |
| `age` | INTEGER | 1–120 |
| `gender` | VARCHAR(10) | Male/Female/Other |
| `id_type` | VARCHAR(30) | Aadhaar / PAN / Passport / Voter ID |
| `id_number` | VARCHAR(50) | ID number string |

---

### Table 11: `payments`
One payment record per booking.
| Column | Type | Notes |
|--------|------|-------|
| `payment_id` | SERIAL PK | |
| `booking_id` | FK → bookings | UNIQUE + RESTRICT |
| `amount` | NUMERIC(10,2) | |
| `payment_method` | VARCHAR(30) | UPI / Card / NetBanking / Wallet / Cash |
| `payment_status` | VARCHAR(20) | Success / Failed / Pending |
| `transaction_id` | VARCHAR(100) | UNIQUE |
| `payment_date` | TIMESTAMP | |

---

### Table 12: `cancellations`
Cancellation record with refund info.
| Column | Type | Notes |
|--------|------|-------|
| `cancellation_id` | SERIAL PK | |
| `booking_id` | FK → bookings | UNIQUE + RESTRICT |
| `cancellation_date` | TIMESTAMP | |
| `reason` | TEXT | User-provided reason |
| `refund_amount` | NUMERIC(10,2) | Calculated automatically |
| `refund_percentage` | INTEGER | 0–100% |
| `refund_status` | VARCHAR(20) | Pending / Processed |

---

## 🔎 5. Database Indexes

| Index | Table | Columns | Purpose |
|-------|-------|---------|---------|
| `idx_schedules_route_date` | schedules | route_id, travel_date | Fast bus search |
| `idx_bookings_user_id` | bookings | user_id | User booking history |
| `idx_payments_booking_id` | payments | booking_id | Payment lookup |
| `idx_seats_bus_id` | seats | bus_id | Seat list per bus |
| `idx_booked_seats_schedule` | booked_seats | schedule_id | Available seat check |
| `idx_routes_source_dest` | routes | source_city, destination_city | Route search |
| `idx_schedules_search_v2` | schedules | travel_date, status, route_id | Composite search |
| `idx_bookings_date` | bookings | booking_date | Date-based reports |
| `idx_passengers_booking` | passengers | booking_id | Passenger lookup |

---

## 👁️ 6. Database Views (7 Views)

| View | Purpose |
|------|---------|
| `vw_available_buses` | Active buses with seats, fare, route for a given date |
| `vw_user_booking_history` | Full trip + payment history per user |
| `vw_admin_revenue_report` | Daily bookings, revenue, cancellations |
| `vw_bus_occupancy` | Occupancy % per bus per schedule |
| `vw_cancellation_summary` | Refund details + cancellation reason |
| `vw_route_performance` | Revenue + trip count per route |
| `vw_frequent_travelers` | Users with 3+ confirmed bookings (loyalty) |

---

## ⚙️ 7. Database Functions (4 Functions)

| Function | Returns | What it does |
|----------|---------|--------------|
| `fn_generate_booking_reference()` | VARCHAR | Creates unique refs like `BTBS-240401-0001` |
| `fn_calculate_fare(route_id, schedule_id, num_passengers)` | NUMERIC | Computes `base_fare × multiplier × passengers` |
| `fn_calculate_refund(booking_id)` | TABLE | Returns refund % and amount based on time to departure |
| `fn_get_available_seats(schedule_id)` | INTEGER | `total_seats - booked_seats` count |

---

## ⚡ 8. Database Triggers (5 Triggers)

| Trigger | Table | Event | What happens |
|---------|-------|-------|--------------|
| `trg_reduce_seats_on_booking` | bookings | AFTER INSERT | Decrements `available_seats` in schedules |
| `trg_restore_seats_on_cancel` | bookings | AFTER UPDATE | Restores `available_seats` when cancelled |
| `trg_set_booking_reference` | bookings | BEFORE INSERT | Auto-generates booking reference if empty |
| `trg_auto_cancellation_record` | bookings | AFTER UPDATE | Auto-creates cancellation record with refund |
| `trg_check_capacity_schedules` | schedules | BEFORE INSERT/UPDATE | Prevents `available_seats > total_seats` |

---

## 🔑 9. Backend Architecture (NestJS)

The backend is a **NestJS** application with **11 modules**, each following the standard `controller → service → entity` pattern.

### Entry Point: `main.ts`
- Runs on **port 3001**
- Global API prefix: `/api`
- CORS enabled for React origins (`localhost:5173–5177`)
- Global `ValidationPipe` (whitelist + transform)

### Authentication System
**File:** `auth/auth.service.ts`

Three auth endpoints:
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register a new user |
| `/api/auth/login` | POST | User login → returns JWT token |
| `/api/auth/admin-login` | POST | Admin login → returns JWT token |

**Security:**
- Passwords hashed with **bcrypt** (10 salt rounds)
- JWT tokens signed with a secret, carrying `{ sub, email, role }` payload
- Role-based access: `RolesGuard` + `@Roles('admin')` decorator protects admin endpoints
- `JwtStrategy` validates Bearer token on each protected request

---

### All API Endpoints

#### 🔐 Auth (`/api/auth`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/register` | Public | Register user |
| POST | `/login` | Public | User login |
| POST | `/admin-login` | Public | Admin login |

#### 🧑 Users (`/api/users`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/profile` | User JWT | Get own profile |
| GET | `/` | Admin JWT | Get all users |
| PUT | `/profile` | User JWT | Update own profile |
| DELETE | `/:id` | Admin JWT | Delete user |

#### 🚌 Buses (`/api/buses`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/` | Public | List all buses |
| GET | `/:id` | Public | Get one bus |
| POST | `/` | Admin JWT | Add a bus |
| PUT | `/:id` | Admin JWT | Update bus |
| DELETE | `/:id` | Admin JWT | Delete bus (checks dependencies) |

#### 🛣️ Routes (`/api/routes`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/` | Public | List all routes |
| GET | `/:id` | Public | Get one route |
| POST | `/` | Admin JWT | Create route |
| PUT | `/:id` | Admin JWT | Update route |
| DELETE | `/:id` | Admin JWT | Delete route (checks dependencies) |

#### 📅 Schedules (`/api/schedules`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/` | Public | List all schedules |
| GET | `/:id` | Public | Get one schedule |
| POST | `/` | Admin JWT | Create schedule |
| PUT | `/:id` | Admin JWT | Update schedule |
| DELETE | `/:id` | Admin JWT | Delete schedule (checks dependencies) |

#### 💺 Seats (`/api/seats`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/` | Public | All seats |
| GET | `/bus/:id` | Public | Seats for specific bus |

#### 🎫 Bookings (`/api/bookings`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/` | User JWT | Create a booking |
| GET | `/` | Admin JWT | All bookings |
| GET | `/user/:id` | User JWT | Bookings by user |
| GET | `/:id` | User JWT | Get one booking |
| DELETE | `/:id` | User/Admin JWT | Cancel a booking |

#### 💳 Payments (`/api/payments`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/` | User JWT | Record a payment |
| GET | `/:id` | User JWT | Get payment for booking |

#### ❌ Cancellations (`/api/cancellations`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/` | User/Admin JWT | Cancel a booking |
| GET | `/` | Admin JWT | All cancellations |

#### 📊 Reports (`/api/reports`)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/daily` | Admin JWT | Daily bookings + revenue (last 30 days) |
| GET | `/revenue` | Admin JWT | Revenue grouped by payment method |
| GET | `/bus-wise` | Admin JWT | Revenue + bookings per bus |
| GET | `/summary` | Admin JWT | Total bookings, confirmed, cancelled, revenue |
| GET | `/user-bookings` | Admin JWT | All user bookings (last 100) |

---

## 🎟️ 10. Booking Lifecycle (Complete Flow)

This is the most important part — how a booking is created end-to-end:

```
1. User searches: source city + destination city + date
   ↓
2. Results page shows available schedules (filtered from db)
   ↓
3. User selects a bus → hits Seat Selection page
   ↓
4. User picks seats (visual seat map, shows Window/Aisle/Upper/Lower)
   ↓
5. User fills Passenger Details (name, age, gender, ID proof per passenger)
   ↓
6. Payment page — user selects method (UPI/Card/NetBanking/Wallet/Cash)
   ↓
7. Backend processes booking atomically (in a DB transaction):
   ├── Validates: schedule is Active, seats belong to bus, not already booked
   ├── Calculates total = base_fare × fare_multiplier × num_seats
   ├── Generates booking reference (e.g., BTBS-3-A1B2C3)
   ├── Creates booking record (status: Pending)
   ├── Saves passengers
   ├── Saves booked_seats (locks the seats)
   └── Commits transaction
   ↓
8. Payment is recorded (POST /payments)
   ↓
9. Booking status → Confirmed
   ↓
10. Booking Confirmation page + Ticket details shown
```

> **Race condition protection:** If two users try to book the same seat simultaneously, the DB transaction + unique constraint on `(seat_id, schedule_id)` will reject the second one safely.

---

## ❌ 11. Cancellation & Refund Logic

The refund percentage is calculated based on **how many hours remain before departure**:

| Hours Before Departure | Refund % |
|-----------------------|---------|
| > 48 hours | **90%** |
| 24 – 48 hours | **75%** |
| 12 – 24 hours | **50%** |
| < 12 hours | **0%** |

**What happens on cancellation (atomically):**
1. Create a `cancellation` record with reason + refund amount
2. Update `booking_status` → `'Cancelled'`
3. Delete all `booked_seats` entries for this booking (seats released)
4. Trigger `trg_restore_seats_on_cancel` auto-restores `available_seats` in schedule

**Access Rules:**
- Users can only cancel their own bookings, only if departure hasn't passed
- Admins can cancel any booking, but only for today's or future trips (past trips are read-only)

---

## 🖥️ 12. Frontend Architecture (React)

### Routing (App.jsx)

All routes are defined in `App.jsx` using **React Router v6**.

**Public pages (anyone can access):**
| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with hero + feature overview |
| `/register` | Register | Sign up new user |
| `/login` | Login | User login |
| `/admin/login` | AdminLogin | Admin portal entry |
| `/search` | SearchBuses | Search form (source, destination, date) |
| `/buses` | BusList | Results of the search |

**User-protected pages (requires logged-in user):**
| Route | Page | Description |
|-------|------|-------------|
| `/seats/:scheduleId` | SeatSelection | Visual seat picker |
| `/passengers` | PassengerDetails | Fill in traveler info |
| `/payment` | Payment | Payment method + confirm |
| `/confirmation/:bookingId` | BookingConfirmation | Success page |
| `/bookings/history` | BookingHistory | All past bookings of user |
| `/ticket/:bookingId` | TicketDetails | Detailed ticket view |

**Admin-protected pages (requires admin role):**
| Route | Page | Description |
|-------|------|-------------|
| `/admin/dashboard` | AdminDashboard | KPI stats + nav center |
| `/admin/buses` | ManageBuses | Full CRUD for buses |
| `/admin/routes` | ManageRoutes | Full CRUD for routes |
| `/admin/schedules` | ManageSchedules | Full CRUD for schedules |
| `/admin/bookings` | PassengerIntelligence | All bookings with cancel capability |
| `/admin/users` | UserManagement | Registered user list + manage |
| `/admin/reports` | AdminReports | Charts: daily, revenue, bus-wise |

---

### Auth Context (`AuthContext.jsx`)

Global state management for login:
- Stored in **`sessionStorage`** (not localStorage — expires when browser closes)
- Keys: `btbs_token` (JWT) and `btbs_user` (user object)
- Exposes: `user`, `login(userData)`, `logout()`, `loading`

### ProtectedRoute Component

Wraps pages and checks:
- Is the user logged in?
- Does their role (`user` or `admin`) match the required role?
- If not → redirects to appropriate login page

### API Service (`services/api.js`)

Single **Axios** instance with:
- Base URL: `http://localhost:3001/api`
- **Request interceptor:** Auto-attaches `Authorization: Bearer <token>` from sessionStorage
- **Response interceptor:**
  - `401 Unauthorized` → clears session + redirects to login
  - `403 Forbidden` → passes error to caller
  - Other errors → logs to console

---

## 🛡️ 13. Admin Features in Detail

### Admin Dashboard
- Live KPI cards: Total Revenue, Total Bookings, Active Guests, System Load
- Navigation grid to all admin modules
- Static "Live Activity Log" sidebar
- DBMS Report download card

### Fleet Management (ManageBuses)
- Table of all buses with type, seats, amenities
- Add new bus (modal form)
- Edit existing bus (inline modal)
- Delete bus — **checks for active schedules first** (prevents orphan data)

### Route Network (ManageRoutes)
- Table of all routes with source, destination, distance, fare
- Full CRUD
- Delete — checks for active schedules before allowing

### Schedule Control (ManageSchedules)
- All schedules with bus, route, date, status, seats
- Create new schedule
- Edit schedule
- Cancel / Delete — deletion prevented if bookings exist

### Passenger Intelligence (PassengerIntelligence)
- All bookings in the system
- Can view passenger details
- Can cancel bookings (today + future only)

### Audience Intelligence (UserManagement)
- All registered users
- View profile details
- Deactivate/delete user accounts

### Command Analytics (AdminReports)
- **Daily Report**: Bookings per day (last 30 days)
- **Revenue by Method**: UPI/Card/NetBanking breakdown
- **Bus-wise Revenue**: Which bus earns the most

---

## 📊 14. Sample Data Summary

| Table | Records |
|-------|---------|
| users | 5 (arun, priya, ravi, deepa, karthik) |
| admins | 1 (admin / Admin@123) |
| buses | 5 buses (TN01–TN05, AC/Non-AC/Sleeper) |
| routes | 5 routes (Chennai↔Coimbatore, Chennai↔Madurai, etc.) |
| stops | 12 stops (Routes 1,2,3 only) |
| schedules | 8 schedules (next 1–2 days using CURRENT_DATE) |
| seats | 50 seats (40 for Bus 1, 10 for Bus 2) |
| bookings | 5 bookings (4 confirmed, 1 cancelled) |
| booked_seats | 4 records |
| passengers | 6 passenger records |
| payments | 5 payments (UPI, Card, NetBanking, Wallet) |
| cancellations | 1 cancellation (booking #3, 80% refund) |

### Demo Credentials
| Role | Email / Username | Password |
|------|-----------------|----------|
| User | `arun@example.com` | `Password@123` |
| Admin | `admin` | `Admin@123` |

---

## 🚀 15. How to Run the Project

```bash
# One-command startup
./start.sh

# What it does:
# 1. Kills anything on ports 3001 and 5173
# 2. Installs npm dependencies if missing
# 3. Checks if btbs_db database exists; creates + seeds it if not
# 4. Starts backend (NestJS on :3001) + frontend (Vite on :5173) concurrently

# Manual DB reset:
npm run db:setup
```

---

## 📐 16. Key Design Decisions

| Decision | Reasoning |
|----------|-----------|
| NestJS over Express | Built-in DI, Guards, Decorators, TypeORM integration |
| TypeORM with `synchronize: false` | Manual schema control via SQL files (better for DBMS course) |
| SessionStorage over LocalStorage | Session dies on browser close — better security |
| DB Transactions for booking | Prevents double-booking race conditions |
| Atomic cancellation | Booking update + seat release in one transaction |
| JWT with role in payload | Enables role-based access control on both BE and FE |
| `fare_multiplier` on schedules | Dynamic pricing (peak hours, demand, weekends) |
| Triggers for seat count | Decrement/restore `available_seats` automatically in DB |

---

## 🧩 17. DBMS Concepts Demonstrated

| Concept | Where |
|---------|-------|
| Normalization (1NF–3NF) | All 12 properly normalized tables |
| Primary Keys | Every table |
| Foreign Keys + Referential Integrity | buses→seats, routes→schedules, users→bookings, etc. |
| Constraints (CHECK, UNIQUE, NOT NULL) | bus_type enum, seat uniqueness, fare range |
| Indexes | 9 custom indexes for performance |
| Views | 7 views covering different report angles |
| Stored Functions | 4 PL/pgSQL functions |
| Triggers | 5 triggers for automation |
| Transactions | Booking + Cancellation use `queryRunner` transactions |
| Aggregate Queries | Revenue reports, COUNT, SUM, GROUP BY |
| JOINs | Inner, Left, multiple-table joins across all reports |
| Subqueries | User booking frequency query (Q8) |

---

*Report generated: April 2026 · BTBS v1.0 · KRCE Semester IV DBMS Project*
