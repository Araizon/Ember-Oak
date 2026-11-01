-- EMBER & OAK Database Migration
-- Table: reservations
-- Schema for PostgreSQL / Supabase with Row Level Security (RLS)

CREATE TABLE IF NOT EXISTS public.reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(16) NOT NULL UNIQUE,
  customer_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time VARCHAR(10) NOT NULL,
  guest_count INTEGER NOT NULL CHECK (guest_count >= 1 AND guest_count <= 12),
  special_request TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index for fast query by date and status
CREATE INDEX IF NOT EXISTS idx_reservations_date ON public.reservations (reservation_date);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON public.reservations (status);

-- Enable Row Level Security (RLS)
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;

-- Allow public guests to submit reservation requests
CREATE POLICY "Allow public insert for reservations"
ON public.reservations
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Allow authenticated staff/managers to read and update reservations
CREATE POLICY "Allow staff to select reservations"
ON public.reservations
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow staff to update reservation status"
ON public.reservations
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
