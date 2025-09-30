CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  pickup_location TEXT NOT NULL,
  delivery_location TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  sender_phone TEXT NOT NULL,
  sender_email TEXT,
  sender_address TEXT NOT NULL,
  receiver_name TEXT NOT NULL,
  receiver_phone TEXT NOT NULL,
  receiver_email TEXT,
  package_type TEXT NOT NULL,
  package_weight_category TEXT NOT NULL,
  package_weight NUMERIC NOT NULL,
  package_dimension_lwh JSONB,
  package_dimension_ft JSONB,
  package_measure_unit TEXT NOT NULL,
  package_contains TEXT,
  package_value NUMERIC NOT NULL,
  schedule_pickup_date DATE NOT NULL,
  schedule_pickup_option TEXT NOT NULL CHECK (schedule_pickup_option IN ('Immediate', 'Standard')),
  delivery_option TEXT NOT NULL CHECK (delivery_option IN ('Express', 'Standard')),
  payment_method TEXT NOT NULL,
  transaction_id TEXT UNIQUE NOT NULL,
  order_id TEXT UNIQUE NOT NULL, -- Keeping order_id as a unique identifier, but not primary key
  status TEXT NOT NULL CHECK (status IN ('yetToPickUp', 'pickedUp', 'delivered'))
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to insert orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
[]
CREATE POLICY "Allow authenticated users to view orders" ON orders
  FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  full_name TEXT,
  avatar_url TEXT
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to insert profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Allow authenticated users to view profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Allow authenticated users to update profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE TABLE orderStatus (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id TEXT REFERENCES orders (order_id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  description TEXT
);

ALTER TABLE orderStatus ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users to insert orderStatus" ON orderStatus
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Allow authenticated users to view orderStatus" ON orderStatus
  FOR SELECT USING (auth.uid() IS NOT NULL);
