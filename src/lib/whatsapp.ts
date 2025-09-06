// src/lib/whatsapp.ts
export async function sendWhatsAppMessage(phone: string, message: string) {
  try {
    // Example using WhatsApp Cloud API or your preferred provider
    const res = await fetch("https://graph.facebook.com/v19.0/YOUR_PHONE_ID/messages", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${import.meta.env.VITE_WHATSAPP_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: phone,
        text: { body: message }
      })
    });

    if (!res.ok) {
      throw new Error(`WhatsApp API error: ${res.statusText}`);
    }
    console.log(`✅ WhatsApp sent to ${phone}`);
  } catch (error) {
    console.error("❌ Failed to send WhatsApp:", error);
  }
}
