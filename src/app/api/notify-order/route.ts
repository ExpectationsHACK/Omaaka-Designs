import { NextResponse } from "next/server";
import { formatPrice } from "@/lib/data";

type NotifyOrderBody = {
  orderId: string;
  contactEmail: string;
  total: number;
  items: { name: string; size: string; qty: number }[];
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;

  // Gracefully no-op if email hasn't been configured yet — never breaks checkout.
  if (!apiKey || !adminEmail) {
    return NextResponse.json({ sent: false, reason: "not_configured" });
  }

  let body: NotifyOrderBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ sent: false, reason: "invalid_body" }, { status: 400 });
  }

  const { orderId, contactEmail, total, items } = body;
  if (!orderId || !contactEmail || typeof total !== "number" || !Array.isArray(items)) {
    return NextResponse.json({ sent: false, reason: "invalid_body" }, { status: 400 });
  }

  const orderRef = orderId.slice(0, 8).toUpperCase();
  const itemsHtml = items
    .map((i) => `<li>${i.qty} &times; ${escapeHtml(i.name)} (${escapeHtml(i.size)})</li>`)
    .join("");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "OMAAKA <onboarding@resend.dev>",
        to: adminEmail,
        subject: `New order #${orderRef} — ${formatPrice(total)}`,
        html: `
          <div style="font-family: sans-serif; max-width: 480px; color: #14110f;">
            <h2 style="margin-bottom: 4px;">New Order Received</h2>
            <p style="color: #666;">Order #${orderRef} from ${escapeHtml(contactEmail)}</p>
            <ul>${itemsHtml}</ul>
            <p><strong>Total: ${formatPrice(total)}</strong></p>
            ${siteUrl ? `<p><a href="${siteUrl}/admin/orders/${orderId}">View in admin portal</a></p>` : ""}
          </div>
        `,
      }),
    });

    if (!res.ok) {
      console.error("Resend order notification failed:", await res.text());
      return NextResponse.json({ sent: false, reason: "provider_error" });
    }

    return NextResponse.json({ sent: true });
  } catch (err) {
    console.error("Failed to send order notification email:", err);
    return NextResponse.json({ sent: false, reason: "network_error" });
  }
}
