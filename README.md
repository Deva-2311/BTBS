<div align="center">

# 🚌 Bus Ticket Booking System (BTBS) — v2.0

**A production-grade, full-stack bus ticket booking platform built as a DBMS Mini Project.**

[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2016-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![NestJS](https://img.shields.io/badge/Backend-NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![React](https://img.shields.io/badge/Frontend-React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

> **B.E. CSE — Semester IV | Database Management Systems (DBMS)**  
> Demonstrates 14+ core DBMS concepts in a real-world, end-to-end application.

[🚀 Quick Start](#-quick-start) · [📐 Architecture](#-architecture) · [🗄️ Database Design](#️-database-design) · [📋 API Reference](#-api-reference) · [📚 Documentation](#-documentation)

</div>

---

## 🆕 What's New in v2.0

| Change | Details |
|---|---|
| 🔐 **Unified Login** | Single personnel login page — system auto-detects user vs admin role based on credentials (email → user, username → admin) |
| 🔍 **City Autocomplete** | Smart dropdown with live filtering when typing city names in Search and Home pages; fetches cities from the routes database |
| 👥 **User Management** | New admin module for managing registered users |
| 📊 **Passenger Intelligence** | New admin analytics page for booking insights |
| 🧩 **Stops Module** | Backend support for intermediate route stops |
| 🎨 **Voyager Design System** | Premium atomic UI component library: Card, Button, Badge, Input, StatCard, DataTable, SearchBar, FilterPill, Logo, DecommissionModal |
| 🛡️ **Protected Routes** | Role-based route guards with unified redirect to `/login` |
| 🎫 **PDF E-Ticket Export** | Download booking tickets as high-quality PDFs |
| 🚫 **Decommission Modal** | Premium confirmation modal for admin delete operations with dependency checks |
| ⚡ **Performance** | Cached API calls, optimized re-renders, additional database indexes |

---

## ✨ What is BTBS?

BTBS is a **full-stack bus ticket booking system** that digitizes the complete lifecycle of intercity bus travel:

```
🔎 Search Buses  →  💺 Select Seats  →  👤 Enter Passengers  →  💳 Pay  →  🎫 Get E-Ticket
```

It features a **premium "Voyager" design system** on the frontend and a **PostgreSQL-powered backend** demonstrating triggers, views, stored functions, normalized schema design, and role-based access control — everything required for a production-grade DBMS project.

---

## 🎯 Features at a Glance

### 👤 Passenger Portal
| Feature | Details |
|---|---|
| 🔎 Smart Bus Search | Filter by source city, destination, and travel date with **live city autocomplete** |
| 💺 Interactive Seat Map | Dual-deck visual floor plan with real-time availability |
| 👥 Multi-Passenger Booking | 1–6 passengers per booking with individual details |
| 💳 Payment Gateway (Simulated) | UPI · Credit/Debit Card · Net Banking · Wallet |
| 🎫 Digital E-Ticket | Printable e-ticket with PNR, seat numbers — **downloadable as PDF** |
| 📋 Booking History | Full travel history with status tracking |
| ❌ Online Cancellation | Time-based refund: 90% / 75% / 50% / 0% |

### 🛡️ Admin Panel
| Feature | Details |
|---|---|
| 📊 Operations Dashboard | KPI cards: Revenue, Bookings, Confirmed, Cancelled |
| 🚌 Fleet Management | Add/edit/delete buses with search and type filters |
| 🗺️ Route Network | Manage routes with city search, stops, and distance/fare info |
| 📅 Schedule Control | Seat availability bars, status filters, today's runs |
| 📈 Analytics & Reports | Daily bookings, revenue by method, bus performance |
| 👥 User Management | View, manage, and monitor registered passengers |
| 🔍 Passenger Intelligence | Deep booking analytics and passenger insights |

### 🗄️ Database Highlights
| Concept | Count | Detail |
|---|---|---|
| Normalized Tables | **12** | All in 3NF (includes `stops` table) |
| Triggers | **4** | Seat reduce/restore, booking ref, capacity guard |
| Stored Functions | **4** | Fare calc, refund logic, PNR generator, seat count |
| Views | **5** | Available buses, revenue, occupancy, user history |
| Indexes | **9** | Route-date, user-id, seat, payment, composite search indexes |
| Constraints | **20+** | CHECK, UNIQUE, FK with ON DELETE CASCADE/RESTRICT rules |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│              PRESENTATION LAYER                         │
│   React 18 + Vite · Framer Motion · Lucide React        │
│   Voyager Design System (Glassmorphic UI)               │
│   20 pages · Atomic UI component library                │
│   City Autocomplete · PDF Export · Role-Based Nav        │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTP REST / JSON
                        ▼
┌─────────────────────────────────────────────────────────┐
│              BUSINESS LOGIC LAYER                       │
│   NestJS (TypeScript) · REST API · TypeORM              │
│   12 modules · JWT Auth · BCrypt · RBAC Guards          │
│   Unified Auth (user + admin) · Stops · Reports         │
└───────────────────────┬─────────────────────────────────┘
                        │ SQL / TypeORM
                        ▼
┌─────────────────────────────────────────────────────────┐
│              DATA LAYER                                 │
│   PostgreSQL 16 · ACID Transactions                     │
│   12 Tables · 4 Triggers · 5 Views · 4 Functions       │
│   9 Indexes · Role: btbs_user (least privilege)         │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
BTBS/
│
├── 📂 database/                    ← All SQL files (run in order)
│   ├── schema.sql                  ← CREATE TABLE + constraints + indexes (12 tables)
│   ├── procedures_triggers.sql     ← Triggers, functions, views
│   ├── sample_data.sql             ← Demo buses, routes, schedules, admin
│   ├── sql_queries.sql             ← Useful query reference
│   └── verify_upgrade.sql          ← Integrity verification queries
│
├── 📂 backend/                     ← NestJS REST API
│   ├── src/
│   │   ├── auth/                   ← JWT login · register · admin-login · guards
│   │   │   ├── decorators/         ← @Roles() decorator
│   │   │   └── guards/             ← RolesGuard (RBAC enforcement)
│   │   ├── users/                  ← Passenger profile management
│   │   ├── admin/                  ← Admin entity & management
│   │   ├── buses/                  ← Fleet CRUD (admin-protected)
│   │   ├── routes/                 ← Route definitions (admin-protected)
│   │   ├── stops/                  ← Intermediate route stops [NEW in v2]
│   │   ├── schedules/              ← Schedule management + availability
│   │   ├── seats/                  ← Seat layout per bus/schedule
│   │   ├── bookings/               ← Core booking: create, view, cancel
│   │   ├── payments/               ← Payment simulation & status
│   │   ├── cancellations/          ← Cancellation + refund calculation
│   │   └── reports/                ← Admin analytics (daily/revenue/bus-wise)
│   ├── .env.example                ← Environment variable template
│   └── package.json
│
├── 📂 frontend/                    ← React 18 + Vite SPA
│   ├── src/
│   │   ├── pages/                  ← All user-facing pages
│   │   │   ├── Home.jsx            ← Landing page with hero search + autocomplete
│   │   │   ├── SearchBuses.jsx     ← Advanced search with city autocomplete
│   │   │   ├── BusList.jsx         ← Schedule cards with fares
│   │   │   ├── SeatSelection.jsx   ← Interactive dual-deck seat map
│   │   │   ├── PassengerDetails.jsx← Multi-passenger step form
│   │   │   ├── Payment.jsx         ← Secure payment terminal UI
│   │   │   ├── BookingConfirmation.jsx ← Celebratory confirmation page
│   │   │   ├── TicketDetails.jsx   ← Printable digital e-ticket with PDF export
│   │   │   ├── BookingHistory.jsx  ← Activity feed with cancellation
│   │   │   ├── Login.jsx           ← Unified login (user + admin) [UPDATED in v2]
│   │   │   ├── Register.jsx        ← Multi-step registration
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx     ← KPI cards + nav tiles
│   │   │       ├── ManageBuses.jsx        ← Fleet management + filters
│   │   │       ├── ManageRoutes.jsx       ← Route network + search
│   │   │       ├── ManageSchedules.jsx    ← Schedule control + seat bars
│   │   │       ├── AdminReports.jsx       ← Analytics + payment cards
│   │   │       ├── PassengerIntelligence.jsx ← Booking insights [NEW in v2]
│   │   │       └── UserManagement.jsx     ← User admin panel [NEW in v2]
│   │   ├── components/
│   │   │   ├── Navbar.jsx               ← Glassmorphic sticky nav (role-aware)
│   │   │   ├── ProtectedRoute.jsx       ← Role-based route guard
│   │   │   └── ui/
│   │   │       ├── index.jsx            ← Atomic UI: Card, Button, Badge, Input,
│   │   │       │                            StatCard, DataTable, SearchBar, FilterPill
│   │   │       ├── Logo.jsx             ← Voyager brand component
│   │   │       ├── CityAutocomplete.jsx ← Smart city dropdown [NEW in v2]
│   │   │       └── DecommissionModal.jsx← Premium delete confirmation
│   │   ├── context/AuthContext.jsx ← JWT auth state management (session-based)
│   │   ├── services/
│   │   │   ├── api.js              ← Axios instance with auth interceptor
│   │   │   └── pdfExport.js        ← E-ticket PDF generation [NEW in v2]
│   │   └── index.css               ← Global design system (CSS variables)
│   └── package.json
│
├── 📂 docs/                        ← DBMS project documentation
│   ├── FULL_PROJECT_REPORT.md      ← Complete 16-mark level report
│   ├── REPORT_STEPS_1_TO_6.md      ← Steps 1–7 detailed report
│   ├── PROJECT_RECORD_AND_CHARTER.md ← Project record document
│   ├── btbs_project_report.md      ← Comprehensive project report
│   ├── 01_problem_statement.md     ← Problem analysis
│   ├── 02_er_diagram.md            ← ER diagram explanation
│   ├── 03_normalization.md         ← 1NF → 2NF → 3NF walkthrough
│   ├── 04_data_dictionary.md       ← All 12 table schemas
│   └── 05_viva_qa.md               ← 30 DBMS viva Q&A
│
├── start.sh                        ← One-command project launcher
├── voyager-run.sh                  ← Alternative launcher (Node 22 runtime)
├── package.json                    ← Root workspace (concurrently)
├── .gitignore
└── README.md                       ← This file
```

---

## 🚀 Quick Start

> **Prerequisites:** Node.js 20+, PostgreSQL 16, npm

### Option A — One Command (Recommended)

```bash
# Clone the repository
git clone https://github.com/Deva-2311/BTBS.git
cd BTBS

# Configure environment
cp backend/.env.example backend/.env
# Edit backend/.env with your PostgreSQL credentials

# Launch everything
./start.sh
```

### Option B — Node 18 Environment (Alternative)

If your system is running Node.js 18, use the portable runtime script:

```bash
bash voyager-run.sh
```

### Option C — Manual Setup

```bash
# 1. Install dependencies
npm run install:all

# 2. Setup database
npm run db:setup

# 3. Start backend (in one terminal)
cd backend && npm run start:dev

# 4. Start frontend (in another terminal)
cd frontend && npm run dev
```

**Running on:**
- 🌐 Frontend: `http://localhost:5173`
- ⚙️ Backend API: `http://localhost:3001/api`
- 🗄️ Database: `postgresql://localhost:5432/btbs_db`

---

## 🔐 Authentication

### Unified Login (v2.0)
Both users and admins now authenticate through a **single login page** at `/login`. The system auto-detects the role:

| Credential Type | Route After Login | How It Works |
|---|---|---|
| **Email** (e.g. `user@email.com`) | → `/search` | Authenticates as passenger |
| **Username** (e.g. `admin`) | → `/admin/dashboard` | Authenticates as administrator |

### User Account (Register via UI)
Visit `http://localhost:5173/register` to create a passenger account.

### Admin Account (Pre-seeded)
| Field | Value |
|---|---|
| URL | `http://localhost:5173/login` |
| Username | `admin` |
| Password | `Admin@123` |

> Admin credentials are loaded via `sample_data.sql`. The password hash is generated with BCrypt (10 salt rounds).

---

## 📋 API Reference

### Authentication
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | None | Register new user |
| POST | `/api/auth/login` | None | User login (email) → JWT |
| POST | `/api/auth/admin-login` | None | Admin login (username) → JWT |

### Booking Flow
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/schedules` | None | Search buses `?source=&destination=&date=` |
| GET | `/api/seats/bus/:id` | JWT | Get seat map `?scheduleId=` |
| POST | `/api/bookings` | JWT | Create booking |
| GET | `/api/bookings/:id` | JWT | Get booking details |
| GET | `/api/bookings/user/:id` | JWT | User booking history |
| POST | `/api/payments` | JWT | Process payment |
| POST | `/api/cancellations` | JWT | Cancel with refund |

### Routes & Stops
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/routes` | None | List all routes (used by autocomplete) |
| GET | `/api/stops` | None | List all stops |
| GET | `/api/stops/route/:routeId` | None | Get stops for a route |

### Admin (Role: admin)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET/POST | `/api/buses` | Admin | List / Create bus |
| PUT/DELETE | `/api/buses/:id` | Admin | Update / Delete bus |
| GET/POST | `/api/routes` | Admin | List / Create route |
| PUT/DELETE | `/api/routes/:id` | Admin | Update / Delete route |
| GET/POST | `/api/schedules` | Admin | List / Create schedule |
| GET/POST | `/api/stops` | Admin | Manage route stops |
| GET | `/api/users` | Admin | List all users |
| GET | `/api/reports/summary` | Admin | Dashboard KPIs |
| GET | `/api/reports/daily` | Admin | Daily bookings (30 days) |
| GET | `/api/reports/revenue` | Admin | Revenue by payment method |
| GET | `/api/reports/bus-wise` | Admin | Bus performance ranking |

---

## 🗄️ Database Design

### Schema Overview

```
users ──────────────────────────────┐
                                    │ 1:M
admins                              ▼
                              bookings ──1:1── payments
buses ────1:M── schedules ──M:1──┘     │
routes ───1:M──┘                        ├──1:M── passengers
  │                                     ├──1:M── booked_seats ──M:1── seats
  └──1:M── stops                        └──1:1── cancellations
buses ──1:M── seats
```

### Tables (12)

| # | Table | Purpose | Key Constraints |
|---|---|---|---|
| 1 | `users` | Registered passengers | UNIQUE email, phone |
| 2 | `admins` | Admin accounts | UNIQUE username, email |
| 3 | `buses` | Fleet registry | CHECK bus_type, total_seats > 0 |
| 4 | `routes` | City-to-city routes | CHECK distance > 0, fare > 0 |
| 5 | `stops` | Intermediate route stops | UNIQUE (route_id, stop_order) |
| 6 | `schedules` | Bus runs per date | UNIQUE (bus, date, time), fare_multiplier |
| 7 | `seats` | Seat layout per bus | UNIQUE (bus_id, seat_number) |
| 8 | `bookings` | Core booking records | UNIQUE booking_reference |
| 9 | `booked_seats` | Seat-schedule junction | UNIQUE (seat_id, schedule_id) |
| 10 | `passengers` | Per-passenger details | CHECK age 1–120 |
| 11 | `payments` | Payment records | CHECK payment_method IN (...) |
| 12 | `cancellations` | Cancellation + refund | CHECK refund 0–100% |

### Key DBMS Features

**Triggers:**
```sql
-- Auto-reduces seat count after booking (prevents overbooking)
trg_reduce_seats_on_booking  →  AFTER INSERT ON bookings

-- Restores seats when booking is cancelled
trg_restore_seats_on_cancel  →  AFTER UPDATE ON bookings

-- Auto-generates PNR (BTBS-YYMMDD-NNNN)
trg_set_booking_reference    →  BEFORE INSERT ON bookings
```

**Views:**
```sql
vw_available_buses        -- Joins schedules + buses + routes for search
vw_user_booking_history   -- Full booking details with payments
vw_admin_revenue_report   -- Daily revenue aggregation
vw_bus_occupancy          -- Seat fill percentage per schedule
```

**Performance Indexes (9):**
```sql
idx_schedules_route_date    -- Bus search by route + date
idx_schedules_search_v2     -- Composite: date + status + route
idx_bookings_user_id        -- Booking history lookup
idx_bookings_date           -- Reporting by date range
idx_booked_seats_schedule   -- Seat availability check
idx_seats_bus_id            -- Seat map loading
idx_payments_booking_id     -- Payment lookup
idx_passengers_booking      -- Passenger details
idx_routes_source_dest      -- Route search by cities
```

---

## 🎬 Demo Walkthrough

### 1. Passenger Flow
1. Open `http://localhost:5173`
2. Register a new account at `/register`
3. **Login at `/login`** with your email and password
4. Search for buses: **Chennai → Coimbatore** (type city names — autocomplete will suggest!)
5. Click **"Book Now"** on any schedule
6. Select 2 seats on the interactive floor plan
7. Fill passenger details (Name, Age, Gender)
8. Choose **UPI** payment → confirm
9. View the **Booking Confirmation** with PNR
10. Click **"View E-Ticket"** → printable ticket / **download as PDF**

### 2. Admin Flow
1. Visit `http://localhost:5173/login`
2. Enter **`admin`** as identifier + **`Admin@123`** as password
3. Auto-redirected to **Dashboard** — KPI cards, system info
4. Go to **Fleet** → Add a new bus
5. Go to **Schedules** → observe seat availability bars
6. Go to **Reports** → see revenue breakdown cards
7. Go to **Users** → manage registered passengers
8. Go to **Bookings** → passenger intelligence analytics

### 3. Cancellation Flow
1. Go to `/bookings/history`
2. Click **"Cancel Booking"** on a confirmed booking
3. View refund percentage based on time remaining
4. Observe seat count restored automatically (DB trigger)

---

## 📚 Documentation

| Document | Description |
|---|---|
| [`docs/FULL_PROJECT_REPORT.md`](docs/FULL_PROJECT_REPORT.md) | Complete 16-mark level DBMS report |
| [`docs/REPORT_STEPS_1_TO_6.md`](docs/REPORT_STEPS_1_TO_6.md) | Detailed steps 1–7 with ER, schema, triggers |
| [`docs/PROJECT_RECORD_AND_CHARTER.md`](docs/PROJECT_RECORD_AND_CHARTER.md) | Project record and charter document |
| [`docs/btbs_project_report.md`](docs/btbs_project_report.md) | Comprehensive project report |
| [`docs/01_problem_statement.md`](docs/01_problem_statement.md) | Problem analysis and proposed solution |
| [`docs/02_er_diagram.md`](docs/02_er_diagram.md) | ER diagram with cardinality explanation |
| [`docs/03_normalization.md`](docs/03_normalization.md) | 1NF → 2NF → 3NF with examples |
| [`docs/04_data_dictionary.md`](docs/04_data_dictionary.md) | All 12 table schemas documented |
| [`docs/05_viva_qa.md`](docs/05_viva_qa.md) | 30 DBMS viva Q&A (exam-ready) |

---

## 🛠️ Technology Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Database | **PostgreSQL** | 16 | Primary RDBMS — ACID, triggers, views, functions |
| Backend | **NestJS** | 10+ | Modular TypeScript REST API framework |
| ORM | **TypeORM** | 0.3+ | Entity mapping, query building, migrations |
| Frontend | **React** | 18 | Component-based SPA |
| Bundler | **Vite** | 5+ | Fast HMR development server |
| Language | **TypeScript** | 5+ | Type-safe backend development |
| Auth | **JWT + BCrypt** | Latest | Stateless auth + secure password hashing |
| Animation | **Framer Motion** | 11+ | Physics-based UI animations |
| Icons | **Lucide React** | Latest | Consistent icon system |
| HTTP Client | **Axios** | Latest | API communication with interceptors |
| PDF Export | **html2canvas + jsPDF** | Latest | E-ticket PDF generation |

---

## 🎓 DBMS Concepts Covered

```
✅ Entity-Relationship (ER) Diagram        ✅ Third Normal Form (3NF)
✅ 1NF → 2NF → 3NF Normalization           ✅ Primary Keys (SERIAL)
✅ Foreign Keys with CASCADE / RESTRICT    ✅ UNIQUE Constraints
✅ CHECK Constraints                         ✅ DEFAULT values
✅ INNER JOIN across 5+ tables              ✅ LEFT JOIN
✅ Aggregate Functions (COUNT, SUM, AVG)    ✅ GROUP BY / HAVING
✅ Subqueries (IN, EXISTS)                  ✅ Stored Functions (plpgsql)
✅ AFTER INSERT / UPDATE Triggers           ✅ BEFORE INSERT Triggers
✅ Views (virtual tables)                   ✅ B-Tree Indexes
✅ Composite Indexes                        ✅ Referential Integrity
✅ ACID Transactions                        ✅ Role-Based Access Control
✅ Data Dictionary                          ✅ Sequence-based PNR generation
```

---

## 📌 Version History

| Version | Date | Highlights |
|---|---|---|
| **v2.0** | April 2025 | Unified login, city autocomplete, user management, passenger intelligence, stops module, PDF export, decommission modal, Voyager design system |
| **v1.0** | March 2025 | Initial release — 12 tables, full booking flow, admin panel, separate login pages |

---

## 🤝 Contributing

This is a DBMS mini-project. Contributions, bug reports, and suggestions are welcome.

```bash
git checkout -b feature/your-feature
git commit -m "feat: your feature description"
git push origin feature/your-feature
```

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built with ❤️ for DBMS learning — PostgreSQL + NestJS + React**

*Dev Prasath · B.E. CSE · KRCE · Semester IV · 2024–2025*

</div>
