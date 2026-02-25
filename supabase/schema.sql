-- ============================================
-- Smart Mobility Rental Platform — Database Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- ==========================================
-- ENUMS
-- ==========================================

CREATE TYPE user_role AS ENUM ('customer', 'admin', 'delivery_staff');
CREATE TYPE product_type AS ENUM ('rental', 'micro_sale');
CREATE TYPE booking_status AS ENUM (
  'pending', 'approved', 'out_for_delivery', 'delivered', 
  'active', 'extension_requested', 'overdue', 'returned', 'cancelled'
);
CREATE TYPE pickup_type AS ENUM ('airport', 'hotel', 'home', 'self_collect');
CREATE TYPE payment_method AS ENUM ('online', 'cash_on_delivery', 'installment');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'partial', 'refunded', 'failed');
CREATE TYPE duration_type AS ENUM ('hourly', 'daily', 'weekly', 'monthly');

-- ==========================================
-- PROFILES (extends Supabase auth.users)
-- ==========================================

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role user_role DEFAULT 'customer',
  avatar_url TEXT,
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, email, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'User'),
    NEW.email,
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- ==========================================
-- CATEGORIES
-- ==========================================

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT, -- icon name/emoji
  color TEXT, -- hex color for UI
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Seed categories
INSERT INTO categories (name, slug, icon, color, sort_order) VALUES
  ('Wheelchair', 'wheelchair', '♿', '#3b82f6', 1),
  ('Baby Gear', 'baby', '👶', '#ec4899', 2),
  ('Electronics', 'electronics', '💻', '#8b5cf6', 3),
  ('Medical', 'medical', '🏥', '#10b981', 4);

-- ==========================================
-- PRODUCTS
-- ==========================================

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  type product_type NOT NULL DEFAULT 'rental',
  quantity INT DEFAULT 1,
  available_quantity INT DEFAULT 1,
  -- Micro-sale price (only for micro_sale type)
  sale_price DECIMAL(10,2),
  -- Rental pricing
  price_hourly DECIMAL(10,2),
  price_daily DECIMAL(10,2),
  price_weekly DECIMAL(10,2),
  price_monthly DECIMAL(10,2),
  -- Deposit
  deposit_amount DECIMAL(10,2) DEFAULT 50.00,
  -- Meta
  features JSONB DEFAULT '[]'::jsonb, -- array of feature strings
  specifications JSONB DEFAULT '{}'::jsonb,
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  rating_avg DECIMAL(2,1) DEFAULT 0,
  rating_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_type ON products(type);
CREATE INDEX idx_products_featured ON products(is_featured) WHERE is_featured = true;

-- ==========================================
-- PRODUCT IMAGES
-- ==========================================

CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_text TEXT,
  sort_order INT DEFAULT 0,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_product_images_product ON product_images(product_id);

-- ==========================================
-- BRANCHES (Self-collection locations)
-- ==========================================

CREATE TABLE branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  zone TEXT,
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  phone TEXT,
  operating_hours TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO branches (name, address, zone) VALUES
  ('Al Sadd Branch', 'Al Sadd Street, Doha', 'Zone 38'),
  ('West Bay Branch', 'Corniche Road, West Bay', 'Zone 61'),
  ('The Pearl Branch', 'Porto Arabia, The Pearl', 'Zone 66');

-- ==========================================
-- BOOKINGS
-- ==========================================

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_number TEXT NOT NULL UNIQUE, -- e.g., BK-2024-0001
  customer_id UUID NOT NULL REFERENCES profiles(id),
  product_id UUID NOT NULL REFERENCES products(id),
  -- Status
  status booking_status DEFAULT 'pending',
  -- Duration
  duration_type duration_type NOT NULL,
  duration_count INT NOT NULL DEFAULT 1,
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  -- Pickup details
  pickup_type pickup_type NOT NULL,
  -- Airport fields
  airport_name TEXT,
  terminal TEXT,
  flight_info TEXT,
  -- Hotel fields
  hotel_name TEXT,
  -- Home fields
  building_street TEXT,
  zone TEXT,
  landmark TEXT,
  room_number TEXT,
  -- Self-collect
  branch_id UUID REFERENCES branches(id),
  -- Contact
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  -- Payment
  payment_method payment_method NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  deposit_amount DECIMAL(10,2) DEFAULT 50.00,
  delivery_fee DECIMAL(10,2) DEFAULT 0,
  late_fee DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  -- Staff
  assigned_staff_id UUID REFERENCES profiles(id),
  -- Notes
  admin_notes TEXT,
  customer_notes TEXT,
  -- Timestamps
  confirmed_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  returned_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_product ON bookings(product_id);

-- Auto-generate booking number
CREATE OR REPLACE FUNCTION generate_booking_number()
RETURNS TRIGGER AS $$
DECLARE
  next_num INT;
BEGIN
  SELECT COALESCE(MAX(CAST(SUBSTRING(booking_number FROM 9) AS INT)), 0) + 1
  INTO next_num
  FROM bookings
  WHERE booking_number LIKE 'BK-' || EXTRACT(YEAR FROM now()) || '-%';
  
  NEW.booking_number := 'BK-' || EXTRACT(YEAR FROM now()) || '-' || LPAD(next_num::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_booking_number
  BEFORE INSERT ON bookings
  FOR EACH ROW
  WHEN (NEW.booking_number IS NULL)
  EXECUTE FUNCTION generate_booking_number();

-- ==========================================
-- BOOKING LOCATIONS (Live GPS tracking)
-- ==========================================

CREATE TABLE booking_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  formatted_address TEXT,
  is_live BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_booking_locations_booking ON booking_locations(booking_id);

-- ==========================================
-- BOOKING EXTENSIONS
-- ==========================================

CREATE TABLE booking_extensions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  duration_type duration_type NOT NULL,
  duration_count INT NOT NULL DEFAULT 1,
  extension_fee DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  requested_at TIMESTAMPTZ DEFAULT now(),
  approved_at TIMESTAMPTZ,
  approved_by UUID REFERENCES profiles(id)
);

