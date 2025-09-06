// frontend/src/pages/Track.tsx
import React, { useState } from "react";
import { supabase } from "@/lib/supabase";
import QRCode from "react-qr-code";
import { FaPlane, FaShippingFast, FaDollarSign } from "react-icons/fa";

type Shipment = {
  id: string;
  tracking_number: string;
  origin: string;
  destination: string;
  status: string;
  receiver_name: string;
  receiver_address: string;
  receiver_zip: string;
  receiver_phone: string;
  item_type: string;
  number_of_items: number;
  declared_value: number;
  notes: string;
  sender_name: string;
  sender_address: string;
  sender_phone: string;
  payments?: Payment[];
};

type Payment = {
  amount: number;
  remaining_balance: number;
  currency: string;
  method: string;
  status: string;
};

export default function Track() {
  const [tracking, setTracking] = useState("");
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    setShipment(null);

    if (!tracking.startsWith("VL-")) {
      setError(
        "⚠️ Invalid format. VaultLine tracking numbers follow format VL-XXXX-XXXX-XXXX"
      );
      return;
    }

    try {
      const { data, error } = await supabase
        .from("shipments")
        .select("*, payments(*)")
        .eq("tracking_number", tracking)
        .single();

      if (error || !data) {
        setError("❌ Tracking number not found.");
        return;
      }

      setShipment(data as Shipment);
    } catch (err) {
      setError("❌ Something went wrong while fetching the shipment.");
      console.error(err);
    }
  };

  const buildQRData = (s: Shipment) => {
    const payment = s.payments && s.payments.length > 0 ? s.payments[0] : null;
    return `
📦 VaultLine Shipment
Tracking No: ${s.tracking_number}
Status: ${s.status.toUpperCase()}

From: ${s.sender_name}
Address: ${s.sender_address}
Telephone: ${s.sender_phone}

To: ${s.receiver_name}
Address: ${s.receiver_address}
Zip code: ${s.receiver_zip}
Phone no: ${s.receiver_phone}

Item type: ${s.item_type}
Number of items: ${s.number_of_items}

Total shipment cost: $${s.declared_value}
${payment ? `Remaining balance: $${payment.remaining_balance}` : ""}
${payment ? `Partial down payment: $${payment.amount}` : ""}
    `.trim();
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "pending":
      case "on_hold":
        return "text-yellow-500";
      case "delivered":
      case "paid":
        return "text-green-600";
      case "in_transit":
      case "picked_up":
      case "arrived_hub":
        return "text-blue-600";
      case "cancelled":
      case "delayed":
        return "text-red-600";
      default:
        return "text-gray-700";
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        📦 VaultLine Shipment Tracker
      </h1>

      {/* Input */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter Tracking Number (e.g. VL-7012-3360-5001)"
          value={tracking}
          onChange={(e) => setTracking(e.target.value)}
          className="border border-gray-300 rounded-lg p-3 flex-grow text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition text-lg mt-2 sm:mt-0"
        >
          Track
        </button>
      </div>

      {error && (
        <p className="text-red-600 mb-6 text-center font-semibold">{error}</p>
      )}

      {shipment && (
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-gray-800 mb-2">
              Tracking Number: <span className="text-green-600">{shipment.tracking_number}</span>
            </h2>
            <p className={`font-semibold ${statusColor(shipment.status)}`}>
              Status: {shipment.status.toUpperCase()}
            </p>
          </div>

          {/* Sender & Receiver */}
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Sender */}
            <div className="bg-gray-50 rounded-lg p-4 shadow-inner">
              <h3 className="flex items-center gap-2 font-bold text-blue-700 mb-2">
                <FaPlane /> From
              </h3>
              <p>
                <span className="font-semibold">{shipment.sender_name}</span><br />
                {shipment.sender_address}<br />
                {shipment.sender_phone}
              </p>
            </div>

            {/* Receiver */}
            <div className="bg-gray-50 rounded-lg p-4 shadow-inner">
              <h3 className="flex items-center gap-2 font-bold text-green-700 mb-2">
                <FaPlane /> To
              </h3>
              <p>
                <span className="font-semibold">{shipment.receiver_name}</span><br />
                {shipment.receiver_address}<br />
                Zip code: {shipment.receiver_zip}<br />
                Phone: {shipment.receiver_phone}
              </p>
            </div>
          </div>

          {/* Item Info */}
          <div className="bg-gray-50 rounded-lg p-4 shadow-inner">
            <h3 className="flex items-center gap-2 font-bold text-purple-700 mb-2">
              <FaShippingFast /> Shipment Details
            </h3>
            <p>
              <strong>Item type:</strong> {shipment.item_type}<br />
              <strong>Number of items:</strong> {shipment.number_of_items}<br />
              <strong>Declared value:</strong> ${shipment.declared_value}
            </p>
            {shipment.notes && (
              <p className="mt-2 text-sm text-gray-500">{shipment.notes}</p>
            )}
          </div>

          {/* Payment Info */}
          {shipment.payments && shipment.payments.length > 0 && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg shadow-inner">
              <h3 className="flex items-center gap-2 font-bold text-yellow-700 mb-2">
                <FaDollarSign /> Payment Info
              </h3>
              <p>
                <strong>Partial down payment:</strong> ${shipment.payments[0].amount}<br />
                <strong>Remaining balance:</strong> ${shipment.payments[0].remaining_balance}<br />
                <strong>Currency:</strong> {shipment.payments[0].currency}<br />
                <strong>Method:</strong> {shipment.payments[0].method}
              </p>
            </div>
          )}

          {/* QR Code */}
          <div className="mt-6 text-center">
            <p className="text-sm font-bold mb-2 text-gray-600">
              📌 Scan QR for full shipment details
            </p>
            <div className="inline-block bg-white p-4 rounded-lg shadow-lg">
              <QRCode value={buildQRData(shipment)} size={200} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
