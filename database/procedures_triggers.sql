-- ============================================================
-- BUS TICKET BOOKING SYSTEM
-- Views, Functions, Triggers, Stored Procedures & Queries
-- ============================================================

-- ============================================================
-- SECTION 1: VIEWS
-- ============================================================

-- View 1: Available Buses for Booking
CREATE OR REPLACE VIEW vw_available_buses AS
SELECT
    s.schedule_id,
    b.bus_id,
    b.bus_number,
    b.bus_name,
    b.bus_type,
    b.amenities,
    r.source_city,
    r.destination_city,
    r.distance_km,
    s.travel_date,
    s.departure_time,
    s.arrival_time,
    s.available_seats,
    ROUND(r.base_fare * s.fare_multiplier, 2) AS fare,
    s.status
FROM schedules s
JOIN buses   b ON s.bus_id   = b.bus_id
JOIN routes  r ON s.route_id = r.route_id
WHERE s.status = 'Active'
  AND s.available_seats > 0
  AND s.travel_date >= CURRENT_DATE;

COMMENT ON VIEW vw_available_buses IS 'Shows all buses available for booking';

-- View 2: User Booking History
CREATE OR REPLACE VIEW vw_user_booking_history AS
SELECT
    bk.booking_id,
    bk.booking_reference,
    u.full_name         AS user_name,
    u.email             AS user_email,
    r.source_city,
    r.destination_city,
    s.travel_date,
    s.departure_time,
    s.arrival_time,
    b.bus_name,
    b.bus_number,
    b.bus_type,
    bk.num_passengers,
    bk.total_amount,
    bk.booking_status,
    bk.booking_date,
    p.payment_method,
    p.payment_status,
    p.transaction_id
FROM bookings bk
JOIN users     u ON bk.user_id     = u.user_id
JOIN schedules s ON bk.schedule_id = s.schedule_id
JOIN routes    r ON s.route_id     = r.route_id
JOIN buses     b ON s.bus_id       = b.bus_id
LEFT JOIN payments p ON bk.booking_id = p.booking_id;

COMMENT ON VIEW vw_user_booking_history IS 'Full booking history with travel and payment details';

-- View 3: Admin Revenue Report
CREATE OR REPLACE VIEW vw_admin_revenue_report AS
SELECT
    DATE(bk.booking_date)  AS booking_date,
    COUNT(bk.booking_id)   AS total_bookings,
    SUM(bk.total_amount)   AS total_revenue,
    COUNT(CASE WHEN bk.booking_status = 'Cancelled' THEN 1 END) AS cancellations,
    SUM(CASE WHEN bk.booking_status = 'Cancelled' THEN 0 ELSE bk.total_amount END) AS net_revenue
FROM bookings bk
GROUP BY DATE(bk.booking_date)
ORDER BY booking_date DESC;

-- View 4: Bus-wise Occupancy Report
CREATE OR REPLACE VIEW vw_bus_occupancy AS
SELECT
    b.bus_id,
    b.bus_number,
    b.bus_name,
    b.total_seats,
    s.travel_date,
    s.schedule_id,
    (b.total_seats - s.available_seats) AS booked_seats,
    s.available_seats,
    ROUND(((b.total_seats - s.available_seats)::NUMERIC / b.total_seats) * 100, 2) AS occupancy_percent
FROM schedules s
JOIN buses b ON s.bus_id = b.bus_id;

-- View 5: Cancellation Summary
CREATE OR REPLACE VIEW vw_cancellation_summary AS
SELECT
    c.cancellation_id,
    bk.booking_reference,
    u.full_name         AS user_name,
    r.source_city,
    r.destination_city,
    s.travel_date,
    bk.total_amount     AS original_amount,
    c.refund_amount,
    c.refund_percentage,
    c.refund_status,
    c.cancellation_date,
    c.reason
FROM cancellations c
JOIN bookings  bk ON c.booking_id    = bk.booking_id
JOIN users      u ON bk.user_id      = u.user_id
JOIN schedules  s ON bk.schedule_id  = s.schedule_id
JOIN routes     r ON s.route_id      = r.route_id;

