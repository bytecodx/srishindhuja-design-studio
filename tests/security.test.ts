import assert from "assert";
import {
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
} from "../src/lib/auth";
import {
  checkRateLimit,
  hashResetToken,
  isSafeImageUrl,
  verifySameOrigin,
} from "../src/lib/security";
import { calculateShippingINR } from "../src/lib/shipping";
import { isRazorpayConfigured } from "../src/lib/payments/razorpay";
import { buildInvoiceHtml } from "../src/lib/email/resend";

// 1. Password hashing & verification
const h = hashPassword("StrongPass123!");
assert.strictEqual(verifyPassword("StrongPass123!", h), true);
assert.strictEqual(verifyPassword("WrongPass", h), false);

// 2. Signed session token & tampering rejection
const tok = signSessionToken("user_1", "CUSTOMER");
assert.ok(verifySessionToken(tok));
assert.strictEqual(verifySessionToken(tok + "tamper"), null);

// 3. Reset token SHA-256 hashing (never plaintext)
assert.strictEqual(hashResetToken("ab12cd34"), hashResetToken("AB12CD34"));
assert.notStrictEqual(hashResetToken("ab12cd34"), "AB12CD34");

// 4. Sliding-window rate limiter
for (let i = 0; i < 3; i++) {
  assert.strictEqual(checkRateLimit("test:1", 3, 60000).allowed, true);
}
assert.strictEqual(checkRateLimit("test:1", 3, 60000).allowed, false);

// 5. Image URL & Same-Origin CSRF checks
assert.strictEqual(
  isSafeImageUrl("https://res.cloudinary.com/demo/image.jpg"),
  true
);
assert.strictEqual(isSafeImageUrl("/images/hero-bg.jpg"), true);
assert.strictEqual(isSafeImageUrl("javascript:alert(1)"), false);
assert.strictEqual(isSafeImageUrl("data:text/html,<script>"), false);

const goodReq = new Request("http://localhost:3000/api/auth/login", {
  headers: { host: "localhost:3000", origin: "http://localhost:3000" },
});
const evilReq = new Request("http://localhost:3000/api/auth/login", {
  headers: { host: "localhost:3000", origin: "https://evil.example" },
});
assert.strictEqual(verifySameOrigin(goodReq), true);
assert.strictEqual(verifySameOrigin(evilReq), false);

// 6. Shipping rules (48 inside TN, 98 outside TN, 1499 international)
assert.strictEqual(calculateShippingINR("India", "Tamil Nadu"), 48);
assert.strictEqual(calculateShippingINR("India", "Karnataka"), 98);
assert.strictEqual(calculateShippingINR("United States", ""), 1499);

// 7. Razorpay placeholder detection
assert.strictEqual(isRazorpayConfigured(), false);

// 8. Invoice HTML builder & XSS escaping
const html = buildInvoiceHtml({
  orderNumber: "SDS-ABC123",
  customerName: "Ananya <script>",
  customerEmail: "ananya@example.com",
  addressLine: "12 Loom St",
  city: "Chennai",
  state: "Tamil Nadu",
  country: "India",
  paymentStatus: "PAID",
  subtotal: 1499,
  shippingFee: 48,
  total: 1547,
  items: [
    {
      productName: "Cotton Dress",
      size: "2-3yr",
      color: "Olive",
      unitPrice: 1499,
      quantity: 1,
    },
  ],
});
assert.ok(html.includes("SDS-ABC123"));
assert.ok(html.includes("&lt;script&gt;"));
assert.ok(!html.includes("<script>"));

console.log("ALL SECURITY PRIMITIVE CHECKS PASSED");
