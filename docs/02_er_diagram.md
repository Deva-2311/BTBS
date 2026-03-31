# ER Diagram — Bus Ticket Booking System

## Entities and Attributes

### 1. USERS
| Attribute | Description | Key |
|---|---|---|
| user_id | Unique user identifier | PK |
| full_name | Full name of the user | |
| email | Email address | UNIQUE |
| phone | Mobile number | UNIQUE |
| password_hash | Encrypted password | |
| date_of_birth | Date of birth | |
| gender | Gender (M/F/Other) | |
| address | Residential address | |
| is_active | Account status | |
| created_at | Registration timestamp | |

### 2. ADMINS
| Attribute | Description | Key |
|---|---|---|
| admin_id | Unique admin identifier | PK |
| username | Admin username | UNIQUE |
| email | Admin email | UNIQUE |
| password_hash | Encrypted password | |
| full_name | Admin's full name | |
| created_at | Admin creation timestamp | |

### 3. BUSES
| Attribute | Description | Key |
|---|---|---|
| bus_id | Unique bus identifier | PK |
| bus_number | Registration number | UNIQUE |
| bus_name | Name of the bus/service | |
| bus_type | Type (AC/Non-AC/Sleeper/Semi-Sleeper) | |
| total_seats | Total capacity | |
| amenities | List of amenities | |
| is_active | Whether bus is active | |

### 4. ROUTES
| Attribute | Description | Key |
|---|---|---|
| route_id | Unique route identifier | PK |
| source_city | Starting city | |
| destination_city | Ending city | |
| distance_km | Distance in km | |
| estimated_duration | Travel duration | |
| base_fare | Base fare for the route | |

### 5. STOPS
| Attribute | Description | Key |
|---|---|---|
| stop_id | Unique stop identifier | PK |
| route_id | Route this stop belongs to | FK → routes |
| stop_name | Name of the stop | |
| stop_order | Order in the route | |
| arrival_time_offset | Minutes from departure | |
| departure_time_offset | Minutes from departure | |

### 6. SCHEDULES
| Attribute | Description | Key |
|---|---|---|
| schedule_id | Unique schedule identifier | PK |
| bus_id | Bus assigned to schedule | FK → buses |
| route_id | Route for this schedule | FK → routes |
| departure_time | Departure time | |
| arrival_time | Arrival time | |
| travel_date | Date of travel | |
| available_seats | Currently available seats | |
| fare_multiplier | Price factor for this schedule | |
| status | Active/Cancelled/Completed | |

### 7. SEATS
| Attribute | Description | Key |
|---|---|---|
| seat_id | Unique seat identifier | PK |
| bus_id | Bus the seat belongs to | FK → buses |
| seat_number | Seat number (e.g., A1, B2) | |
| seat_type | Window/Aisle/Middle | |
| deck | Upper/Lower (for sleeper) | |

### 8. BOOKINGS
| Attribute | Description | Key |
|---|---|---|
| booking_id | Unique booking identifier | PK |
| user_id | User who booked | FK → users |
| schedule_id | Schedule booked for | FK → schedules |
| booking_reference | Unique booking code | UNIQUE |
| booking_date | When booking was made | |
| total_amount | Total fare amount | |
| booking_status | Confirmed/Cancelled/Pending | |
| num_passengers | Number of passengers | |
| created_at | Booking creation timestamp | |

### 9. BOOKED_SEATS
| Attribute | Description | Key |
|---|---|---|
| booked_seat_id | Unique identifier | PK |
| booking_id | Associated booking | FK → bookings |
| seat_id | Seat that was booked | FK → seats |
| schedule_id | Schedule for this seat | FK → schedules |

### 10. PASSENGERS
| Attribute | Description | Key |
|---|---|---|
| passenger_id | Unique passenger identifier | PK |
| booking_id | Associated booking | FK → bookings |
| name | Passenger name | |
| age | Passenger age | |
| gender | Gender | |
| id_type | ID proof type | |
| id_number | ID proof number | |

### 11. PAYMENTS
| Attribute | Description | Key |
|---|---|---|
| payment_id | Unique payment identifier | PK |
| booking_id | Associated booking | FK → bookings |
| amount | Amount paid | |
| payment_method | UPI/Card/NetBanking/Wallet | |
| payment_status | Success/Failed/Pending | |
| transaction_id | Unique transaction reference | UNIQUE |
| payment_date | When payment was made | |

### 12. CANCELLATIONS
| Attribute | Description | Key |
|---|---|---|
| cancellation_id | Unique cancellation identifier | PK |
| booking_id | Cancelled booking | FK → bookings |
| cancellation_date | When cancelled | |
| reason | Reason for cancellation | |
| refund_amount | Amount to be refunded | |
| refund_status | Pending/Processed | |

---

## Relationships Between Entities

```
USERS ──────────< BOOKINGS >────────── SCHEDULES
                      │                     │
                      │                     │--- BUSES
                      │                     │--- ROUTES
                 PASSENGERS
                 BOOKED_SEATS >──────── SEATS
                 PAYMENTS
                 CANCELLATIONS

ROUTES ──────────< STOPS

BUSES ──────────< SEATS
               ──< SCHEDULES
```

## Cardinality Explanation

| Relationship | Type | Explanation |
|---|---|---|
| USER → BOOKINGS | One-to-Many | One user can make many bookings |
| SCHEDULE → BOOKINGS | One-to-Many | One schedule can have many bookings |
| BOOKING → PASSENGERS | One-to-Many | One booking can have multiple passengers |
| BOOKING → BOOKED_SEATS | One-to-Many | One booking can have multiple seats |
| BOOKING → PAYMENTS | One-to-One | One booking has one payment record |
| BOOKING → CANCELLATIONS | One-to-One | One booking has at most one cancellation |
| BUS → SCHEDULES | One-to-Many | One bus can have many schedules |
| ROUTE → SCHEDULES | One-to-Many | One route can have many schedules |
| ROUTE → STOPS | One-to-Many | One route has many intermediate stops |
| BUS → SEATS | One-to-Many | One bus has many seats |
| SEAT → BOOKED_SEATS | One-to-Many | One seat can be booked many times (on different dates) |

---

## DBMS Viva Explanation

**Q: Explain the ER Diagram in simple terms.**

A: The ER Diagram has 12 entities. A **User** logs in and makes **Bookings**. Each booking is for a specific **Schedule** — a Schedule links a **Bus** running on a **Route** on a particular date. When booking, the user selects **Seats** (stored in Booked_Seats), and enters **Passenger** details. A **Payment** is made for each booking. If cancelled, a **Cancellation** record is created. A Route can have multiple **Stops**. Buses have pre-defined seats. This design is fully normalized to 3NF.
