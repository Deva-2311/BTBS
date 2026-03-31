-- ============================================================
-- BUS TICKET BOOKING SYSTEM — Sample Data
-- ============================================================

-- USERS (passwords are hashed; raw: 'Password@123')
INSERT INTO users (full_name, email, phone, password_hash, date_of_birth, gender, address) VALUES
('Arun Kumar',    'arun@example.com',    '9876543210', '$2b$10$hashedpwd1', '2002-05-15', 'Male',   'No.12, Anna Nagar, Chennai'),
('Priya Sharma',  'priya@example.com',   '9876543211', '$2b$10$hashedpwd2', '2001-08-22', 'Female', '45, MG Road, Coimbatore'),
('Ravi Raj',      'ravi@example.com',    '9876543212', '$2b$10$hashedpwd3', '2000-03-10', 'Male',   '8, RS Puram, Coimbatore'),
('Deepa Nair',    'deepa@example.com',   '9876543213', '$2b$10$hashedpwd4', '2003-11-28', 'Female', '99, Besant Nagar, Chennai'),
('Karthik Vel',   'karthik@example.com', '9876543214', '$2b$10$hashedpwd5', '2001-07-04', 'Male',   '34, Gandhipuram, Coimbatore');

-- ADMINS (password: 'Admin@123')
INSERT INTO admins (username, email, password_hash, full_name) VALUES
('admin', 'admin@btbs.com', '$2b$10$fwzuuUqLEa71rCxrwSPgF.1k6b7Sd/Q0.ZdNW/YR7p0qfFxvfO8gK', 'BTBS Admin');

-- BUSES
INSERT INTO buses (bus_number, bus_name, bus_type, total_seats, amenities) VALUES
('TN01AB1234', 'Tamil Nadu Express', 'AC',          40, 'WiFi,Charging Port,Water Bottle,Blanket'),
('TN02CD5678', 'Southern Star',      'Non-AC',      45, 'Fan,Water Bottle'),
('TN03EF9012', 'Kovai Comfort',      'Sleeper',     30, 'Blanket,Pillow,WiFi,Charging Port'),
('TN04GH3456', 'Metro Rider',        'Semi-Sleeper', 36, 'Charging Port,Water Bottle'),
('TN05IJ7890', 'Blue Hills Express', 'AC',          40, 'WiFi,Charging Port,Snacks');

-- ROUTES
INSERT INTO routes (route_name, source_city, destination_city, distance_km, estimated_duration, base_fare) VALUES
('Chennai - Coimbatore',  'Chennai',    'Coimbatore',  494, '8 hours',       600.00),
('Chennai - Madurai',     'Chennai',    'Madurai',     462, '7 hours 30 min',560.00),
('Coimbatore - Madurai',  'Coimbatore', 'Madurai',     210, '3 hours 30 min',300.00),
('Chennai - Salem',       'Chennai',    'Salem',       336, '5 hours 30 min',450.00),
('Coimbatore - Bangalore','Coimbatore', 'Bangalore',   360, '6 hours',        550.00);

-- STOPS
INSERT INTO stops (route_id, stop_name, stop_order, arrival_offset_mins, departure_offset_mins) VALUES
(1, 'Chennai',               1,   0,   0),
(1, 'Vellore',               2, 120, 125),
(1, 'Salem',                 3, 210, 215),
(1, 'Erode',                 4, 300, 305),
(1, 'Coimbatore',            5, 480, 480),
(2, 'Chennai',               1,   0,   0),
(2, 'Villupuram',            2, 120, 125),
(2, 'Trichy',                3, 270, 275),
(2, 'Madurai',               4, 450, 450),
(3, 'Coimbatore',            1,   0,   0),
(3, 'Palani',                2,  90,  95),
(3, 'Madurai',               3, 210, 210);

-- SCHEDULES (for the next 7 days — use actual dates in production)
INSERT INTO schedules (bus_id, route_id, departure_time, arrival_time, travel_date, available_seats, fare_multiplier) VALUES
(1, 1, '20:00', '04:30', CURRENT_DATE + 1, 40, 1.0),
(2, 1, '21:00', '06:00', CURRENT_DATE + 1, 45, 0.9),
(3, 1, '22:00', '06:30', CURRENT_DATE + 1, 30, 1.2),
(4, 2, '19:30', '03:30', CURRENT_DATE + 1, 36, 1.0),
(5, 2, '20:30', '04:30', CURRENT_DATE + 1, 40, 1.1),
(1, 1, '20:00', '04:30', CURRENT_DATE + 2, 40, 1.0),
(2, 3, '09:00', '12:30', CURRENT_DATE + 1, 45, 0.9),
(3, 4, '08:00', '13:30', CURRENT_DATE + 1, 30, 1.0);

