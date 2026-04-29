# 🚌 Bus Ticket Booking System (BTBS) — Project Charter & Report

> **DBMS Mini Project — Semester IV, B.E. CSE**  
> **Prepared for KRCE Evaluation**

---

# PART 1: PROJECT CHARTER

## 1.1 Project Overview
**Project Title:** Bus Ticket Booking System (BTBS)  
**Objective:** To design and implement a robust, automated web-based platform for booking bus tickets, managing schedules, and generating administrative reports, backed by a highly normalized Relational Database Management System (RDBMS).

## 1.2 Vision & Mission
- **Vision:** To eliminate the inefficiencies of manual bus ticket booking by providing a seamless, real-time digital experience for both passengers and operators.
- **Mission:** Implement a 3-tier architecture application that covers all core DBMS concepts including ACID properties, normalization, and complex querying.

## 1.3 Technology Stack
| Layer | Technology | Rationale |
|---|---|---|
| **Frontend** | React + Vite | High performance, component-based UI for dynamic seat selection. |
| **Backend** | NestJS (Node.js) | Structured, scalable enterprise-grade backend for REST APIs. |
| **Database** | PostgreSQL | Robust, ACID-compliant open-source relational database. |
| **API Wrapper**| Axios | Efficient HTTP client for frontend-backend communication. |
| **Security** | JWT + BCrypt | Secure authentication and password hashing. |
| **Styling** | Vanilla CSS | Custom, lightweight design for premium aesthetics. |

## 1.4 Project Scope
### ✅ In-Scope (Functional)
- **User Module:** Registration, Login, Profile, Booking History, Ticket PDF.
- **Search Module:** Source-to-Destination bus lookup with date filtering.
- **Booking Module:** Seat selection (Window/Aisle), Passenger details, Simulated Payment.
- **Cancellation Module:** One-click cancellation with automated refund calculation.
- **Admin Module:** CRUD for Buses, Routes, and Schedules.
- **Reporting Module:** Daily booking analytics, revenue tracking, and bus-wise occupancy.

### ❌ Out-of-Scope (Future Enhancements)
- Real-world Payment Gateway (Stripe/Razorpay) integration.
- GPS Live Tracking for buses.
- SMS/Email notifications.
- Android/iOS mobile application.

## 1.5 Success Criteria
1. Completion of a fully normalized (3NF) database with 12+ tables.
2. Zero data redundancy in seat allocation (preventing double booking).
3. Successful implementation of all CRUD operations for Admin and User.
4. Generation of accurate financial and operational reports.

---

# PART 2: PROJECT REPORT

## 2.1 Introduction
The **Bus Ticket Booking System (BTBS)** is a software solution designed to automate the process of ticket purchase and reservation for bus travel. Unlike traditional manual systems, BTBS provides users with real-time information regarding seat availability, routes, fares, and travel times, all accessible through a responsive web interface.

## 2.2 Problem Statement
### The Legacy System (Manual)
- **Inefficiency:** Long queues and limited booking office hours.
- **Errors:** Manual seat allocation often leads to double bookings or over-capacity.
- **Data Silos:** Lack of centralized record-keeping for revenue and passenger history.
- **Accessibility:** Passengers must physically visit counters for both booking and cancellation.

### The Proposed Solution
- **24/7 Availability:** Book from anywhere at any time.
- **Data Integrity:** Database constraints and triggers ensure seat uniqueness and data consistency.
- **Admin Control:** Centralized dashboard to monitor the entire fleet and financial health.

## 2.3 System Architecture
The system follows a standard **3-Tier Architecture**:

```mermaid
graph TD
    subgraph Client_Layer
        A[React Frontend]
    end
    subgraph Application_Layer
        B[NestJS REST API]
        C[Business Logic]
        D[Authentication / JWT]
    end
    subgraph Database_Layer
        E[(PostgreSQL Database)]
        F[Triggers & Functions]
        G[Views & Indexes]
    end
    A <-->|HTTP/JSON| B
    B --- C
    C --- D
    B <-->|SQL| E
    E --- F
    E --- G
```

## 2.4 Database Design
### 2.4.1 Normalized Tables
The database consists of **12 normalized tables** (3rd Normal Form):
1.  **Users:** Stores credentials and profile information.
2.  **Admins:** Separate table for administrative credentials.
3.  **Buses:** Information about bus types, numbers, and features.
4.  **Routes:** Origin, destination, distance, and base fares.
5.  **Stops:** Intermediate points along a route.
6.  **Schedules:** Concrete instances of a bus on a route on a specific date.
7.  **Seats:** Definition of all seats in a specific bus.
8.  **Bookings:** Top-level reservation records.
9.  **Booked_Seats:** mapping between bookings, seats, and schedules.
10. **Passengers:** Detailed information for each person in a booking.
11. **Payments:** Transaction logs and payment methods.
12. **Cancellations:** Refund calculations and status tracking.

### 2.4.2 ER Diagram Summary
- **One-to-Many:** A Route has many Stops. A Bus has many Seats.
- **Many-to-Many:** Users book many Schedules (resolved via Bookings and Booked_Seats).

## 2.5 DBMS Implementation Highlights
| Concept | Implementation in BTBS |
|---|---|
| **Normalization** | Data split into 12 tables to eliminate redundancy and update anomalies. |
| **Triggers** | Automatically updates `available_seats` in the `schedules` table when a booking is confirmed. |
| **Views** | `v_daily_bookings` and `v_revenue_summary` for fast admin reporting. |
| **Functions** | `fn_calculate_refund` to compute refund amounts based on time remaining for departure. |
| **Indexes** | B-Tree indexes on `travel_date`, `source_city`, and `destination_city` for fast search. |
| **ACID** | Use of Database Transactions for the Seat Booking process to ensure atomicity. |

## 2.6 Modules & Key Features
1.  **Secure Authentication:** Password hashing using BCrypt and session management via JWT.
2.  **Dynamic Bus Search:** Real-time filtering based on source, destination, and travel date.
3.  **Interactive Seat Map:** Visual representation of seats where users can select specific positions.
4.  **Simulated Payment:** A robust payment gateway mockup that records transaction IDs.
5.  **E-Ticket Generation:** Digital tickets viewable in the user history.
6.  **Admin Dashboard:** Overview of total bookings, today's revenue, and active buses.

## 2.7 Conclusion
The **Bus Ticket Booking System** successfully demonstrates the power of a modern RDBMS in solving real-world logistical problems. By leveraging **PostgreSQL**'s advanced features like triggers and views, the application ensures high data integrity and performance. The full-stack implementation using **NestJS** and **React** provides a professional-grade user experience, making it a comprehensive solution for modern travel agencies.

---
*Created as part of the DBMS Mini Project - KRCE Semester IV*
