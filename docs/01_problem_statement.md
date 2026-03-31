# Bus Ticket Booking System — DBMS Mini Project Documentation

## Step 1: Project Overview

| Field | Details |
|---|---|
| **Project Title** | Bus Ticket Booking System (BTBS) |
| **Student** | B.E. CSE – Semester IV |
| **Type** | Individual Mini Project |
| **Tech Stack** | PostgreSQL · NestJS · React |
| **Subject** | Database Management Systems |

---

## Step 2: Problem Statement

### Existing System (Manual / Traditional)
The conventional bus ticket booking system involves passengers physically visiting bus stands or travel agencies to inquire about bus schedules, seat availability, and to purchase tickets. This manual approach has several limitations:

- **Long queues** at booking counters leading to time wastage.
- **Limited working hours** — tickets cannot be booked outside business hours.
- **Manual record-keeping** — prone to human error in seat allotment and fare calculation.
- **No real-time updates** — inability to check live seat availability.
- **Paper tickets** — easily lost or damaged.
- **No centralized data** — admin cannot efficiently track bookings, revenue, and reports.
- **Cancellation hassles** — passengers must visit the counter again for cancellations.
- **No payment history** — difficult to track transactions.

### Proposed System (Online Bus Ticket Booking System)
The proposed Bus Ticket Booking System is a web-based application that automates the entire ticket booking process:

- **24/7 availability** — users can book tickets anytime from anywhere.
- **Real-time seat availability** — live updates on available seats.
- **Automatic fare calculation** — fare computed based on route and class.
- **Digital tickets** — printable/downloadable e-tickets.
- **Secure payment simulation** — integrated payment module.
- **Easy cancellation** — online cancellation with automatic refund calculation.
- **Admin dashboard** — centralized management of buses, routes, bookings, and reports.
- **Complete booking history** — users can view all past bookings.
- **Database-driven** — all data stored in a normalized relational database (PostgreSQL).

---

## Step 3: Objectives

The primary objectives of the Bus Ticket Booking System are:

1. **To design and implement** a relational database using PostgreSQL with proper normalization.
2. **To develop** a full-stack web application using NestJS (backend) and React (frontend).
3. **To automate** the ticket booking, cancellation, and payment processes.
4. **To implement** role-based access control for Users and Admins.
5. **To demonstrate** key DBMS concepts: ER Diagram, Normalization, SQL queries, Triggers, Views, Functions, Indexes.
6. **To provide** a real-time seat selection interface.
7. **To generate** reports for admins on bookings, revenue, and occupancy.
8. **To allow** users to download/print their e-tickets.
9. **To implement** a simulated payment gateway with transaction tracking.
10. **To build** a project suitable for DBMS viva, practical records, and internal evaluation.

---

## Step 4: Scope of the Project

### In-Scope:
- User registration, login, profile management
- Bus search by source, destination, and date
- Seat selection and booking
- Passenger details capture
- Simulated payment processing
- Booking confirmation and e-ticket generation
- Ticket cancellation with refund logic
- Admin panel: manage buses, routes, schedules, users, bookings
- Reports: daily bookings, revenue, bus-wise, cancellations, occupancy

### Out-of-Scope:
- Real payment gateway integration (e.g., Razorpay, Stripe)
- Mobile app (iOS/Android)
- GPS tracking of buses
- Multi-language support
- Third-party bus operator integration

---

## Step 5: Feasibility Study

### Technical Feasibility
- PostgreSQL is a free, open-source RDBMS — widely used and well-documented.
- NestJS is a Node.js framework — lightweight and suitable for REST APIs.
- React is a JavaScript library — ideal for dynamic, component-based UIs.
- All technologies are industry-standard and suitable for student projects.

### Operational Feasibility
- The system is simple enough for end-users to navigate without training.
- Admin panel is intuitive with dashboard metrics.
- Clear booking flow reduces user errors.

### Economic Feasibility
- All technologies used are **free and open-source**.
- No licensing costs.
- Can be hosted on free platforms (Render, Railway, Vercel, Supabase).

---

## Step 6: System Architecture

```
┌─────────────────────────────────────────────┐
│                   CLIENT LAYER              │
│              React.js Frontend              │
│  (User Pages + Admin Panel + Ticket Print)  │
└─────────────────────┬───────────────────────┘
                      │  HTTP REST API
┌─────────────────────▼───────────────────────┐
│               APPLICATION LAYER             │
│              NestJS Backend                 │
│  (Controllers · Services · DTOs · Guards)   │
└─────────────────────┬───────────────────────┘
                      │  SQL Queries
┌─────────────────────▼───────────────────────┐
│                DATABASE LAYER               │
│              PostgreSQL Database            │
│  (Tables · Views · Triggers · Functions)    │
└─────────────────────────────────────────────┘
```

---

## Step 7: Functional Requirements

| # | Requirement |
|---|---|
| FR-01 | Users shall be able to register and login securely |
| FR-02 | Users shall be able to search buses by source, destination, and date |
| FR-03 | Users shall be able to view available seats for a selected bus |
| FR-04 | Users shall be able to select seats and enter passenger details |
| FR-05 | Users shall be able to make simulated payments |
| FR-06 | Users shall be able to view booking confirmation and download ticket |
| FR-07 | Users shall be able to cancel bookings |
| FR-08 | Admin shall be able to manage buses, routes, and schedules |
| FR-09 | Admin shall be able to view all bookings and user data |
| FR-10 | Admin shall be able to view revenue and booking reports |

---

## Step 8: Non-Functional Requirements

| # | Requirement |
|---|---|
| NFR-01 | The system should respond within 2 seconds for all queries |
| NFR-02 | The database should handle up to 10,000 concurrent bookings |
| NFR-03 | All passwords must be stored as bcrypt hashes |
| NFR-04 | JWT tokens must expire after 24 hours |
| NFR-05 | All API endpoints must be validated using DTOs |
| NFR-06 | The frontend should be responsive for mobile and desktop |
| NFR-07 | Database should enforce referential integrity |
| NFR-08 | Triggers must automatically update seat availability |
