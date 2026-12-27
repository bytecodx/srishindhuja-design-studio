# Deployment Handover Guide — Srishindhuja Design Studio (₹0/Month Stack)

This guide covers deploying **Srishindhuja Design Studio** on **Netlify Free**, **Supabase Free** (Postgres + Storage), **Upstash Free** (Redis), **Resend Free** (Email), and **Razorpay**.

> **Do not publish to Production until:**
> 1. All automated & Deploy Preview tests pass.
> 2. `[PLACEHOLDER — CLIENT TO CONFIRM]` sections in [src/app/refund-policy/page.tsx](file:///src/app/refund-policy/page.tsx) are replaced with the client's real policy.
> 3. Your Resend domain is verified (`SPF`, `DKIM`, `DMARC`).
> 4. You explicitly approve going live.

---

## 1. Environment Variables (Netlify)

Configure in **Netlify → Site configuration → Environment variables**.  
Never commit real secrets to Git. Keep **Deploy Previews (Testing)** and **Production (Live)** strictly separated using Netlify's scope settings.

| Variable | Where to Get It | Netlify Scope | Notes |
| --- | --- | --- | --- |
| `DATABASE_URL` | Supabase → Project Settings → Database → **Transaction pooler** (port `6543`, append `?pgbouncer=true`) | Deploy Previews (staging DB) / Production (live DB) | Serverless runtime connection |
| `DIRECT_URL` | Supabase → Project Settings → Database → **Session pooler** (port `5432`) | Deploy Previews (staging DB) / Production (live DB) | Migrations & `pg_dump` backups |
| `AUTH_SECRET` | `openssl rand -base64 48` (min 32 chars) | Deploy Previews & Production (different secrets) | Signs `sds_session` & `orderAccessToken` |
| `ADMIN_EMAIL` | Studio admin email | Deploy Previews & Production | Used by `prisma/seed.ts` |
| `ADMIN_PASSWORD` | Strong unique password (min 16 chars) | Deploy Previews & Production (different passwords) | Used by `prisma/seed.ts` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL | Deploy Previews (staging) / Production (live) | Restricts CSP `img-src` & `next/image` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API → `service_role` key | Deploy Previews (staging) / Production (live) | **Server-only**; never prefix with `NEXT_PUBLIC_` |
| `SUPABASE_STORAGE_BUCKET` | Supabase → Storage → public bucket `product-images` | Deploy Previews & Production | Defaults to `product-images` |
| `UPSTASH_REDIS_REST_URL` | Upstash Console → Redis DB → REST URL | Deploy Previews / Production (separate DBs) | Distributed rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Console → Redis DB → REST Token | Deploy Previews / Production | Auth/OTP fail closed (`429`) if unreachable |
| `RAZORPAY_KEY_ID` | Razorpay Dashboard → Account & Settings → API Keys | Deploy Previews (`rzp_test_...`) / Production (`rzp_live_...`) | Keep Test keys on Deploy Previews |
| `RAZORPAY_KEY_SECRET` | Razorpay Dashboard → API Keys | Deploy Previews (Test) / Production (Live) | Server-side order creation & signature check |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay Dashboard → Webhooks → Secret | Deploy Previews (Test) / Production (Live) | Verifies `x-razorpay-signature` |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Same as `RAZORPAY_KEY_ID` | Deploy Previews (Test) / Production (Live) | Exposed to Razorpay Checkout modal |
| `RESEND_API_KEY` | Resend Dashboard → API Keys | Deploy Previews & Production | Sends OTP, password reset & order invoices |
| `EMAIL_FROM` | Verified sender on Resend, e.g. `Srishindhuja Design Studio <orders@srishindhujadesignstudio.com>` | Deploy Previews & Production | Must match verified Resend domain |

---

## 2. Netlify Configuration & Function Regions

- [netlify.toml](file:///netlify.toml) sets:
  - `command = "npm run build"` (`prisma generate && next build`)
  - `publish = ".next"`
  - `NODE_VERSION = "20"`
  - `external_node_modules = ["sharp"]` (preserves native `sharp` binaries on Lambda)
  - `@netlify/plugin-nextjs`
- **Function Region:** On **Netlify Free**, custom function regions are not configurable and functions default to `cmh` (US East, Ohio). `ap-south-1` (Mumbai) is not available on Netlify Functions; on paid plans, **`ap-southeast-1` (Singapore)** is the closest region to Mumbai.
- **Trusted Client IP:** Rate limiting uses Netlify's `x-nf-client-connection-ip` header so visitors cannot spoof `x-forwarded-for`.

---

## 3. Supabase Setup (Postgres + Storage)

1. Create **two** Supabase Free projects (one for **Staging / Deploy Previews**, one for **Production**).
2. In each project, create the Storage bucket:
   - **Storage → New bucket** → Name: **`product-images`** → **Public bucket: ON**.
   - Writes occur only server-side via `SUPABASE_SERVICE_ROLE_KEY`; only the public URL is saved in `Product.imagesJson`.
3. Apply migrations and seed each database:
   ```bash
   npx prisma migrate deploy
   npx tsx prisma/seed.ts
   ```
   Running `npx tsx prisma/seed.ts` twice is idempotent and creates no duplicates.

---

## 4. Domain, Resend DNS & Razorpay Webhook

1. **Custom Domain (Netlify):** Add `srishindhujadesignstudio.com` and `www.srishindhujadesignstudio.com` in **Netlify → Domain management** and update your DNS records as instructed.
2. **Resend DNS:** Add `srishindhujadesignstudio.com` in **Resend → Domains**, add the **SPF**, **DKIM**, and **DMARC** records to your DNS, and wait for **Verified** status.
3. **Razorpay Webhooks:**
   - Deploy Preview (Test Mode): `https://<deploy-preview-url>/api/payments/webhook`
   - Production (Live Mode): `https://srishindhujadesignstudio.com/api/payments/webhook`
   - Events: **`payment.captured`** and **`order.paid`**
   - Save the webhook secret into `RAZORPAY_WEBHOOK_SECRET`.

---

## 5. Weekly Backups & Usage Monitoring

- **Weekly Manual DB Backup:** Run [scripts/backup-db.sh](file:///scripts/backup-db.sh) with `DIRECT_URL` set:
  ```bash
  DIRECT_URL="postgresql://..." ./scripts/backup-db.sh
  ```
  Backups are written to `$HOME/srishindhuja-backups/` (outside the repo, and `*.dump` / `*.sql` are ignored by `.gitignore`).  
  **Important:** Database backups do **not** include Supabase Storage image files—back up the `product-images` bucket separately if needed.
- **Deploy Previews:** Use branch Deploy Previews for testing to avoid burning unnecessary Production builds/minutes.
- **Free-Plan Limits to Monitor (can take the shop offline if exceeded):**
  - **Netlify Free:** Monthly bandwidth (100 GB), serverless function invocations (125k), and build minutes (300/month).
  - **Supabase Free:** 500 MB database storage, 1 GB Storage, 5 GB egress, and **free projects pause after 7 days of inactivity** (keep-alive or upgrade before launch).
  - **Upstash Free:** Daily/monthly command quota & storage limit (auth/OTP endpoints fail closed with `429` if Redis is unreachable or quota-blocked).
  - **Resend Free:** 3,000 emails/month and 100 emails/day (blocks registration OTP & invoices if exceeded).

---

## 6. Deploy Preview Test Checklist

Before approving Production, test these on a **Netlify Deploy Preview** with Razorpay **Test Mode** keys:
- [ ] **Registration OTP:** Request email OTP on `/account`, confirm email arrives via Resend, confirm API response never contains the OTP, and complete signup.
- [ ] **Password Reset:** Request reset code on `/account`, confirm email arrives, reset password, and sign in.
- [ ] **Admin Image Upload:** Sign in at `/admin/login`, upload a `< 4 MB` image, confirm it saves to Supabase Storage (`product-images`), displays on `/product/[id]`, and persists across a redeploy.
- [ ] **Checkout & Shipping:** Verify `₹48` (Tamil Nadu), `₹98` (rest of India), `₹1,499` (international).
- [ ] **Payment Verify, Stock Reduction & Repeated Webhook:** Complete a Razorpay test checkout; verify order becomes `PAID` + `CONFIRMED`, stock decrements once, invoice email arrives, and re-sending the webhook from Razorpay Dashboard does not double-deduct stock.

---

## 7. Rollback Steps

1. **App Rollback (Netlify):** Open **Netlify → Deploys**, select the last healthy deploy, and click **Publish deploy**.
2. **Pause Live Payments:** In Razorpay Dashboard, disable the Live webhook or switch `RAZORPAY_*` env vars back to Test keys and trigger a redeploy.
3. **Database Rollback:** Restore from your latest `pg_dump` backup (`pg_restore`) or Supabase backups—never run destructive SQL on Production without a verified backup.
