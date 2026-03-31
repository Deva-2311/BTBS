# Data Dictionary — Bus Ticket Booking System

## Table 1: users

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| user_id | SERIAL | - | PK | Auto-incremented unique user ID |
| full_name | VARCHAR | 100 | NOT NULL | Full name of the user |
| email | VARCHAR | 150 | UNIQUE, NOT NULL | Email address for login |
| phone | VARCHAR | 15 | UNIQUE, NOT NULL | 10-digit mobile number |
| password_hash | VARCHAR | 255 | NOT NULL | bcrypt hashed password |
| date_of_birth | DATE | - | NULL | User's date of birth |
| gender | CHAR | 10 | CHECK ('Male','Female','Other') | Gender of user |
| address | TEXT | - | NULL | Residential address |
| is_active | BOOLEAN | - | DEFAULT TRUE | Account active/inactive status |
| created_at | TIMESTAMP | - | DEFAULT NOW() | Registration timestamp |

---

## Table 2: admins

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| admin_id | SERIAL | - | PK | Auto-incremented unique admin ID |
| username | VARCHAR | 50 | UNIQUE, NOT NULL | Admin login username |
| email | VARCHAR | 150 | UNIQUE, NOT NULL | Admin email |
| password_hash | VARCHAR | 255 | NOT NULL | bcrypt hashed password |
| full_name | VARCHAR | 100 | NOT NULL | Admin's full name |
| created_at | TIMESTAMP | - | DEFAULT NOW() | Admin creation timestamp |

---

## Table 3: buses

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| bus_id | SERIAL | - | PK | Auto-incremented unique bus ID |
| bus_number | VARCHAR | 20 | UNIQUE, NOT NULL | Vehicle registration number |
| bus_name | VARCHAR | 100 | NOT NULL | Name/brand of bus service |
| bus_type | VARCHAR | 20 | CHECK ('AC','Non-AC','Sleeper','Semi-Sleeper') | Type of bus |
| total_seats | INTEGER | - | NOT NULL, CHECK (>0) | Total seating capacity |
| amenities | TEXT | - | NULL | Comma-separated amenities list |
| is_active | BOOLEAN | - | DEFAULT TRUE | Whether bus is operational |
| created_at | TIMESTAMP | - | DEFAULT NOW() | Record creation timestamp |

---

## Table 4: routes

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| route_id | SERIAL | - | PK | Auto-incremented unique route ID |
| route_name | VARCHAR | 100 | NOT NULL | Route display name |
| source_city | VARCHAR | 100 | NOT NULL | Origin city |
| destination_city | VARCHAR | 100 | NOT NULL | Destination city |
| distance_km | NUMERIC | 8,2 | NOT NULL, CHECK (>0) | Distance in kilometers |
| estimated_duration | INTERVAL | - | NOT NULL | Estimated travel time |
| base_fare | NUMERIC | 10,2 | NOT NULL, CHECK (>0) | Base ticket price |
| is_active | BOOLEAN | - | DEFAULT TRUE | Route active/inactive |

---

## Table 5: stops

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| stop_id | SERIAL | - | PK | Auto-incremented unique stop ID |
| route_id | INTEGER | - | FK → routes(route_id) | Route this stop belongs to |
| stop_name | VARCHAR | 100 | NOT NULL | Name of the stop/city |
| stop_order | INTEGER | - | NOT NULL, CHECK (>0) | Order in route (1=first stop) |
| arrival_offset_mins | INTEGER | - | DEFAULT 0 | Minutes from departure |
| departure_offset_mins | INTEGER | - | DEFAULT 0 | Minutes from departure |

---

## Table 6: schedules

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| schedule_id | SERIAL | - | PK | Auto-incremented unique schedule ID |
| bus_id | INTEGER | - | FK → buses(bus_id), NOT NULL | Bus assigned |
| route_id | INTEGER | - | FK → routes(route_id), NOT NULL | Route for the schedule |
| departure_time | TIME | - | NOT NULL | Scheduled departure time |
| arrival_time | TIME | - | NOT NULL | Scheduled arrival time |
| travel_date | DATE | - | NOT NULL | Date of travel |
| available_seats | INTEGER | - | NOT NULL, CHECK (>=0) | Remaining available seats |
| fare_multiplier | NUMERIC | 4,2 | DEFAULT 1.0 | Price multiplier (1.0=normal, 1.5=peak) |
| status | VARCHAR | 20 | DEFAULT 'Active' | Active/Cancelled/Completed |
| created_at | TIMESTAMP | - | DEFAULT NOW() | Record creation timestamp |

