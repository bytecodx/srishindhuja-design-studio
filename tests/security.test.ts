import { createHmac } from "crypto";
import assert from "assert";
import {
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
} from "../src/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  hashResetToken,
  isSafeImageUrl,
  signOrderAccessToken,
  verifyOrderAccessToken,
  verifySameOrigin,
} from "../src/lib/security";
import { calculateShippingINR } from "../src/lib/shipping";
import {
  isRazorpayConfigured,
  verifyRazorpayPaymentSignature,
  verifyRazorpayWebhookSignature,
} from "../src/lib/payments/razorpay";
import { POST as webhookPost } from "../src/app/api/payments/webhook/route";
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

// 4. Sliding-window rate limiter & fail-closed Redis check
async function runAsyncChecks() {
  for (let i = 0; i < 3; i++) {
    assert.strictEqual(
      (await checkRateLimit("test:1", 3, 60000)).allowed,
      true
    );
  }
  assert.strictEqual(
    (await checkRateLimit("test:1", 3, 60000)).allowed,
    false
  );

  // Unreachable Upstash Redis must block fail-closed auth/OTP requests
  process.env.UPSTASH_REDIS_REST_URL = "http://127.0.0.1:1";
  process.env.UPSTASH_REDIS_REST_TOKEN = "dummy";
  const blocked = await checkRateLimit("auth:failclosed", 5, 60000, {
    failClosed: true,
  });
  assert.strictEqual(blocked.allowed, false);
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;

  // Webhook route: 503 when secret missing, 401 on bad sig, 200 on valid sig
  const prevWh = process.env.RAZORPAY_WEBHOOK_SECRET;
  delete process.env.RAZORPAY_WEBHOOK_SECRET;
  const whUnconf = await webhookPost(
    new Request("http://localhost:3000/api/payments/webhook", {
      method: "POST",
      body: JSON.stringify({ event: "payment.authorized" }),
    })
  );
  assert.strictEqual(whUnconf.status, 503);

  process.env.RAZORPAY_WEBHOOK_SECRET = "test_wh_route_secret";
  const whBody = JSON.stringify({ event: "payment.authorized" });
  const whInvalid = await webhookPost(
    new Request("http://localhost:3000/api/payments/webhook", {
      method: "POST",
      headers: { "x-razorpay-signature": "invalid" },
      body: whBody,
    })
  );
  assert.strictEqual(whInvalid.status, 401);

  const whGoodSig = createHmac("sha256", "test_wh_route_secret")
    .update(whBody)
    .digest("hex");
  const whValid = await webhookPost(
    new Request("http://localhost:3000/api/payments/webhook", {
      method: "POST",
      headers: { "x-razorpay-signature": whGoodSig },
      body: whBody,
    })
  );
  assert.strictEqual(whValid.status, 200);
  if (prevWh === undefined) delete process.env.RAZORPAY_WEBHOOK_SECRET;
  else process.env.RAZORPAY_WEBHOOK_SECRET = prevWh;
}

// 5. Image URL & Same-Origin CSRF checks
process.env.NEXT_PUBLIC_SUPABASE_URL = "https://demo-project.supabase.co";
assert.strictEqual(
  isSafeImageUrl(
    "https://demo-project.supabase.co/storage/v1/object/public/product-images/a.jpg"
  ),
  true
);
assert.strictEqual(
  isSafeImageUrl("https://res.cloudinary.com/demo/image.jpg"),
  false
);
assert.strictEqual(
  isSafeImageUrl(
    "https://evil-project.supabase.co/storage/v1/object/public/product-images/a.jpg"
  ),
  false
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

// Netlify trusted client IP takes precedence over spoofable x-forwarded-for
const spoofedReq = new Request("https://srishindhujadesignstudio.com/api/auth/login", {
  headers: {
    "x-nf-client-connection-ip": "203.0.113.42",
    "x-forwarded-for": "1.2.3.4",
  },
});
assert.strictEqual(getClientIp(spoofedReq), "203.0.113.42");

// 6. Shipping rules (48 inside TN, 98 outside TN, 1499 international)
assert.strictEqual(calculateShippingINR("India", "Tamil Nadu"), 48);
assert.strictEqual(calculateShippingINR("India", "Karnataka"), 98);
assert.strictEqual(calculateShippingINR("United States", ""), 1499);

// 7. Razorpay placeholder detection
const prevRzpId = process.env.RAZORPAY_KEY_ID;
const prevRzpSec = process.env.RAZORPAY_KEY_SECRET;
process.env.RAZORPAY_KEY_ID = "paste here Razorpay api";
process.env.RAZORPAY_KEY_SECRET = "paste here Razorpay api";
assert.strictEqual(isRazorpayConfigured(), false);
process.env.RAZORPAY_KEY_ID = "rzp_test_demo";
process.env.RAZORPAY_KEY_SECRET = "secret_demo";
assert.strictEqual(isRazorpayConfigured(), true);
if (prevRzpId === undefined) delete process.env.RAZORPAY_KEY_ID;
else process.env.RAZORPAY_KEY_ID = prevRzpId;
if (prevRzpSec === undefined) delete process.env.RAZORPAY_KEY_SECRET;
else process.env.RAZORPAY_KEY_SECRET = prevRzpSec;

// 7b. Razorpay payment & webhook HMAC-SHA256 verification
process.env.RAZORPAY_KEY_SECRET = "test_rzp_secret_123";
const validPaySig = createHmac("sha256", "test_rzp_secret_123")
  .update("order_test1|pay_test1")
  .digest("hex");
assert.strictEqual(
  verifyRazorpayPaymentSignature({
    razorpayOrderId: "order_test1",
    razorpayPaymentId: "pay_test1",
    razorpaySignature: validPaySig,
  }),
  true
);
assert.strictEqual(
  verifyRazorpayPaymentSignature({
    razorpayOrderId: "order_test1",
    razorpayPaymentId: "pay_test1",
    razorpaySignature: "0".repeat(validPaySig.length),
  }),
  false
);

const prevWebhookSec = process.env.RAZORPAY_WEBHOOK_SECRET;
process.env.RAZORPAY_WEBHOOK_SECRET = "test_wh_secret_123";
const rawWhBody = JSON.stringify({ event: "payment.captured" });
const validWhSig = createHmac("sha256", "test_wh_secret_123")
  .update(rawWhBody)
  .digest("hex");
assert.strictEqual(verifyRazorpayWebhookSignature(rawWhBody, validWhSig), true);
assert.strictEqual(
  verifyRazorpayWebhookSignature(rawWhBody + " ", validWhSig),
  false
);
assert.strictEqual(verifyRazorpayWebhookSignature(rawWhBody, "bad"), false);
if (prevWebhookSec === undefined) delete process.env.RAZORPAY_WEBHOOK_SECRET;
else process.env.RAZORPAY_WEBHOOK_SECRET = prevWebhookSec;
if (prevRzpSec === undefined) delete process.env.RAZORPAY_KEY_SECRET;
else process.env.RAZORPAY_KEY_SECRET = prevRzpSec;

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

// 9. Order access token signing & orderId binding
const orderTok = signOrderAccessToken("order_999");
assert.strictEqual(verifyOrderAccessToken(orderTok, "order_999"), true);
assert.strictEqual(verifyOrderAccessToken(orderTok, "order_other"), false);
assert.strictEqual(verifyOrderAccessToken(orderTok + "x", "order_999"), false);

runAsyncChecks()
  .then(() => {
    console.log("ALL SECURITY PRIMITIVE CHECKS PASSED");
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
