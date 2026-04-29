-- ============================================================
-- BUS TICKET BOOKING SYSTEM — Sample Data
-- ============================================================

-- USERS (passwords are hashed; raw: 'Password@123')
INSERT INTO users (full_name, email, phone, password_hash, date_of_birth, gender, address) VALUES
('Arun Kumar',    'arun@example.com',    '9876543210', '$2b$10$mzhYmdmuGqWynNkRUmJ2ze.yVn8NpjPCXC7e6GlfQned39xdaZU2G', '2002-05-15', 'Male',   'No.12, Anna Nagar, Chennai'),
('Priya Sharma',  'priya@example.com',   '9876543211', '$2b$10$mzhYmdmuGqWynNkRUmJ2ze.yVn8NpjPCXC7e6GlfQned39xdaZU2G', '2001-08-22', 'Female', '45, MG Road, Coimbatore'),
('Ravi Raj',      'ravi@example.com',    '9876543212', '$2b$10$mzhYmdmuGqWynNkRUmJ2ze.yVn8NpjPCXC7e6GlfQned39xdaZU2G', '2000-03-10', 'Male',   '8, RS Puram, Coimbatore'),
('Deepa Nair',    'deepa@example.com',   '9876543213', '$2b$10$mzhYmdmuGqWynNkRUmJ2ze.yVn8NpjPCXC7e6GlfQned39xdaZU2G', '2003-11-28', 'Female', '99, Besant Nagar, Chennai'),
('Karthik Vel',   'karthik@example.com', '9876543214', '$2b$10$mzhYmdmuGqWynNkRUmJ2ze.yVn8NpjPCXC7e6GlfQned39xdaZU2G', '2001-07-04', 'Male',   '34, Gandhipuram, Coimbatore');

-- ADMINS (password: 'Admin@123')
INSERT INTO admins (username, email, password_hash, full_name) VALUES
('admin', 'admin@btbs.com', '$2b$10$GTM/TSsW4a1WmrQ4pvjD7ueKp7wzvDJ3.cer3JeYT6OsHlkTaFh2q', 'BTBS Admin');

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



-- =========================
-- MASSIVE DUMMY DATA
-- =========================
INSERT INTO buses (bus_number, bus_name, bus_type, total_seats, amenities, is_active)
SELECT 
    'TN' || (10 + floor(random()*89))::INT || 'XY' || (1000 + floor(random()*8999))::INT || gs,
    'Voyager Express ' || gs,
    (ARRAY['AC','Non-AC','Sleeper','Semi-Sleeper'])[floor(random()*4)+1],
    (ARRAY[40,45,36])[floor(random()*3)+1],
    'WiFi,Charging Port,Water Bottle',
    TRUE
FROM generate_series(1,30) gs;

INSERT INTO routes (route_name, source_city, destination_city, distance_km, estimated_duration, base_fare, is_active)
SELECT 
    src || ' - ' || dest,
    src,
    dest,
    (200 + random()*800)::INT,
    (INTERVAL '5 hours' + (random()*10)*INTERVAL '1 hour'),
    (300 + random()*1200)::INT,
    TRUE
FROM (
    SELECT 
        (ARRAY['Chennai','Bangalore','Madurai','Salem','Trichy','Coimbatore','Vellore','Erode'])[floor(random()*8)+1] AS src,
        (ARRAY['Hyderabad','Pondicherry','Tirunelveli','Mysore','Ooty','Karur','Nagercoil','Kanchipuram'])[floor(random()*8)+1] AS dest
    FROM generate_series(1,120)
) t
WHERE src <> dest;

INSERT INTO stops (route_id, stop_name, stop_order, arrival_offset_mins, departure_offset_mins)
SELECT 
    r.route_id,
    (ARRAY['Stop A','Stop B','Stop C','Stop D','Stop E','Stop F'])[floor(random()*6)+1],
    gs,
    gs * 60,
    gs * 60 + 10
FROM routes r
CROSS JOIN generate_series(1,5) gs;

INSERT INTO seats (bus_id, seat_number, seat_type, deck)
SELECT 
    b.bus_id,
    chr(65 + ((gs-1)/4)::INT) || ((gs-1)%4 + 1),
    (ARRAY['Window','Aisle','Middle'])[floor(random()*3)+1],
    (ARRAY['Upper','Lower'])[floor(random()*2)+1]
FROM buses b
CROSS JOIN generate_series(1,40) gs
WHERE b.bus_id NOT IN (1, 2)
ON CONFLICT (bus_id, seat_number) DO NOTHING;

INSERT INTO schedules 
(bus_id, route_id, departure_time, arrival_time, travel_date, available_seats, fare_multiplier, status)
SELECT 
    b.bus_id,
    r.route_id,
    (TIME '06:00' + (random()*12)*INTERVAL '1 hour'),
    (TIME '18:00' + (random()*10)*INTERVAL '1 hour'),
    CURRENT_DATE + (random()*7)::INT,
    b.total_seats,
    round((0.8 + random()*1.5)::numeric,2),
    'Active'
FROM buses b
JOIN routes r ON true
LIMIT 300;

INSERT INTO users (full_name, email, phone, password_hash, is_active)
SELECT 
    'User ' || gs,
    'user' || gs || '@mail.com',
    '9' || (100000000 + floor(random()*899999999)),
    'hashed_password',
    TRUE
FROM generate_series(1,50) gs;

INSERT INTO bookings 
(user_id, schedule_id, booking_reference, booking_date, total_amount, booking_status, num_passengers)
SELECT 
    u.user_id,
    s.schedule_id,
    'BTBS-' || floor(100000 + random()*900000)::BIGINT || '-' || s.schedule_id,
    NOW() - (random()*30)::INT * INTERVAL '1 day',
    (300 + random()*2000)::INT,
    'Confirmed',
    (1 + floor(random()*5))::INT
FROM schedules s
CROSS JOIN LATERAL (
    SELECT user_id FROM users ORDER BY random() LIMIT 1
) u
LIMIT 200;

INSERT INTO payments 
(booking_id, amount, payment_method, payment_status, transaction_id, payment_date)
SELECT 
    booking_id,
    total_amount,
    (ARRAY['UPI','Card','NetBanking','Wallet'])[floor(random()*4)+1],
    'Success',
    'TXN' || floor(1000000 + random()*9000000)::BIGINT || '-' || booking_id,
    NOW() - (random()*30)::INT * INTERVAL '1 day'
FROM bookings
WHERE booking_id NOT IN (SELECT booking_id FROM payments);

INSERT INTO cancellations 
(booking_id, cancellation_date, reason, refund_amount, refund_percentage, refund_status)
SELECT 
    booking_id,
    NOW() - (random()*10)::INT * INTERVAL '1 day',
    'Change of plans',
    total_amount * 0.5,
    50,
    'Processed'
FROM bookings
WHERE booking_id NOT IN (SELECT booking_id FROM cancellations)
LIMIT 20;

