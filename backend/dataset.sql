-- dataset.sql

INSERT INTO promotions
(code, title, description, type, value, min_order_value, start_datetime, end_datetime, status, usage_limit, usage_count, created_at, updated_at)
VALUES
(
  'DIWALI10',
  'Diwali 10 percent Off',
  'Festival offer valid for a limited time',
  'percentage',
  '10',
  500.00,
  '2025-11-20 10:00:00',
  '2025-11-22 23:59:00',
  'active',
  100,
  0,
  NOW(),
  NOW()
),
(
  'FIRST100',
  'First Order ₹100 Flat Off',
  'Valid only for new customers',
  'fixed',
  '100',
  300.00,
  '2025-01-01 00:00:00',
  '2025-12-31 23:59:59',
  'inactive',
  500,
  0,
  NOW(),
  NOW()
),
(
  'BURGERBUDDY',
  'Buy Burger get Fries Free',
  'Item based promo example',
  'item',
  'fries',
  200.00,
  '2025-02-10 10:00:00',
  '2025-03-10 23:59:59',
  'active',
  NULL,
  0,
  NOW(),
  NOW()
),
(
  'HAPPYHOUR20',
  'Happy Hour 20 percent Off',
  'Available everyday between 3pm to 5pm',
  'percentage',
  '20',
  100.00,
  '2025-02-01 15:00:00',
  '2025-02-28 17:00:00',
  'expired',
  200,
  200,
  NOW(),
  NOW()
);
