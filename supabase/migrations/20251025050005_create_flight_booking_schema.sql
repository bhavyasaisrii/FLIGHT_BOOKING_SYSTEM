/*
  # Flight Booking System Database Schema

  ## Overview
  Complete database schema for AI-powered flight booking system with user authentication,
  flight search, bookings, payments, and AI assistant chat history.

  ## Tables Created

  ### 1. profiles
  Extended user profile information linked to auth.users
  - `id` (uuid, primary key) - Links to auth.users
  - `full_name` (text) - User's full name
  - `phone` (text) - Contact number
  - `preferred_language` (text) - EN, HI, TA, BN
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. flights
  Cached flight data from external APIs for faster searches
  - `id` (uuid, primary key) - Unique flight record ID
  - `flight_number` (text) - Flight identifier
  - `airline` (text) - Airline name
  - `airline_code` (text) - IATA airline code
  - `origin` (text) - Departure airport code
  - `destination` (text) - Arrival airport code
  - `departure_time` (timestamptz) - Scheduled departure
  - `arrival_time` (timestamptz) - Scheduled arrival
  - `duration_minutes` (integer) - Flight duration
  - `price` (decimal) - Base price
  - `currency` (text) - Currency code (INR)
  - `available_seats` (integer) - Seats available
  - `aircraft_type` (text) - Aircraft model
  - `is_direct` (boolean) - Direct flight flag
  - `carbon_emissions` (decimal) - CO2 emissions estimate
  - `cached_at` (timestamptz) - Cache timestamp
  - `search_date` (date) - Travel date for this record

  ### 3. bookings
  User flight bookings with complete details
  - `id` (uuid, primary key) - Unique booking ID
  - `user_id` (uuid, foreign key) - Links to auth.users
  - `flight_id` (uuid, foreign key) - Links to flights table
  - `booking_reference` (text, unique) - 6-char booking code
  - `passenger_details` (jsonb) - Array of passenger info
  - `total_amount` (decimal) - Total booking cost
  - `currency` (text) - Currency code
  - `status` (text) - pending/confirmed/cancelled
  - `payment_status` (text) - pending/completed/failed/refunded
  - `payment_id` (text) - External payment reference
  - `seat_numbers` (text array) - Selected seats
  - `contact_email` (text) - Booking contact email
  - `contact_phone` (text) - Booking contact phone
  - `created_at` (timestamptz) - Booking creation time
  - `updated_at` (timestamptz) - Last update time

  ### 4. payment_transactions
  Payment records for audit and tracking
  - `id` (uuid, primary key) - Transaction ID
  - `booking_id` (uuid, foreign key) - Links to bookings
  - `user_id` (uuid, foreign key) - Links to auth.users
  - `amount` (decimal) - Transaction amount
  - `currency` (text) - Currency code
  - `payment_method` (text) - card/upi/netbanking/wallet
  - `payment_gateway` (text) - Gateway used
  - `transaction_id` (text) - External transaction ID
  - `status` (text) - success/failed/pending/refunded
  - `created_at` (timestamptz) - Transaction timestamp

  ### 5. ai_chat_history
  Conversation history for AI Travel Assistant
  - `id` (uuid, primary key) - Message ID
  - `user_id` (uuid, foreign key) - Links to auth.users (nullable for guests)
  - `session_id` (uuid) - Chat session identifier
  - `message` (text) - User/AI message content
  - `role` (text) - user/assistant/system
  - `language` (text) - Message language code
  - `context` (jsonb) - Additional context data
  - `created_at` (timestamptz) - Message timestamp

  ### 6. search_history
  User flight search history for personalization
  - `id` (uuid, primary key) - Search record ID
  - `user_id` (uuid, foreign key) - Links to auth.users (nullable)
  - `origin` (text) - Search origin
  - `destination` (text) - Search destination
  - `departure_date` (date) - Departure date
  - `return_date` (date, nullable) - Return date
  - `passengers` (integer) - Number of passengers
  - `travel_class` (text) - economy/premium_economy/business/first
  - `created_at` (timestamptz) - Search timestamp

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Users can only access their own data
  - Public read access for cached flight data
  - Authenticated users can search and book

  ## Indexes
  - Performance indexes on frequently queried columns
  - Flight search optimization indexes
  - Booking reference lookup index
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  preferred_language text DEFAULT 'EN',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create flights table (cached flight data)
CREATE TABLE IF NOT EXISTS flights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flight_number text NOT NULL,
  airline text NOT NULL,
  airline_code text NOT NULL,
  origin text NOT NULL,
  destination text NOT NULL,
  departure_time timestamptz NOT NULL,
  arrival_time timestamptz NOT NULL,
  duration_minutes integer NOT NULL,
  price decimal(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  available_seats integer NOT NULL,
  aircraft_type text,
  is_direct boolean DEFAULT true,
  carbon_emissions decimal(10,2),
  cached_at timestamptz DEFAULT now(),
  search_date date NOT NULL
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  flight_id uuid REFERENCES flights ON DELETE RESTRICT NOT NULL,
  booking_reference text UNIQUE NOT NULL,
  passenger_details jsonb NOT NULL,
  total_amount decimal(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  status text DEFAULT 'pending',
  payment_status text DEFAULT 'pending',
  payment_id text,
  seat_numbers text[],
  contact_email text NOT NULL,
  contact_phone text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create payment_transactions table
CREATE TABLE IF NOT EXISTS payment_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  amount decimal(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  payment_method text NOT NULL,
  payment_gateway text,
  transaction_id text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create ai_chat_history table
CREATE TABLE IF NOT EXISTS ai_chat_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users ON DELETE CASCADE,
  session_id uuid NOT NULL,
  message text NOT NULL,
  role text NOT NULL,
  language text DEFAULT 'EN',
  context jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create search_history table
CREATE TABLE IF NOT EXISTS search_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users ON DELETE CASCADE,
  origin text NOT NULL,
  destination text NOT NULL,
  departure_date date NOT NULL,
  return_date date,
  passengers integer DEFAULT 1,
  travel_class text DEFAULT 'economy',
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_flights_search ON flights(origin, destination, search_date, cached_at);
CREATE INDEX IF NOT EXISTS idx_flights_price ON flights(price);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_reference ON bookings(booking_reference);
CREATE INDEX IF NOT EXISTS idx_payments_booking ON payment_transactions(booking_id);
CREATE INDEX IF NOT EXISTS idx_chat_session ON ai_chat_history(session_id, created_at);
CREATE INDEX IF NOT EXISTS idx_search_user ON search_history(user_id, created_at DESC);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE flights ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_chat_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- RLS Policies for flights (public read for search)
CREATE POLICY "Anyone can view flights"
  ON flights FOR SELECT
  TO authenticated, anon
  USING (true);

-- RLS Policies for bookings
CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for payment_transactions
CREATE POLICY "Users can view own transactions"
  ON payment_transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own transactions"
  ON payment_transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for ai_chat_history
CREATE POLICY "Users can view own chat history"
  ON ai_chat_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can create chat messages"
  ON ai_chat_history FOR INSERT
  TO authenticated, anon
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- RLS Policies for search_history
CREATE POLICY "Users can view own search history"
  ON search_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Anyone can create search history"
  ON search_history FOR INSERT
  TO authenticated, anon
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Function to generate booking reference
CREATE OR REPLACE FUNCTION generate_booking_reference()
RETURNS text AS $$
DECLARE
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result text := '';
  i integer;
BEGIN
  FOR i IN 1..6 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;
