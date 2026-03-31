# Viva Questions & Answers — Bus Ticket Booking System

## DBMS Core Concepts

**Q1. What is a Database Management System (DBMS)?**
A DBMS is software that allows creating, managing, and querying structured data. Example: PostgreSQL stores all BTBS booking data in organized tables with relationships.

**Q2. What is a Relational Database?**
A relational database stores data in tables (relations) with rows and columns, connected through keys. BTBS uses 12 related tables.

**Q3. What is Normalization? Why is it important?**
Normalization is the process of organizing data to reduce redundancy and dependency. In BTBS, we removed repeated user and bus data by creating separate tables, going to 3NF.

**Q4. Explain 1NF with an example from this project.**
1NF requires each cell to have a single atomic value. In the unnormalized booking record, seat_numbers was "A1, A2" — we split each seat into a separate row in booked_seats table.

**Q5. Explain 2NF with an example.**
2NF removes partial dependencies. User's name and email depended on the user, not on booking_id, so we separated them into a users table referenced by a foreign key.

**Q6. Explain 3NF with an example.**
3NF removes transitive dependencies. Source and destination city depend on route_id, not on schedule_id. So we keep them in the routes table, not schedules.

**Q7. What is an ER Diagram?**
An ER Diagram shows entities (tables), their attributes (columns), and relationships between them. BTBS has 12 entities including Users, Buses, Routes, Schedules, Bookings.

**Q8. What is the difference between a Primary Key and a Foreign Key?**
A Primary Key uniquely identifies each row in a table (e.g., user_id in users). A Foreign Key in another table references that Primary Key to create a link (e.g., user_id in bookings references users.user_id).

**Q9. What is Referential Integrity?**
It ensures that a foreign key value always refers to an existing primary key. In BTBS, you cannot create a booking for a non-existent user — the FK constraint enforces this.

**Q10. What is a Trigger? Give an example from BTBS.**
A trigger is a stored procedure that runs automatically when a table event occurs. In BTBS:
- `trg_reduce_seats_on_booking` — fires AFTER INSERT on bookings, automatically reduces available_seats in the schedules table.
- `trg_restore_seats_on_cancel` — fires AFTER UPDATE on bookings, restores seat count when status changes to 'Cancelled'.

**Q11. What is a View? How is it used in BTBS?**
A View is a virtual table based on a SELECT query. In BTBS, `vw_available_buses` is a view that joins schedules, buses, and routes to show all bookable buses. This simplifies complex queries.

**Q12. What are Indexes? Why are they used?**
Indexes speed up data retrieval. In BTBS, `idx_schedules_route_date` on (route_id, travel_date) makes bus search queries faster.

**Q13. What is a Stored Function? Give an example.**
A function is a reusable block of SQL that returns a value. `fn_calculate_fare(route_id, schedule_id, num_passengers)` calculates total fare by multiplying base_fare × fare_multiplier × passengers.

**Q14. What are CHECK constraints?**
CHECK constraints validate data before insert. Example: `CHECK (bus_type IN ('AC', 'Non-AC', 'Sleeper', 'Semi-Sleeper'))` ensures only valid bus types are stored.

**Q15. What are UNIQUE constraints?**
UNIQUE ensures no two rows have the same value. `email` and `phone` in users have UNIQUE constraints — preventing duplicate accounts.

---

## SQL Queries

**Q16. Write a query to find all available buses from Chennai to Coimbatore.**
```sql
SELECT * FROM vw_available_buses
WHERE source_city = 'Chennai'
  AND destination_city = 'Coimbatore'
ORDER BY fare ASC;
```

**Q17. Write a query to get total revenue per day.**
```sql
SELECT DATE(booking_date) AS day, COUNT(*) AS bookings, SUM(total_amount) AS revenue
FROM bookings
WHERE booking_status = 'Confirmed'
GROUP BY DATE(booking_date)
ORDER BY day DESC;
```

**Q18. Write a JOIN query to get booking details with user and bus info.**
```sql
SELECT b.booking_reference, u.full_name, bus.bus_name, r.source_city, r.destination_city
FROM bookings b
JOIN users u ON b.user_id = u.user_id
JOIN schedules s ON b.schedule_id = s.schedule_id
JOIN buses bus ON s.bus_id = bus.bus_id
JOIN routes r ON s.route_id = r.route_id;
```

**Q19. Write a subquery to find users who booked more than once.**
```sql
SELECT full_name, email FROM users
WHERE user_id IN (
  SELECT user_id FROM bookings
  GROUP BY user_id HAVING COUNT(*) > 1
);
```

**Q20. Write a query to find the most popular route.**
```sql
SELECT r.source_city, r.destination_city, COUNT(*) AS bookings
FROM bookings b
JOIN schedules s ON b.schedule_id = s.schedule_id
JOIN routes r ON s.route_id = r.route_id
GROUP BY r.source_city, r.destination_city
ORDER BY bookings DESC LIMIT 1;
```

---

## System Design

**Q21. What is REST API? How is it used in BTBS?**
REST (Representational State Transfer) is a style for designing APIs using HTTP methods. BTBS backend (NestJS) exposes: POST /bookings (create), GET /bookings/:id (view), DELETE /bookings/:id (cancel).

**Q22. What is JWT Authentication?**
JSON Web Token — a secure way to transmit user identity. After login, BTBS sends a JWT token. The React frontend includes this token in every API request via the Authorization header.

**Q23. What is the difference between GET, POST, PUT, DELETE?**
- GET: Retrieve data (get bookings)
- POST: Create new data (create booking)
- PUT: Update existing data (update bus)
- DELETE: Remove data (cancel booking)

**Q24. Explain BCRYPT hashing.**
BCrypt is a one-way password hashing algorithm. In BTBS, passwords are never stored as plain text. `bcrypt.hash(password, 10)` creates a secure hash. During login, `bcrypt.compare()` verifies the entered password.

**Q25. What is the difference between SQL and NoSQL?**
SQL databases (PostgreSQL) use structured tables with fixed schema and support ACID transactions. NoSQL (MongoDB) is schema-free and good for unstructured data. BTBS uses PostgreSQL because booking data is highly relational and requires ACID compliance.

---

## Project-Specific

**Q26. How does seat availability update automatically in BTBS?**
Using a PostgreSQL trigger `trg_reduce_seats_on_booking` — when a new booking is inserted, it automatically executes `UPDATE schedules SET available_seats = available_seats - num_passengers` without any manual application code.

**Q27. How does the refund calculation work?**
The function `fn_calculate_refund(booking_id)` checks hours remaining to travel:
- > 48 hours: 90% refund
- > 24 hours: 75% refund
- > 12 hours: 50% refund
- < 12 hours: 0% refund

**Q28. What is the booking reference format?**
Generated by `fn_generate_booking_reference()`: `BTBS-YYMMDD-NNNN` (e.g., BTBS-240401-0001). It uses the current date and a 4-digit sequence number.

**Q29. How many tables does BTBS use? Name them.**
12 tables: users, admins, buses, routes, stops, schedules, seats, bookings, booked_seats, passengers, payments, cancellations.

**Q30. What is the difference between a View and a Table?**
A table physically stores data. A view is a saved query — it doesn't store data but presents it as a virtual table. Views in BTBS like `vw_available_buses` simplify complex joins for the backend API.