CREATE INDEX idx_extensions_booking ON booking_extensions(booking_id);

-- ==========================================
-- MICRO ORDERS (Product purchases)
-- ==========================================

CREATE TABLE micro_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT NOT NULL UNIQUE,
  customer_id UUID NOT NULL REFERENCES profiles(id),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  payment_method payment_method NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  delivery_fee DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  -- Delivery
  delivery_address TEXT,
  contact_name TEXT,
  contact_phone TEXT,
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE micro_order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES micro_orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL
);

-- ==========================================
-- PAYMENTS
-- ==========================================

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id),
  micro_order_id UUID REFERENCES micro_orders(id),
  stripe_payment_id TEXT,
  stripe_session_id TEXT,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'QAR',
  status payment_status DEFAULT 'pending',
  payment_method payment_method NOT NULL,
  description TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  -- At least one must be set
  CONSTRAINT payment_ref CHECK (booking_id IS NOT NULL OR micro_order_id IS NOT NULL)
);

CREATE INDEX idx_payments_booking ON payments(booking_id);
CREATE INDEX idx_payments_order ON payments(micro_order_id);

-- ==========================================
-- REVIEWS
-- ==========================================

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES profiles(id),
  booking_id UUID REFERENCES bookings(id),
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(product_id, customer_id, booking_id)
);

CREATE INDEX idx_reviews_product ON reviews(product_id);

-- ==========================================
-- NOTIFICATIONS
-- ==========================================

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info' CHECK (type IN ('info', 'warning', 'success', 'error')),
  is_read BOOLEAN DEFAULT false,
  action_url TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id) WHERE is_read = false;

-- ==========================================
-- DELIVERY STAFF
-- ==========================================

CREATE TABLE delivery_staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES profiles(id),
  is_available BOOLEAN DEFAULT true,
  current_location_lat DECIMAL(10,8),
  current_location_lng DECIMAL(11,8),
  assigned_bookings INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_extensions ENABLE ROW LEVEL SECURITY;
ALTER TABLE micro_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE micro_order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public can view categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public can view active products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view product images" ON product_images FOR SELECT USING (true);
CREATE POLICY "Public can view branches" ON branches FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view reviews" ON reviews FOR SELECT USING (true);

-- Profile access
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Booking access
CREATE POLICY "Users can view own bookings" ON bookings FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY "Users can create bookings" ON bookings FOR INSERT WITH CHECK (customer_id = auth.uid());
CREATE POLICY "Admins can manage all bookings" ON bookings FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Booking locations
CREATE POLICY "Users can manage own booking locations" ON booking_locations FOR ALL USING (
  EXISTS (SELECT 1 FROM bookings WHERE id = booking_locations.booking_id AND customer_id = auth.uid())
);
CREATE POLICY "Admins can view all booking locations" ON booking_locations FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Extensions
CREATE POLICY "Users can view own extensions" ON booking_extensions FOR SELECT USING (
  EXISTS (SELECT 1 FROM bookings WHERE id = booking_extensions.booking_id AND customer_id = auth.uid())
);
CREATE POLICY "Users can request extensions" ON booking_extensions FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM bookings WHERE id = booking_extensions.booking_id AND customer_id = auth.uid())
);
CREATE POLICY "Admins can manage extensions" ON booking_extensions FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Notifications
CREATE POLICY "Users can view own notifications" ON notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can update own notifications" ON notifications FOR UPDATE USING (user_id = auth.uid());

-- Micro orders
CREATE POLICY "Users can view own orders" ON micro_orders FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY "Users can create orders" ON micro_orders FOR INSERT WITH CHECK (customer_id = auth.uid());
CREATE POLICY "Admins can manage orders" ON micro_orders FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Payments
CREATE POLICY "Users can view own payments" ON payments FOR SELECT USING (
  EXISTS (SELECT 1 FROM bookings WHERE id = payments.booking_id AND customer_id = auth.uid())
  OR EXISTS (SELECT 1 FROM micro_orders WHERE id = payments.micro_order_id AND customer_id = auth.uid())
);
CREATE POLICY "Admins can manage payments" ON payments FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Reviews
CREATE POLICY "Users can create reviews" ON reviews FOR INSERT WITH CHECK (customer_id = auth.uid());

-- Admin full access to products (CRUD)
CREATE POLICY "Admins can manage products" ON products FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can manage product images" ON product_images FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- ==========================================
-- REALTIME (Enable for live features)
-- ==========================================

ALTER PUBLICATION supabase_realtime ADD TABLE booking_locations;
ALTER PUBLICATION supabase_realtime ADD TABLE bookings;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;

-- ==========================================
-- UPDATED_AT TRIGGER
-- ==========================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_booking_locations_updated_at BEFORE UPDATE ON booking_locations FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_micro_orders_updated_at BEFORE UPDATE ON micro_orders FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_updated_at();