---

## Table 7: seats

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| seat_id | SERIAL | - | PK | Auto-incremented unique seat ID |
| bus_id | INTEGER | - | FK → buses(bus_id), NOT NULL | Bus this seat belongs to |
| seat_number | VARCHAR | 10 | NOT NULL | Seat identifier (A1, B2, etc.) |
| seat_type | VARCHAR | 20 | CHECK ('Window','Aisle','Middle') | Type of seat |
| deck | VARCHAR | 10 | DEFAULT 'Lower' | Upper/Lower deck |
| UNIQUE | - | - | (bus_id, seat_number) | No duplicate seats per bus |

---

## Table 8: bookings

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| booking_id | SERIAL | - | PK | Auto-incremented unique booking ID |
| user_id | INTEGER | - | FK → users(user_id), NOT NULL | User who made booking |
| schedule_id | INTEGER | - | FK → schedules(schedule_id), NOT NULL | Schedule booked |
| booking_reference | VARCHAR | 20 | UNIQUE, NOT NULL | Unique booking code (e.g., BTBS-20240401-001) |
| booking_date | TIMESTAMP | - | DEFAULT NOW() | When booking was created |
| total_amount | NUMERIC | 10,2 | NOT NULL, CHECK (>0) | Total amount charged |
| booking_status | VARCHAR | 20 | DEFAULT 'Confirmed' | Confirmed/Cancelled/Pending |
| num_passengers | INTEGER | - | NOT NULL, CHECK (>0) | Number of passengers |
| created_at | TIMESTAMP | - | DEFAULT NOW() | Record creation timestamp |

---

## Table 9: booked_seats

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| booked_seat_id | SERIAL | - | PK | Auto-incremented unique ID |
| booking_id | INTEGER | - | FK → bookings(booking_id), NOT NULL | Associated booking |
| seat_id | INTEGER | - | FK → seats(seat_id), NOT NULL | Seat that was booked |
| schedule_id | INTEGER | - | FK → schedules(schedule_id), NOT NULL | Schedule for this seat |
| UNIQUE | - | - | (seat_id, schedule_id) | No duplicate seat for same schedule |

---

## Table 10: passengers

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| passenger_id | SERIAL | - | PK | Auto-incremented unique passenger ID |
| booking_id | INTEGER | - | FK → bookings(booking_id), NOT NULL | Associated booking |
| name | VARCHAR | 100 | NOT NULL | Passenger full name |
| age | INTEGER | - | NOT NULL, CHECK (>0 AND <=120) | Passenger age |
| gender | VARCHAR | 10 | CHECK ('Male','Female','Other') | Gender |
| id_type | VARCHAR | 30 | NULL | Aadhaar/PAN/Passport/Voter ID |
| id_number | VARCHAR | 50 | NULL | ID proof number |

---

## Table 11: payments

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| payment_id | SERIAL | - | PK | Auto-incremented unique payment ID |
| booking_id | INTEGER | - | FK → bookings(booking_id), UNIQUE | One payment per booking |
| amount | NUMERIC | 10,2 | NOT NULL, CHECK (>0) | Amount paid |
| payment_method | VARCHAR | 30 | NOT NULL | UPI/Card/NetBanking/Wallet |
| payment_status | VARCHAR | 20 | DEFAULT 'Pending' | Success/Failed/Pending |
| transaction_id | VARCHAR | 100 | UNIQUE, NULL | Payment gateway transaction ID |
| payment_date | TIMESTAMP | - | DEFAULT NOW() | Payment timestamp |

---

## Table 12: cancellations

| Field Name | Data Type | Size | Constraint | Description |
|---|---|---|---|---|
| cancellation_id | SERIAL | - | PK | Auto-incremented unique cancellation ID |
| booking_id | INTEGER | - | FK → bookings(booking_id), UNIQUE | One cancellation per booking |
| cancellation_date | TIMESTAMP | - | DEFAULT NOW() | When cancellation was requested |
| reason | TEXT | - | NULL | Reason for cancellation |
| refund_amount | NUMERIC | 10,2 | NOT NULL | Amount to be refunded |
| refund_percentage | INTEGER | - | CHECK (0-100) | Percentage refunded |
| refund_status | VARCHAR | 20 | DEFAULT 'Pending' | Pending/Processed |
