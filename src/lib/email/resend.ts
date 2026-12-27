interface InvoiceItem {
  productName: string;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
}

export interface InvoiceEmailPayload {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  addressLine: string;
  city: string;
  state: string;
  country: string;
  paymentStatus: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  items: InvoiceItem[];
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildInvoiceHtml(order: InvoiceEmailPayload): string {
  const rows = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #DCE5D0;">
          <strong>${escapeHtml(item.productName)}</strong><br/>
          <span style="color:#777D70;font-size:12px;">Size: ${escapeHtml(item.size)} • Colour: ${escapeHtml(item.color)}</span>
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #DCE5D0;text-align:center;">${item.quantity}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #DCE5D0;text-align:right;">${formatInr(item.unitPrice * item.quantity)}</td>
      </tr>`
    )
    .join("");

  return `
  <div style="font-family:Inter,Helvetica,Arial,sans-serif;background:#EBF7D6;padding:32px 16px;color:#252820;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DCE5D0;padding:32px;">
      <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#5A6B4D;">Srishindhuja Design Studio</p>
      <h1 style="margin:8px 0 4px;font-family:Georgia,serif;font-weight:400;font-size:26px;">Order Invoice</h1>
      <p style="margin:0 0 24px;font-size:13px;color:#777D70;">Order ${escapeHtml(order.orderNumber)} • Payment: ${escapeHtml(order.paymentStatus)}</p>

      <p style="font-size:14px;line-height:1.6;">
        Dear ${escapeHtml(order.customerName)},<br/>
        Thank you for shopping with Srishindhuja Design Studio. Here is your invoice summary.
      </p>

      <table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:14px;">
        <thead>
          <tr style="border-bottom:1px solid #DCE5D0;color:#5A6B4D;font-size:11px;text-transform:uppercase;letter-spacing:1px;">
            <th style="padding:8px;text-align:left;">Item</th>
            <th style="padding:8px;text-align:center;">Qty</th>
            <th style="padding:8px;text-align:right;">Amount</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>

      <div style="border-top:1px solid #DCE5D0;padding-top:14px;font-size:14px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="color:#777D70;">Subtotal</span>
          <span>${formatInr(order.subtotal)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="color:#777D70;">Shipping (${escapeHtml(order.state || order.country)})</span>
          <span>${formatInr(order.shippingFee)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-weight:600;font-size:16px;padding-top:8px;border-top:1px solid #DCE5D0;">
          <span>Total (INR)</span>
          <span>${formatInr(order.total)}</span>
        </div>
      </div>

      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #DCE5D0;font-size:12px;color:#777D70;line-height:1.6;">
        <strong>Delivery Address:</strong><br/>
        ${escapeHtml(order.addressLine)}, ${escapeHtml(order.city)}${order.state ? `, ${escapeHtml(order.state)}` : ""}, ${escapeHtml(order.country)}<br/><br/>
        Questions? Reply to <a href="mailto:srisindhujadesignstudio@gmail.com" style="color:#5A6B4D;">srisindhujadesignstudio@gmail.com</a>.
      </div>
    </div>
  </div>`;
}

export async function sendCustomerInvoiceEmail(
  order: InvoiceEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.EMAIL_FROM?.trim() ||
    "Srishindhuja Design Studio <orders@srishindhujadesignstudio.com>";

  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [order.customerEmail],
        subject: `Invoice for Order ${order.orderNumber} — Srishindhuja Design Studio`,
        html: buildInvoiceHtml(order),
      }),
    });

    if (!res.ok) {
      return { sent: false, reason: `Resend HTTP ${res.status}` };
    }
    return { sent: true };
  } catch {
    return { sent: false, reason: "Email network error" };
  }
}

export async function sendRegistrationOtpEmail(params: {
  email: string;
  name: string;
  otp: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.EMAIL_FROM?.trim() ||
    "Srishindhuja Design Studio <orders@srishindhujadesignstudio.com>";

  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.email],
        subject: `${params.otp} is your Srishindhuja Design Studio verification code`,
        html: `
          <div style="font-family:Inter,Helvetica,Arial,sans-serif;background:#EBF7D6;padding:28px 16px;color:#252820;">
            <div style="max-width:480px;margin:0 auto;background:#FFFFFF;border:1px solid #DCE5D0;padding:28px;">
              <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#5A6B4D;">Srishindhuja Design Studio</p>
              <h1 style="margin:8px 0 12px;font-family:Georgia,serif;font-weight:400;font-size:24px;">Verify Your Account</h1>
              <p style="font-size:14px;line-height:1.6;">Hello ${escapeHtml(params.name)}, use the 6-digit code below to complete your registration. It expires in 10 minutes.</p>
              <div style="margin:20px 0;padding:16px;background:#EBF7D6;border:1px solid #DCE5D0;text-align:center;font-size:28px;font-weight:600;letter-spacing:6px;color:#5A6B4D;">
                ${escapeHtml(params.otp)}
              </div>
              <p style="font-size:12px;color:#777D70;">If you did not request this code, you can ignore this email.</p>
            </div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      return { sent: false, reason: `Resend HTTP ${res.status}` };
    }
    return { sent: true };
  } catch {
    return { sent: false, reason: "Email network error" };
  }
}

export async function sendPasswordResetEmail(params: {
  email: string;
  name: string;
  code: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.EMAIL_FROM?.trim() ||
    "Srishindhuja Design Studio <orders@srishindhujadesignstudio.com>";

  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.email],
        subject: "Password Reset Code — Srishindhuja Design Studio",
        html: `
          <div style="font-family:Inter,Helvetica,Arial,sans-serif;background:#EBF7D6;padding:28px 16px;color:#252820;">
            <div style="max-width:480px;margin:0 auto;background:#FFFFFF;border:1px solid #DCE5D0;padding:28px;">
              <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#5A6B4D;">Srishindhuja Design Studio</p>
              <h1 style="margin:8px 0 12px;font-family:Georgia,serif;font-weight:400;font-size:24px;">Reset Your Password</h1>
              <p style="font-size:14px;line-height:1.6;">Hello ${escapeHtml(params.name)}, use the reset code below to set a new password. It expires in 15 minutes.</p>
              <div style="margin:20px 0;padding:16px;background:#EBF7D6;border:1px solid #DCE5D0;text-align:center;font-size:24px;font-weight:600;letter-spacing:4px;color:#5A6B4D;">
                ${escapeHtml(params.code)}
              </div>
              <p style="font-size:12px;color:#777D70;">If you did not request a password reset, you can safely ignore this email.</p>
            </div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      return { sent: false, reason: `Resend HTTP ${res.status}` };
    }
    return { sent: true };
  } catch {
    return { sent: false, reason: "Email network error" };
  }
}