-- View 6: Route Performance Analysis
CREATE OR REPLACE VIEW vw_route_performance AS
SELECT
    r.route_name,
    COUNT(bk.booking_id) AS total_bookings,
    SUM(bk.total_amount) AS gross_revenue,
    ROUND(AVG(bk.num_passengers), 1) AS avg_passengers_per_booking,
    COUNT(DISTINCT s.schedule_id) AS total_trips
FROM routes r
JOIN schedules s ON r.route_id = s.route_id
LEFT JOIN bookings bk ON s.schedule_id = bk.schedule_id AND bk.booking_status = 'Confirmed'
GROUP BY r.route_id, r.route_name;

-- View 7: Frequent Travelers (Loyalty)
CREATE OR REPLACE VIEW vw_frequent_travelers AS
SELECT
    u.user_id,
    u.full_name,
    u.email,
    COUNT(bk.booking_id) AS booking_count,
    SUM(bk.total_amount) AS life_time_value,
    MAX(bk.booking_date) AS last_booking
FROM users u
JOIN bookings bk ON u.user_id = bk.user_id
WHERE bk.booking_status = 'Confirmed'
GROUP BY u.user_id
HAVING COUNT(bk.booking_id) >= 3
ORDER BY booking_count DESC;

-- ============================================================
-- SECTION 2: FUNCTIONS
-- ============================================================

-- Function 1: Generate Booking Reference
CREATE OR REPLACE FUNCTION fn_generate_booking_reference()
RETURNS VARCHAR AS $$
DECLARE
    v_ref VARCHAR(20);
    v_seq_val INTEGER;
BEGIN
    -- Use the underlying sequence of the SERIAL column to ensure concurrency safety
    v_seq_val := nextval('bookings_booking_id_seq');
    v_ref := 'BTBS-' || TO_CHAR(NOW(), 'YYMMDD') || '-' || LPAD(v_seq_val::TEXT, 4, '0');
    RETURN v_ref;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION fn_generate_booking_reference IS 'Generates unique booking reference like BTBS-240401-0001';

-- Function 2: Calculate Fare
CREATE OR REPLACE FUNCTION fn_calculate_fare(
    p_route_id      INTEGER,
    p_schedule_id   INTEGER,
    p_num_passengers INTEGER
)
RETURNS NUMERIC AS $$
DECLARE
    v_base_fare     NUMERIC;
    v_multiplier    NUMERIC;
    v_total         NUMERIC;
BEGIN
    SELECT r.base_fare, s.fare_multiplier
    INTO   v_base_fare, v_multiplier
    FROM   routes r
    JOIN   schedules s ON s.route_id = r.route_id
    WHERE  r.route_id = p_route_id
      AND  s.schedule_id = p_schedule_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Invalid route_id % or schedule_id %', p_route_id, p_schedule_id;
    END IF;

    v_total := ROUND(v_base_fare * v_multiplier * p_num_passengers, 2);
    RETURN v_total;
END;
$$ LANGUAGE plpgsql;

-- Function 3: Calculate Refund Amount
CREATE OR REPLACE FUNCTION fn_calculate_refund(
    p_booking_id   INTEGER
)
RETURNS TABLE(refund_amount NUMERIC, refund_percentage INTEGER) AS $$
DECLARE
    v_travel_date  DATE;
    v_total_amount NUMERIC;
    v_hours_left   NUMERIC;
    v_pct          INTEGER;
BEGIN
    SELECT s.travel_date, bk.total_amount
    INTO   v_travel_date, v_total_amount
    FROM   bookings bk
    JOIN   schedules s ON bk.schedule_id = s.schedule_id
    WHERE  bk.booking_id = p_booking_id;

    v_hours_left := EXTRACT(EPOCH FROM (v_travel_date::TIMESTAMP - NOW())) / 3600;

    IF v_hours_left > 48 THEN
        v_pct := 90;
    ELSIF v_hours_left > 24 THEN
        v_pct := 75;
    ELSIF v_hours_left > 12 THEN
        v_pct := 50;
    ELSE
        v_pct := 0;
    END IF;

    refund_amount     := ROUND(v_total_amount * v_pct / 100.0, 2);
    refund_percentage := v_pct;
    RETURN NEXT;
END;
$$ LANGUAGE plpgsql;

