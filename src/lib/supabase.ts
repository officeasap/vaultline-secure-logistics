// src/lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

// ✅ Use Vite's environment variables (must start with VITE_)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Supabase environment variables are missing!");
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ---------------------------
// VaultLine Secure Logistics Database Functions
// ---------------------------

// Fetch shipment + related data
export const getTracking = async (trackingNumber: string) => {
  try {
    const { data, error } = await supabase
      .rpc("get_tracking", { tracking_number: trackingNumber });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Error fetching tracking data:", error);
    throw error;
  }
};

// Fetch shipment events
export const getTrackingEvents = async (trackingNumber: string) => {
  try {
    const { data, error } = await supabase
      .rpc("get_tracking_events", { tracking_number: trackingNumber });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Error fetching tracking events:", error);
    throw error;
  }
};

// Store new customer inquiry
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
      .from("customers")
      .insert([customerData])
      .select();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Error creating customer inquiry:", error);
    throw error;
  }
};

// Verify and store payment
export const verifyPayment = async (paymentData: {
  transaction_hash: string;
  cryptocurrency: string;
  amount: number;
  wallet_address: string;
}) => {
  try {
    const { data, error } = await supabase
      .from("payments")
      .insert([paymentData])
      .select();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Error verifying payment:", error);
    throw error;
  }
};
