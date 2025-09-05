-- VaultLine Secure Logistics Database Schema
-- This SQL file contains the database structure for the VaultLine application
-- Run this in your Supabase SQL editor after connecting to Supabase

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Customers table for storing contact inquiries
CREATE TABLE IF NOT EXISTS customers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    company TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    service_type TEXT NOT NULL,
    urgency TEXT,
    message TEXT NOT NULL,
    estimated_value TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shipments table for tracking shipments
CREATE TABLE IF NOT EXISTS shipments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    tracking_number TEXT UNIQUE NOT NULL,
    customer_id UUID REFERENCES customers(id),
    origin TEXT NOT NULL,
    destination TEXT NOT NULL,
    status TEXT DEFAULT 'pending' NOT NULL,
    estimated_value DECIMAL(15,2),
    security_level TEXT DEFAULT 'high' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tracking events table for shipment timeline
CREATE TABLE IF NOT EXISTS tracking_events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    shipment_id UUID REFERENCES shipments(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('completed', 'current', 'pending')),
    icon TEXT DEFAULT 'package',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payments table for cryptocurrency payments
CREATE TABLE IF NOT EXISTS payments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    shipment_id UUID REFERENCES shipments(id),
    transaction_hash TEXT UNIQUE NOT NULL,
    cryptocurrency TEXT NOT NULL,
    amount DECIMAL(20,8) NOT NULL,
    wallet_address TEXT NOT NULL,
    status TEXT DEFAULT 'pending' NOT NULL,
    confirmed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Security logs table for audit trail
CREATE TABLE IF NOT EXISTS security_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_type TEXT NOT NULL,
    description TEXT NOT NULL,
    ip_address INET,
    user_agent TEXT,
    shipment_id UUID REFERENCES shipments(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Functions for tracking API
CREATE OR REPLACE FUNCTION get_tracking(tracking_number TEXT)
RETURNS TABLE (
    shipment_id UUID,
    tracking_num TEXT,
    origin TEXT,
    destination TEXT,
    status TEXT,
    security_level TEXT,
    created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        s.id,
        s.tracking_number,
        s.origin,
        s.destination,
        s.status,
        s.security_level,
        s.created_at
    FROM shipments s
    WHERE s.tracking_number = get_tracking.tracking_number;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_tracking_events(tracking_number TEXT)
RETURNS TABLE (
    event_id UUID,
    title TEXT,
    description TEXT,
    location TEXT,
    timestamp TIMESTAMP WITH TIME ZONE,
    status TEXT,
    icon TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        te.id,
        te.title,
        te.description,
        te.location,
        te.timestamp,
        te.status,
        te.icon
    FROM tracking_events te
    JOIN shipments s ON te.shipment_id = s.id
    WHERE s.tracking_number = get_tracking_events.tracking_number
    ORDER BY te.timestamp ASC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RLS Policies (Row Level Security)
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_logs ENABLE ROW LEVEL SECURITY;

-- Public access policies for tracking (read-only with tracking number)
CREATE POLICY "Allow tracking by tracking number" ON shipments
    FOR SELECT USING (true);

CREATE POLICY "Allow tracking events by tracking number" ON tracking_events
    FOR SELECT USING (true);

-- Insert policies for public forms
CREATE POLICY "Allow customer inquiries" ON customers
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow payment submissions" ON payments
    FOR INSERT WITH CHECK (true);

-- Sample data for demo
INSERT INTO shipments (tracking_number, origin, destination, status, security_level) 
VALUES ('VL-DEMO-DEMO-DEMO', 'VaultLine Secure Facility - New York', 'VaultLine Facility - Los Angeles', 'in_transit', 'maximum')
ON CONFLICT (tracking_number) DO NOTHING;

-- Get the demo shipment ID
DO $$
DECLARE
    demo_shipment_id UUID;
BEGIN
    SELECT id INTO demo_shipment_id FROM shipments WHERE tracking_number = 'VL-DEMO-DEMO-DEMO';
    
    IF demo_shipment_id IS NOT NULL THEN
        INSERT INTO tracking_events (shipment_id, title, description, location, timestamp, status, icon) VALUES
        (demo_shipment_id, 'Secure Package Pickup', 'Your high-value item has been collected by our certified secure transport team.', 'VaultLine Secure Facility - New York', '2024-09-05 09:15:00', 'completed', 'shield'),
        (demo_shipment_id, 'Security Verification Complete', 'Multi-factor authentication and biometric verification completed successfully.', 'Security Processing Center - NY', '2024-09-05 10:30:00', 'completed', 'check'),
        (demo_shipment_id, 'In Secure Transit', 'Package is currently in our armored transport vehicle with GPS tracking active.', 'Interstate Route - Encrypted Location', '2024-09-05 14:22:00', 'current', 'truck'),
        (demo_shipment_id, 'Airport Security Transfer', 'Scheduled transfer to secure air cargo with military escort protocols.', 'JFK International Airport - Secure Wing', '2024-09-05 18:00:00', 'pending', 'plane'),
        (demo_shipment_id, 'Delivery Preparation', 'Final authentication and secure delivery to recipient address.', 'VaultLine Facility - Los Angeles', '2024-09-06 11:00:00', 'pending', 'package')
        ON CONFLICT DO NOTHING;
    END IF;
END $$;