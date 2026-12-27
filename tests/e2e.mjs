import { createHash } from "crypto";
import { spawn } from "child_process";
import assert from "assert";
import { PrismaClient } from "@prisma/client";

const PORT = 3101;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const prisma = new PrismaClient();

function extractCookie(res) {
  const setCookie = res.headers.get("set-cookie");
  if (!setCookie) return null;
  const match = setCookie.match(/sds_session=[^;]+/);
  return match ? match[0] : null;
}

async function waitForServer(timeoutMs = 60000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/api/products`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Timed out waiting for Next.js server to start");
}

const results = [];
async function test(name, fn) {
  const t0 = Date.now();
  try {
    await fn();
    results.push({ name, status: "PASS", ms: Date.now() - t0 });
    console.log(`PASS  ${name} (${Date.now() - t0}ms)`);
  } catch (err) {
    results.push({
      name,
      status: "FAIL",
      ms: Date.now() - t0,
      error: err?.message || String(err),
    });
    console.error(`FAIL  ${name}: ${err?.message || err}`);
  }
}

async function main() {
  const mode = process.env.E2E_DEV === "1" ? "dev" : "start";
  const args = ["next", mode, "-p", String(PORT), "-H", "127.0.0.1"];
  if (mode === "dev" && process.env.E2E_WEBPACK === "1") {
    args.push("--webpack");
  }
  const server = spawn(
    process.platform === "win32" ? "npx.cmd" : "npx",
    args,
    {
      stdio: ["ignore", "pipe", "pipe"],
      shell: process.platform === "win32",
      env:
        mode === "dev"
          ? { ...process.env, NEXT_DIST_DIR: ".next-e2e" }
          : process.env,
    }
  );
  let serverLog = "";
  server.stdout?.on("data", (d) => (serverLog += d.toString()));
  server.stderr?.on("data", (d) => (serverLog += d.toString()));

  const testEmail = `e2e_user_${Date.now()}@example.com`;
  const testPassword = "TestPassword123!";
  let customerCookie = "";
  let adminCookie = "";
  let createdProductId = "";
  let createdAddressId = "";
  let createdOrderId = "";

  try {
    await waitForServer();

    await test("T1: Public storefront pages return 200 OK", async () => {
      const paths = [
        "/",
        "/shop",
        "/kids",
        "/kids?gender=boy",
        "/kids?gender=girl",
        "/women",
        "/six-yards",
        "/men",
        "/new-arrivals",
        "/lookbook",
        "/my-story",
        "/contact",
        "/faq",
        "/checkout",
        "/privacy",
        "/terms",
        "/shipping",
        "/refund-policy",
        "/shop?category=girls-wear",
        "/shop?category=boys-wear",
        "/shop?category=muslin-essentials",
        "/account",
        "/reviews",
        "/cart",
        "/admin/login",
      ];
      for (const p of paths) {
        const res = await fetch(`${BASE_URL}${p}`);
        if (res.status !== 200) {
          throw new Error(`${p} returned ${res.status}`);
        }
        if (p === "/") {
          const html = await res.text();
          const cssMatches = [...html.matchAll(/href="(\/_next\/static\/[^"]+\.css[^"]*)"/g)].map(
            (m) => m[1]
          );
          assert.ok(cssMatches.length > 0, "Homepage should include compiled CSS chunk");
          let cssText = "";
          for (const cssHref of cssMatches) {
            const cssRes = await fetch(`${BASE_URL}${cssHref}`);
            if (cssRes.status !== 200) {
              throw new Error(`CSS ${cssHref} returned ${cssRes.status}: ${await cssRes.text()}`);
            }
            cssText += await cssRes.text();
          }
          assert.ok(
            cssText.includes("--olive") &&
              (process.env.E2E_WEBPACK === "1" || cssText.includes("grid-cols-1")),
            `Compiled CSS should contain design tokens${process.env.E2E_WEBPACK === "1" ? "" : " and Tailwind utility classes"} (checked ${cssMatches.join(", ")})`
          );
        }
      }
    });

    await test("T2: DB API returns 6 categories and 117 seeded products", async () => {
      const res = await fetch(`${BASE_URL}/api/products`);
      assert.strictEqual(res.status, 200);
      const data = await res.json();
      assert.strictEqual(data.categories.length, 6);
      assert.ok(data.products.length >= 117);
    });

    await test("T3: User registration with Email OTP, no OTP leak & duplicate rejection", async () => {
      const otpRes = await fetch(`${BASE_URL}/api/auth/register-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "E2E Test User",
          email: testEmail,
          phone: "+91 90000 00000",
        }),
      });
      const otpData = await otpRes.json();
      assert.strictEqual(otpData.devOtp, undefined, "OTP must never be returned in API response");

      // Insert a known test OTP hash in DB for E2E verification without API leak
      const testOtp = "654321";
      const testOtpHash = createHash("sha256").update(testOtp).digest("hex");
      await prisma.registrationOtp.updateMany({
        where: { email: testEmail, used: false },
        data: { used: true },
      });
      await prisma.registrationOtp.create({
        data: {
          email: testEmail,
          phone: "+91 90000 00000",
          channel: "email",
          otpHash: testOtpHash,
          expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        },
      });

      const res = await fetch(`${BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "E2E Test User",
          email: testEmail,
          phone: "+91 90000 00000",
          password: testPassword,
          otp: testOtp,
        }),
      });
      assert.strictEqual(res.status, 201);
      const data = await res.json();
      assert.strictEqual(data.user.email, testEmail);
      customerCookie = extractCookie(res) || "";
      assert.ok(customerCookie, "Session cookie should be set");

      // Duplicate email should return 409
      const dup = await fetch(`${BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Duplicate",
          email: testEmail,
          password: testPassword,
          otp: testOtp,
        }),
      });
      assert.strictEqual(dup.status, 409);
    });

    await test("T4: Password login, wrong-password rejection & profile update", async () => {
      const bad = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: testEmail, password: "WrongPassword" }),
      });
      assert.strictEqual(bad.status, 401);

      const good = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      assert.strictEqual(good.status, 200);
      customerCookie = extractCookie(good) || customerCookie;

      const patch = await fetch(`${BASE_URL}/api/auth/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Cookie: customerCookie,
        },
        body: JSON.stringify({
          name: "E2E Updated User",
          phone: "+91 98888 88888",
        }),
      });
      assert.strictEqual(patch.status, 200);
      const updated = await patch.json();
      assert.strictEqual(updated.user.name, "E2E Updated User");
    });

    await test("T5: Saved address & wishlist DB persistence", async () => {
      const addAddr = await fetch(`${BASE_URL}/api/account/addresses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: customerCookie,
        },
        body: JSON.stringify({
          label: "Home",
          fullName: "E2E Updated User",
          phone: "+91 98888 88888",
          line1: "123 Silk Loom Street",
          city: "Chennai",
          state: "Tamil Nadu",
          postalCode: "600001",
          country: "India",
        }),
      });
      assert.strictEqual(addAddr.status, 201);
      const addrData = await addAddr.json();
      createdAddressId = addrData.address.id;

      const wish = await fetch(`${BASE_URL}/api/account/wishlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: customerCookie,
        },
        body: JSON.stringify({ productId: "clt-boy-charcoal-star-shirt" }),
      });
      assert.strictEqual(wish.status, 200);
      const wishData = await wish.json();
      assert.strictEqual(wishData.wishlisted, true);

      const delAddr = await fetch(
        `${BASE_URL}/api/account/addresses?id=${createdAddressId}`,
        {
          method: "DELETE",
          headers: { Cookie: customerCookie },
        }
      );
      assert.strictEqual(delAddr.status, 200);
    });

    await test("T6: Account-gated review submission", async () => {
      const unauth = await fetch(`${BASE_URL}/api/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quote: "Should be rejected", rating: 5 }),
      });
      assert.strictEqual(unauth.status, 401);

      const auth = await fetch(`${BASE_URL}/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: customerCookie,
        },
        body: JSON.stringify({
          quote: "Automated E2E test review: wonderful handloom quality!",
          rating: 5,
        }),
      });
      assert.strictEqual(auth.status, 201);
      const revData = await auth.json();
      assert.strictEqual(revData.review.author, "E2E Updated User");
    });

    await test("T7: Admin role protection rejects unauthenticated & customer users", async () => {
      const noAuth = await fetch(`${BASE_URL}/api/admin/products`);
      assert.strictEqual(noAuth.status, 401);

      const asCustomer = await fetch(`${BASE_URL}/api/admin/products`, {
        headers: { Cookie: customerCookie },
      });
      assert.strictEqual(asCustomer.status, 403);

      const adminPageRedirect = await fetch(`${BASE_URL}/admin`, {
        redirect: "manual",
      });
      assert.strictEqual(adminPageRedirect.status, 307);
    });

    await test("T8: Admin login & full Product Create -> Update -> Delete CRUD", async () => {
      const adminEmail =
        process.env.ADMIN_EMAIL || "admin@srishindhujadesignstudio.com";
      const adminPassword = process.env.ADMIN_PASSWORD || "Admin@Studio2026";

      const login = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
      });
      assert.strictEqual(login.status, 200);
      const loginData = await login.json();
      assert.strictEqual(loginData.user.role, "ADMIN");
      adminCookie = extractCookie(login) || "";
      assert.ok(adminCookie);

      // Create with Offer
      const createRes = await fetch(`${BASE_URL}/api/admin/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: adminCookie,
        },
        body: JSON.stringify({
          name: "E2E Handloom Test Chudithar",
          category: "Girls Wear",
          subcategory: "Cotton",
          basePrice: 2000,
          discount: 20,
          discountType: "percent",
          badge: "Festive Offer",
          sizes: ["2-3yr", "4-5yr"],
          colorName: "Olive",
          colorHex: "#5A6B4D",
          stockPerSize: 7,
        }),
      });
      assert.strictEqual(createRes.status, 201);
      const created = await createRes.json();
      createdProductId = created.product.id;
      assert.strictEqual(created.product.basePrice, 2000);
      assert.strictEqual(created.product.discount, 20);

      // Verify visible in public API
      const pubRes = await fetch(`${BASE_URL}/api/products`);
      const pubData = await pubRes.json();
      assert.ok(
        pubData.products.some((p) => p.id === createdProductId && p.discount === 20),
        "Admin-created product and offer should be visible on storefront API"
      );

      // Update
      const updateRes = await fetch(
        `${BASE_URL}/api/admin/products/${createdProductId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: adminCookie,
          },
          body: JSON.stringify({
            name: "E2E Handloom Test Chudithar Updated",
            basePrice: 1999,
            stockPerSize: 10,
          }),
        }
      );
      assert.strictEqual(updateRes.status, 200);
      const updated = await updateRes.json();
      assert.strictEqual(updated.product.basePrice, 1999);

      // Delete
      const delRes = await fetch(
        `${BASE_URL}/api/admin/products/${createdProductId}`,
        {
          method: "DELETE",
          headers: { Cookie: adminCookie },
        }
      );
      assert.strictEqual(delRes.status, 200);
      createdProductId = "";
    });

    await test("T9: Password reset flow (no token leak) & login with new password", async () => {
      const reqReset = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: testEmail }),
      });
      assert.strictEqual(reqReset.status, 200);
      const resetData = await reqReset.json();
      assert.strictEqual(resetData.resetCode, undefined, "Reset code must never be returned in API response");

      // Create known test reset token in DB for E2E verification
      const user = await prisma.user.findUniqueOrThrow({ where: { email: testEmail } });
      const testResetCode = "E2ERESET";
      const testTokenHash = createHash("sha256").update(testResetCode).digest("hex");
      await prisma.passwordResetToken.updateMany({
        where: { userId: user.id, used: false },
        data: { used: true },
      });
      await prisma.passwordResetToken.create({
        data: {
          token: testTokenHash,
          userId: user.id,
          expiresAt: new Date(Date.now() + 15 * 60 * 1000),
        },
      });

      const newPass = "NewSecretPass456!";
      const confirm = await fetch(`${BASE_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: testEmail,
          code: testResetCode,
          newPassword: newPass,
        }),
      });
      assert.strictEqual(confirm.status, 200);

      const loginNew = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: testEmail, password: newPass }),
      });
      assert.strictEqual(loginNew.status, 200);
      customerCookie = extractCookie(loginNew) || customerCookie;
    });

    await test("T10: Order placement, tracking lookup, Admin Users & Admin Order update", async () => {
      const orderRes = await fetch(`${BASE_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: customerCookie,
        },
        body: JSON.stringify({
          customerName: "E2E Updated User",
          customerEmail: testEmail,
          customerPhone: "+91 98888 88888",
          addressLine: "123 Silk Loom Street",
          city: "Chennai",
          country: "India",
          paymentMethod: "razorpay",
          items: [
            {
              productId: "clt-boy-charcoal-star-shirt",
              size: "2-3yr",
              color: "Charcoal",
              quantity: 2,
            },
          ],
        }),
      });
      assert.strictEqual(orderRes.status, 201);
      const orderData = await orderRes.json();
      createdOrderId = orderData.order.id;
      const orderNumber = orderData.order.orderNumber;
      assert.ok(orderNumber.startsWith("SDS-"));

      // Admin views registered users
      const usersRes = await fetch(`${BASE_URL}/api/admin/users`, {
        headers: { Cookie: adminCookie },
      });
      assert.strictEqual(usersRes.status, 200);
      const usersData = await usersRes.json();
      assert.ok(usersData.users.some((u) => u.email === testEmail));

      // Admin updates order status & tracking ID
      const patchOrd = await fetch(
        `${BASE_URL}/api/admin/orders/${createdOrderId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Cookie: adminCookie,
          },
          body: JSON.stringify({
            orderStatus: "SHIPPED",
            trackingNumber: "TRK-998877",
          }),
        }
      );
      assert.strictEqual(patchOrd.status, 200);

      // Customer tracks order by orderNumber + email (PII-minimized)
      const trackRes = await fetch(
        `${BASE_URL}/api/orders?orderNumber=${orderNumber}&email=${encodeURIComponent(testEmail)}`
      );
      assert.strictEqual(trackRes.status, 200);
      const trackData = await trackRes.json();
      assert.strictEqual(trackData.orders[0].orderStatus, "SHIPPED");
      assert.strictEqual(trackData.orders[0].trackingNumber, "TRK-998877");
      assert.strictEqual(trackData.orders[0].addressLine, undefined);
      assert.strictEqual(trackData.orders[0].customerPhone, undefined);
    });

    await test("T11: Security headers, CSRF origin guard & unsafe image URL rejection", async () => {
      const homeRes = await fetch(`${BASE_URL}/`);
      assert.strictEqual(homeRes.headers.get("x-frame-options"), "DENY");
      assert.strictEqual(
        homeRes.headers.get("x-content-type-options"),
        "nosniff"
      );

      const csrfRes = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evil.example",
        },
        body: JSON.stringify({ email: testEmail, password: "x" }),
      });
      assert.strictEqual(csrfRes.status, 403);

      const badImgRes = await fetch(`${BASE_URL}/api/admin/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: adminCookie,
        },
        body: JSON.stringify({
          name: "Unsafe Image Test",
          category: "Girls Wear",
          basePrice: 1200,
          images: ["javascript:alert(1)"],
        }),
      });
      assert.strictEqual(badImgRes.status, 400);
    });

    await test("T12: Payment ownership guard & Admin upload auth guard", async () => {
      const unauthPayRes = await fetch(
        `${BASE_URL}/api/payments/razorpay/create-order`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: createdOrderId }),
        }
      );
      assert.strictEqual(unauthPayRes.status, 403);

      const unauthUploadRes = await fetch(`${BASE_URL}/api/admin/upload`, {
        method: "POST",
      });
      assert.strictEqual(unauthUploadRes.status, 401);

      const custUploadRes = await fetch(`${BASE_URL}/api/admin/upload`, {
        method: "POST",
        headers: { Cookie: customerCookie },
      });
      assert.strictEqual(custUploadRes.status, 403);
    });
  } finally {
    // Cleanup test DB records
    if (createdOrderId) {
      await prisma.order.deleteMany({ where: { id: createdOrderId } });
    }
    if (createdProductId) {
      await prisma.product.deleteMany({ where: { id: createdProductId } });
    }
    const testUser = await prisma.user.findUnique({
      where: { email: testEmail },
    });
    if (testUser) {
      await prisma.review.deleteMany({ where: { userId: testUser.id } });
      await prisma.user.delete({ where: { id: testUser.id } });
    }
    await prisma.$disconnect();
    server.kill();
    if (results.length === 0 && serverLog.trim()) {
      console.error("\n--- Server Output ---\n" + serverLog.slice(-3000));
    }
  }

  const passed = results.filter((r) => r.status === "PASS").length;
  const failed = results.filter((r) => r.status === "FAIL").length;
  console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
