# 🚌 Bus Ticket Booking System (BTBS)

> **DBMS Mini Project — Semester IV, B.E. CSE**  
> Tech Stack: **PostgreSQL · NestJS · React · Vite**

---

## 📁 Project Structure

```
BTBS/
├── docs/                      ← DBMS documentation & report
│   ├── 01_problem_statement.md
│   ├── 02_er_diagram.md
│   ├── 03_normalization.md
│   ├── 04_data_dictionary.md
│   └── 05_viva_qa.md
├── database/                  ← PostgreSQL SQL files
│   ├── schema.sql             ← CREATE TABLE statements
│   ├── sample_data.sql        ← INSERT sample data
│   └── procedures_triggers.sql← Views, Functions, Triggers, Queries
├── backend/                   ← NestJS REST API
│   └── src/
│       ├── auth/              ← JWT auth (register, login, admin-login)
│       ├── users/             ← User profile
│       ├── admin/             ← Admin module
│       ├── buses/             ← Bus CRUD
│       ├── routes/            ← Route CRUD
│       ├── schedules/         ← Schedule CRUD + search
│       ├── seats/             ← Seat lookup
│       ├── bookings/          ← Booking creation, history, cancel
│       ├── payments/          ← Simulated payment
│       ├── cancellations/     ← Cancel + refund logic
│       └── reports/           ← Admin reports
└── frontend/                  ← React Vite app (17 pages)
    └── src/
        ├── pages/             ← All user and admin pages
        ├── components/        ← Navbar
        ├── services/          ← Axios API wrapper
        └── context/           ← Auth context
```

---

## 🗄️ Database Design

| Tables | Count |
|---|---|
| Normalized Tables | 12 |
| Normal Form | 3NF |
| Triggers | 4 |
| Views | 5 |
| Functions | 4 |
| Indexes | 6 |

---

## ⚡ Quick Start

### Step 1: Setup PostgreSQL Database

```bash
# Create database
psql -U postgres -c "CREATE DATABASE btbs_db;"

# Run schema
psql -U postgres -d btbs_db -f database/schema.sql

# Load sample data
psql -U postgres -d btbs_db -f database/sample_data.sql

# Load triggers, views, functions
psql -U postgres -d btbs_db -f database/procedures_triggers.sql
```

### Step 2: Start Backend

```bash
cd backend
npm install
# Copy .env.example to .env and set your PostgreSQL credentials
cp .env.example .env
npm run start:dev
# Backend runs on http://localhost:3001/api
```

### Step 3: Start Frontend

```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 🔐 Default Admin Credentials

| Field | Value |
|---|---|
| Username | `admin` |
| Password | `Admin@123` |

> First, insert the admin manually:
> ```sql
> INSERT INTO admins (username, email, password_hash, full_name)
> VALUES ('admin', 'admin@btbs.com', '$2b$10$...', 'BTBS Admin');
> ```
> Use `bcrypt.hash('Admin@123', 10)` in Node.js to generate the hash.

---

## 📑 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | User registration |
| POST | /api/auth/login | User login |
| POST | /api/auth/admin-login | Admin login |
| GET | /api/buses | List all buses |
| GET | /api/routes | List all routes |
| GET | /api/schedules?source=&destination=&date= | Search buses |
| POST | /api/bookings | Create booking |
| GET | /api/bookings/user/:id | User booking history |
| DELETE | /api/bookings/:id | Cancel booking |
| POST | /api/payments | Process payment |
| POST | /api/cancellations | Cancel with refund |
| GET | /api/reports/daily | Daily report |
| GET | /api/reports/revenue | Revenue by method |
| GET | /api/reports/bus-wise | Bus-wise report |
| GET | /api/reports/summary | Dashboard summary |

---

## 📚 DBMS Concepts Covered

- ✅ Entity-Relationship (ER) Diagram
- ✅ Normalization (1NF, 2NF, 3NF)
- ✅ Data Dictionary
- ✅ Primary Keys, Foreign Keys, UNIQUE, CHECK, DEFAULT
- ✅ JOINs (INNER, LEFT)
- ✅ Aggregate Functions (COUNT, SUM, AVG)
- ✅ Subqueries
- ✅ Views (5 views)
- ✅ Triggers (4 triggers)
- ✅ Stored Functions (4 functions)
- ✅ Indexes (6 indexes)
- ✅ Referential Integrity
- ✅ Transactions

---

## 🙌 Technology Acknowledgment

| Layer | Technology | Version |
|---|---|---|
| Database | PostgreSQL | 15+ |
| Backend | NestJS + TypeORM | 10+ |
| Frontend | React + Vite | 19+ |
| Auth | JWT + BCrypt | Latest |
| HTTP Client | Axios | Latest |
