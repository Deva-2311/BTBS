-- ============================================================
-- VERIFICATION SCRIPT: Database Integrity Upgrade
-- ============================================================

-- 1. Test Concurrency Fix: Generate 10 references manually
SELECT fn_generate_booking_reference() FROM generate_series(1, 10);

-- 2. Test Time Constraint (chk_times): arrival != departure
-- Expect Failure
INSERT INTO schedules (bus_id, route_id, departure_time, arrival_time, travel_date, available_seats)
VALUES (1, 1, '10:00:00', '10:00:00', CURRENT_DATE + 1, 40);

-- 3. Test Capacity Trigger: available_seats > bus_capacity
-- Bus 1 has total_seats = 40 (assuming sample data)
-- Expect Failure
UPDATE schedules SET available_seats = 50 WHERE schedule_id = 1;

-- 4. Test Stop Timing Constraint: dep < arr (offset)
-- Expect Failure
INSERT INTO stops (route_id, stop_name, stop_order, arrival_offset_mins, departure_offset_mins)
VALUES (1, 'Test Stop', 99, 30, 20);

-- 5. Test Views
SELECT * FROM vw_route_performance LIMIT 5;
SELECT * FROM vw_frequent_travelers LIMIT 5;