-- Function 4: Get Available Seat Count for a Schedule
CREATE OR REPLACE FUNCTION fn_get_available_seats(p_schedule_id INTEGER)
RETURNS INTEGER AS $$
DECLARE
    v_booked INTEGER;
    v_total  INTEGER;
BEGIN
    SELECT b.total_seats INTO v_total
    FROM schedules s JOIN buses b ON s.bus_id = b.bus_id
    WHERE s.schedule_id = p_schedule_id;

    SELECT COUNT(*) INTO v_booked
    FROM booked_seats
    WHERE schedule_id = p_schedule_id;

    RETURN v_total - v_booked;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- SECTION 3: TRIGGERS
-- ============================================================

-- Trigger 1: Reduce available_seats after a new booking
CREATE OR REPLACE FUNCTION trg_fn_reduce_seats()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE schedules
    SET available_seats = available_seats - NEW.num_passengers
    WHERE schedule_id = NEW.schedule_id
      AND available_seats >= NEW.num_passengers;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Not enough seats available for schedule_id %', NEW.schedule_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_reduce_seats_on_booking
AFTER INSERT ON bookings
FOR EACH ROW
EXECUTE FUNCTION trg_fn_reduce_seats();

COMMENT ON TRIGGER trg_reduce_seats_on_booking ON bookings IS
    'Automatically decrements available_seats in schedules after a new booking';

-- Trigger 2: Restore available_seats when a booking is cancelled
CREATE OR REPLACE FUNCTION trg_fn_restore_seats()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.booking_status = 'Cancelled' AND OLD.booking_status != 'Cancelled' THEN
        UPDATE schedules
        SET available_seats = available_seats + OLD.num_passengers
        WHERE schedule_id = OLD.schedule_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_restore_seats_on_cancel
AFTER UPDATE OF booking_status ON bookings
FOR EACH ROW
EXECUTE FUNCTION trg_fn_restore_seats();

COMMENT ON TRIGGER trg_restore_seats_on_cancel ON bookings IS
    'Restores available_seats when a booking status changes to Cancelled';

-- Trigger 3: Auto-set booking_reference before INSERT
CREATE OR REPLACE FUNCTION trg_fn_set_booking_ref()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.booking_reference IS NULL OR NEW.booking_reference = '' THEN
        NEW.booking_reference := fn_generate_booking_reference();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_set_booking_reference
BEFORE INSERT ON bookings
FOR EACH ROW
EXECUTE FUNCTION trg_fn_set_booking_ref();

-- Trigger 4: Log cancellations and auto-calculate refund
CREATE OR REPLACE FUNCTION trg_fn_auto_cancellation()
RETURNS TRIGGER AS $$
DECLARE
    v_refund  NUMERIC;
    v_pct     INTEGER;
BEGIN
    IF NEW.booking_status = 'Cancelled' AND OLD.booking_status = 'Confirmed' THEN
        SELECT r.refund_amount, r.refund_percentage
        INTO   v_refund, v_pct
        FROM   fn_calculate_refund(NEW.booking_id) r;

        INSERT INTO cancellations (booking_id, refund_amount, refund_percentage, refund_status)
        VALUES (NEW.booking_id, v_refund, v_pct, 'Pending')
        ON CONFLICT (booking_id) DO NOTHING;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_auto_cancellation_record
AFTER UPDATE OF booking_status ON bookings
FOR EACH ROW
EXECUTE FUNCTION trg_fn_auto_cancellation();

-- Trigger 5: Ensure available_seats <= total_seats
CREATE OR REPLACE FUNCTION trg_fn_check_capacity()
RETURNS TRIGGER AS $$
DECLARE
    v_max_seats INTEGER;
BEGIN
    SELECT total_seats INTO v_max_seats
    FROM buses WHERE bus_id = NEW.bus_id;

    IF NEW.available_seats > v_max_seats THEN
        RAISE EXCEPTION 'Available seats (%) cannot exceed bus capacity (%)', NEW.available_seats, v_max_seats;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_check_capacity_schedules
BEFORE INSERT OR UPDATE OF available_seats, bus_id ON schedules
FOR EACH ROW
EXECUTE FUNCTION trg_fn_check_capacity();

-- ============================================================
-- SECTION 4: SELECT / JOIN / AGGREGATE QUERIES
-- ============================================================

