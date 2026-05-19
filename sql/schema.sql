-- ============================================================
--  JEWELS KITCHEN — SUPABASE DATABASE SCHEMA
--  Run this entire file in Supabase SQL Editor
--  Dashboard → SQL Editor → New Query → Paste → Run
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. MENU ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS menu_items (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  description   TEXT,
  image_url     TEXT,
  category      TEXT NOT NULL CHECK (category IN (
                  'Staples','Grills','Poultry','Seafood',
                  'Rice & Grains','Snacks','Sides','Buffet'
                )),
  price         NUMERIC(10,2) NOT NULL CHECK (price > 0),
  is_available  BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 2. CART ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS cart_items (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  menu_item_id  UUID NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
  quantity      INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
  user_session  TEXT NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cart_session ON cart_items(user_session);

-- ============================================================
-- 3. ORDERS
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name    TEXT NOT NULL,
  phone            TEXT NOT NULL,
  email            TEXT,
  delivery_address TEXT NOT NULL,
  total_amount     NUMERIC(10,2) NOT NULL CHECK (total_amount >= 0),
  order_status     TEXT NOT NULL DEFAULT 'pending'
                     CHECK (order_status IN ('pending','confirmed','preparing','delivered','cancelled')),
  notes            TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);

-- ============================================================
-- 4. ORDER ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS order_items (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id      UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id  UUID NOT NULL REFERENCES menu_items(id) ON DELETE RESTRICT,
  quantity      INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
  price         NUMERIC(10,2) NOT NULL CHECK (price > 0),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

-- ============================================================
-- 5. CATERING BOOKINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS catering_bookings (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name     TEXT NOT NULL,
  phone         TEXT NOT NULL,
  email         TEXT,
  event_type    TEXT NOT NULL,
  package       TEXT,
  guests        INT CHECK (guests > 0),
  event_date    DATE,
  event_location TEXT,
  message       TEXT,
  status        TEXT NOT NULL DEFAULT 'new'
                  CHECK (status IN ('new','contacted','confirmed','completed','cancelled')),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bookings_status   ON catering_bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_date     ON catering_bookings(event_date);
CREATE INDEX IF NOT EXISTS idx_bookings_created  ON catering_bookings(created_at DESC);

-- ============================================================
-- 6. CONTACT MESSAGES
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  email       TEXT,
  phone       TEXT,
  message     TEXT NOT NULL,
  is_read     BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_messages_read ON contact_messages(is_read);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- Allow public inserts for orders/bookings/messages
-- Reads restricted to authenticated (admin) users
-- ============================================================
ALTER TABLE menu_items       ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items       ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders           ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items      ENABLE ROW LEVEL SECURITY;
ALTER TABLE catering_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Menu items: anyone can read
CREATE POLICY "Public can read menu" ON menu_items
  FOR SELECT USING (true);

-- Cart: session-based access
CREATE POLICY "Public can insert cart"  ON cart_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read cart"    ON cart_items FOR SELECT USING (true);
CREATE POLICY "Public can update cart"  ON cart_items FOR UPDATE USING (true);
CREATE POLICY "Public can delete cart"  ON cart_items FOR DELETE USING (true);

-- Orders: public can insert, only admins read
CREATE POLICY "Public can insert orders"      ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated can read orders" ON orders FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Public can insert order_items"      ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated can read order_items" ON order_items FOR SELECT USING (auth.role() = 'authenticated');

-- Catering bookings: public insert, admin reads
CREATE POLICY "Public can insert bookings"       ON catering_bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated can read bookings"  ON catering_bookings FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated can update bookings" ON catering_bookings FOR UPDATE USING (auth.role() = 'authenticated');

-- Contact messages: public insert, admin reads
CREATE POLICY "Public can insert messages"      ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated can read messages" ON contact_messages FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================
-- SEED DATA — MENU ITEMS
-- ============================================================
INSERT INTO menu_items (name, description, image_url, category, price) VALUES
('Chapati & Beef Stew',
 'Golden layered chapati served with slow-cooked beef stew in a rich, fragrant gravy.',
 '/images/chapati-beef.jpg', 'Staples', 350),

('Fries & Beef Stir Fry',
 'Crispy golden fries paired with tender beef stir-fried with colourful bell peppers.',
 '/images/fries-beef.jpg', 'Staples', 380),

('Beef Stew & Rice',
 'Tender beef cubes slow-cooked in rich brown gravy, served with fluffy steamed rice.',
 '/images/beef-rice.jpg', 'Staples', 320),

('Full Kenyan Plate',
 'The ultimate plate — rice, beef stew, chicken, mukimo, coleslaw and salad.',
 '/images/full-plate.jpg', 'Staples', 600),

('Pilau',
 'Fragrant spiced rice cooked with beef, whole spices and rich broth.',
 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600&q=80', 'Rice & Grains', 350),

('Nyama Choma',
 'Slow-grilled goat or beef over hot coals, served with kachumbari.',
 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80', 'Grills', 500),

('Wet Fry Chicken',
 'Tender chicken pieces slow-cooked in a rich tomato and onion gravy.',
 'https://images.unsplash.com/photo-1598103442097-8b74394b95c8?w=600&q=80', 'Poultry', 450),

('Biryani',
 'Aromatic basmati rice layered with marinated meat, caramelised onions and whole spices.',
 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80', 'Rice & Grains', 400),

('Tilapia Fish',
 'Crispy fried Nile tilapia from Lake Victoria, served with ugali and sukuma wiki.',
 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=600&q=80', 'Seafood', 600),

('Mukimo',
 'Mashed potatoes, maize, beans and green vegetables — a Central Kenya highland favourite.',
 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80', 'Staples', 220),

('Samosas',
 'Crispy golden pastry filled with seasoned minced beef and vegetables.',
 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80', 'Snacks', 30),

('Mandazi',
 'Sweet, fluffy Swahili doughnuts flavoured with coconut and cardamom.',
 'https://images.unsplash.com/photo-1609167830220-7164aa360951?w=600&q=80', 'Snacks', 20),

('Kachumbari',
 'Fresh tomato, onion and coriander salad with a squeeze of lime.',
 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80', 'Sides', 80),

('Goat Fry',
 'Dry-fried goat meat with onions, tomatoes and aromatic spices.',
 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=80', 'Grills', 550),

('Ugali & Sukuma Wiki',
 'Firm maize meal served with braised collard greens sautéed with onions and tomatoes.',
 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80', 'Staples', 180)

ON CONFLICT DO NOTHING;

-- ============================================================
-- USEFUL VIEWS
-- ============================================================

-- Orders with item count
CREATE OR REPLACE VIEW orders_summary AS
SELECT
  o.id,
  o.customer_name,
  o.phone,
  o.delivery_address,
  o.total_amount,
  o.order_status,
  o.created_at,
  COUNT(oi.id) AS item_count
FROM orders o
LEFT JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.id;

-- Upcoming bookings
CREATE OR REPLACE VIEW upcoming_bookings AS
SELECT *
FROM catering_bookings
WHERE event_date >= CURRENT_DATE
  AND status NOT IN ('cancelled','completed')
ORDER BY event_date ASC;

-- ============================================================
-- SCHEMA COMPLETE ✓
-- ============================================================
