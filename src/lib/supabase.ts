// Supabase client configuration
// This file will be automatically configured when you connect to Supabase
// via the green Supabase button in Lovable

import { createClient } from '@supabase/supabase-js';

// These environment variables will be available once you connect to Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// VaultLine Secure Logistics Database Functions
// These functions will work once you connect to Supabase and create the appropriate tables

export const getTracking = async (trackingNumber: string) => {
  try {
    const { data, error } = await supabase
      .rpc('get_tracking', { tracking_number: trackingNumber });
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching tracking data:', error);
    throw error;
  }
};

export const getTrackingEvents = async (trackingNumber: string) => {
  try {
    const { data, error } = await supabase
      .rpc('get_tracking_events', { tracking_number: trackingNumber });
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching tracking events:', error);
    throw error;
  }
};

export const createCustomerInquiry = async (customerData: {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  service_type: string;
  urgency?: string;
  message: string;
  estimated_value?: string;
}) => {
  try {
    const { data, error } = await supabase
      .from('customers')
      .insert([customerData])
      .select();
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating customer inquiry:', error);
    throw error;
  }
};

// Payment verification function
export const verifyPayment = async (paymentData: {
  transaction_hash: string;
  cryptocurrency: string;
  amount: number;
  wallet_address: string;
}) => {
  try {
    const { data, error } = await supabase
      .from('payments')
      .insert([paymentData])
      .select();
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw error;
  }
};