-- Q1: Search available buses from Chennai to Coimbatore on a specific date
SELECT * FROM vw_available_buses
WHERE source_city = 'Chennai'
  AND destination_city = 'Coimbatore'
  AND travel_date = CURRENT_DATE + 1
ORDER BY fare ASC;

-- Q2: User booking history for user_id = 1
SELECT * FROM vw_user_booking_history
WHERE user_email = 'arun@example.com'
ORDER BY booking_date DESC;

-- Q3: Total revenue earned today
SELECT SUM(total_amount) AS today_revenue
FROM bookings
WHERE DATE(booking_date) = CURRENT_DATE
  AND booking_status = 'Confirmed';

-- Q4: Bus-wise seat occupancy
SELECT * FROM vw_bus_occupancy
WHERE travel_date = CURRENT_DATE + 1
ORDER BY occupancy_percent DESC;

-- Q5: Monthly revenue report
SELECT
    TO_CHAR(booking_date, 'YYYY-MM') AS month,
    COUNT(*)                          AS total_bookings,
    SUM(total_amount)                 AS total_revenue
FROM bookings
WHERE booking_status = 'Confirmed'
GROUP BY TO_CHAR(booking_date, 'YYYY-MM')
ORDER BY month DESC;

-- Q6: Top 5 most popular routes (by bookings)
SELECT
    r.source_city,
    r.destination_city,
    COUNT(bk.booking_id) AS total_bookings
FROM bookings bk
JOIN schedules s ON bk.schedule_id = s.schedule_id
JOIN routes    r ON s.route_id     = r.route_id
WHERE bk.booking_status = 'Confirmed'
GROUP BY r.source_city, r.destination_city
ORDER BY total_bookings DESC
LIMIT 5;

-- Q7: Find all booked seats for a specific schedule
SELECT
    bs.seat_id,
    st.seat_number,
    st.seat_type,
    st.deck,
    bk.booking_reference,
    u.full_name AS booked_by
FROM booked_seats bs
JOIN seats    st ON bs.seat_id    = st.seat_id
JOIN bookings bk ON bs.booking_id = bk.booking_id
JOIN users     u ON bk.user_id    = u.user_id
WHERE bs.schedule_id = 1;

-- Q8: Subquery — Users who have made more than 2 bookings
SELECT full_name, email
FROM users
WHERE user_id IN (
    SELECT user_id
    FROM bookings
    WHERE booking_status = 'Confirmed'
    GROUP BY user_id
    HAVING COUNT(*) > 1
);

-- Q9: Cancellation report
SELECT * FROM vw_cancellation_summary
ORDER BY cancellation_date DESC;

-- Q10: Revenue by payment method
SELECT
    payment_method,
    COUNT(*) AS transactions,
    SUM(amount) AS total_amount
FROM payments
WHERE payment_status = 'Success'
GROUP BY payment_method
ORDER BY total_amount DESC;

-- Q11: Daily booking count for last 7 days
SELECT
    DATE(booking_date) AS day,
    COUNT(*) AS bookings
FROM bookings
WHERE booking_date >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY DATE(booking_date)
ORDER BY day;

-- Q12: FULL JOIN — all schedules and their booking counts (including zero bookings)
SELECT
    s.schedule_id,
    b.bus_name,
    r.source_city || ' → ' || r.destination_city AS route,
    s.travel_date,
    COUNT(bk.booking_id) AS total_bookings
FROM schedules s
JOIN buses  b ON s.bus_id   = b.bus_id
JOIN routes r ON s.route_id = r.route_id
LEFT JOIN bookings bk ON bk.schedule_id = s.schedule_id AND bk.booking_status = 'Confirmed'
GROUP BY s.schedule_id, b.bus_name, r.source_city, r.destination_city, s.travel_date
ORDER BY s.travel_date;

-- Q13: Use the calculate fare function
SELECT fn_calculate_fare(1, 1, 2) AS total_fare;

-- Q14: Use the refund function
SELECT * FROM fn_calculate_refund(1);

-- Q15: List of passengers for a booking reference
SELECT p.name, p.age, p.gender, p.id_type, p.id_number
FROM passengers p
JOIN bookings bk ON p.booking_id = bk.booking_id
WHERE bk.booking_reference = 'BTBS-240401-0001';