-- SEATS for Bus 1 (TN01AB1234 — 40 seats)
INSERT INTO seats (bus_id, seat_number, seat_type, deck) VALUES
(1,'A1','Window','Lower'),(1,'A2','Aisle','Lower'),(1,'A3','Aisle','Lower'),(1,'A4','Window','Lower'),
(1,'B1','Window','Lower'),(1,'B2','Aisle','Lower'),(1,'B3','Aisle','Lower'),(1,'B4','Window','Lower'),
(1,'C1','Window','Lower'),(1,'C2','Aisle','Lower'),(1,'C3','Aisle','Lower'),(1,'C4','Window','Lower'),
(1,'D1','Window','Lower'),(1,'D2','Aisle','Lower'),(1,'D3','Aisle','Lower'),(1,'D4','Window','Lower'),
(1,'E1','Window','Lower'),(1,'E2','Aisle','Lower'),(1,'E3','Aisle','Lower'),(1,'E4','Window','Lower'),
(1,'U1','Window','Upper'),(1,'U2','Aisle','Upper'),(1,'U3','Aisle','Upper'),(1,'U4','Window','Upper'),
(1,'V1','Window','Upper'),(1,'V2','Aisle','Upper'),(1,'V3','Aisle','Upper'),(1,'V4','Window','Upper'),
(1,'W1','Window','Upper'),(1,'W2','Aisle','Upper'),(1,'W3','Aisle','Upper'),(1,'W4','Window','Upper'),
(1,'X1','Window','Upper'),(1,'X2','Aisle','Upper'),(1,'X3','Aisle','Upper'),(1,'X4','Window','Upper'),
(1,'Y1','Window','Upper'),(1,'Y2','Aisle','Upper'),(1,'Y3','Aisle','Upper'),(1,'Y4','Window','Upper');

-- SEATS for Bus 2 (simpler — just 10 seats as sample)
INSERT INTO seats (bus_id, seat_number, seat_type, deck) VALUES
(2,'1A','Window','Lower'),(2,'1B','Aisle','Lower'),(2,'2A','Window','Lower'),(2,'2B','Aisle','Lower'),
(2,'3A','Window','Lower'),(2,'3B','Aisle','Lower'),(2,'4A','Window','Lower'),(2,'4B','Aisle','Lower'),
(2,'5A','Window','Lower'),(2,'5B','Aisle','Lower');

-- BOOKINGS
INSERT INTO bookings (user_id, schedule_id, booking_reference, total_amount, booking_status, num_passengers) VALUES
(1, 1, 'BTBS-240401-0001', 1200.00, 'Confirmed', 2),
(2, 2, 'BTBS-240401-0002',  504.00, 'Confirmed', 1),
(3, 4, 'BTBS-240401-0003',  560.00, 'Cancelled', 1),
(4, 1, 'BTBS-240401-0004',  600.00, 'Confirmed', 1),
(5, 5, 'BTBS-240401-0005',  660.00, 'Confirmed', 1);

-- BOOKED_SEATS
INSERT INTO booked_seats (booking_id, seat_id, schedule_id) VALUES
(1, 1, 1),
(1, 2, 1),
(2, 11, 2),
(4, 5, 1);

-- PASSENGERS
INSERT INTO passengers (booking_id, name, age, gender, id_type, id_number) VALUES
(1, 'Arun Kumar',   22, 'Male',   'Aadhaar', '1234-5678-9012'),
(1, 'Priya Sharma', 20, 'Female', 'Aadhaar', '9876-5432-1098'),
(2, 'Priya Sharma', 22, 'Female', 'Voter ID', 'TN/12/345/678901'),
(3, 'Ravi Raj',     24, 'Male',   'PAN',     'ABCDE1234F'),
(4, 'Deepa Nair',   21, 'Female', 'Aadhaar', '4567-8901-2345'),
(5, 'Karthik Vel',  25, 'Male',   'Passport', 'N1234567');

-- PAYMENTS
INSERT INTO payments (booking_id, amount, payment_method, payment_status, transaction_id) VALUES
(1, 1200.00, 'UPI',       'Success', 'TXN-UPI-20240401-001'),
(2,  504.00, 'Card',      'Success', 'TXN-CARD-20240401-002'),
(3,  560.00, 'NetBanking','Success', 'TXN-NB-20240401-003'),
(4,  600.00, 'UPI',       'Success', 'TXN-UPI-20240401-004'),
(5,  660.00, 'Wallet',    'Success', 'TXN-WAL-20240401-005');

-- CANCELLATIONS
INSERT INTO cancellations (booking_id, reason, refund_amount, refund_percentage, refund_status) VALUES
(3, 'Change of plans', 448.00, 80, 'Processed');
