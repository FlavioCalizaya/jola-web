# Deploy JOLA School on cPanel (Node.js / Passenger)

This guide deploys the Next.js app on a **subdomain** of `jolaschool.org` using the
cPanel feature **Setup Node.js App** (Phusion Passenger). The WordPress site on the
root domain stays untouched.

> **Why a subdomain and not `jolaschool.edu.bo`?**
> This cPanel plan (`Bana-Starter-Deluxe-SSD`) allows **0 addon domains**, so a
> second top-level domain cannot be hosted here. Subdomains are unlimited. Validate
> on `nuevo.jolaschool.org` first. If `.edu.bo` is required at launch, run the app
> on a VPS (or keep the `jolaschool.org` subdomain).

## Facts verified on the account

| Item | Value |
| --- | --- |
| cPanel | `https://jolaschool.org:2083` |
| cPanel user / home | `uubimuuf` / `/home/uubimuuf` |
| Shared IP | `75.102.22.57` |
| Node.js | **20.20.2** available (default 10.24.1 — select 20) |
| Node/Passenger apps | Unlimited |
| Addon domains | **0 allowed** |
| Subdomains | Unlimited |
| Databases | Unlimited, MariaDB **11.4.13** |
| Disk | 10 GB total, ~8.5 GB free |
| RAM / I/O | 2 GB / 2 MB/s, 1024 IOPS, 20 entry processes |
| Email sending | ~400 messages/hour |
| Email | `admisiones@jolaschool.org` created (1 GB quota), IMAP/SMTP verified |

## Requirements

- **Node.js >= 20.9** (Next.js 16 refuses to run on older versions).
- **MySQL 5.7+ / MariaDB 10.3+** (Prisma `mysql` provider).
- A subdomain, recommended: `nuevo.jolaschool.org`.

## Step 1 – Create the subdomain

cPanel → **Domains** → *Create A New Domain* → `nuevo.jolaschool.org`.
Leave the document root as proposed (e.g. `/home/uubimuuf/nuevo.jolaschool.org`);
cPanel's Node.js app will attach Passenger to it automatically.

> `jolaschool.edu.bo` is currently NXDOMAIN and has no A record. Do not point the
> subdomain at it unless the domain is registered and delegated first.

## Step 2 – Create the database and user

cPanel → **Manage My Databases**:

1. *Create New Database*: `jola` → real name `uubimuuf_jola`.
2. *Add New User*: e.g. `jolaapp` with a long password → `uubimuuf_jolaapp`.
3. Add the user to the database with **ALL PRIVILEGES**.

Connection string:

```ini
DATABASE_URL="mysql://uubimuuf_jolaapp:URL_ENCODED_PASSWORD@127.0.0.1:3306/uubimuuf_jola"
```

URL-encode special characters in the password (`@` → `%40`, `#` → `%23`, ...).

## Step 3 – Upload the code

Build the upload package locally (excludes `node_modules`, `.next`, `.git`):

```powershell
powershell -File deploy/cpanel/package.ps1
```

Upload `deploy/cpanel/jola-school-cpanel.zip` with **File Manager** → *Upload*,
then *Extract* into `/home/uubimuuf/jola-app`.

Do **not** upload `node_modules` or `.next` from Windows: `sharp`,
`@next/swc-*` and Prisma engines are platform-specific. Dependencies must be
installed on the Linux server.

## Step 4 – Create the Node.js application

cPanel → **Software** → **Setup Node.js App** → *Create Application*:

| Field | Value |
| --- | --- |
| Node.js version | **20.20.2** (or the highest 20.x/22.x offered) |
| Application mode | `Production` |
| Application root | `jola-app` |
| Application URL | `nuevo.jolaschool.org` |
| Application startup file | `server.js` |

Save. cPanel creates the `.htaccess`/Passenger wiring; `server.js` already exists
at the repo root (it starts Next.js on `process.env.PORT`).

Then install dependencies **including devDependencies** (needed by `next build`).
Passenger sets `NODE_ENV=production`, and plain `npm install` would skip them:

Use cPanel → **Terminal**:

```bash
cd ~/jola-app
npm ci --include=dev
```

## Step 5 – Environment variables

Add them in *Setup Node.js App* → your app → **Environment variables**, or create
`~/jola-app/.env` based on `.env.example`. Minimum for production:

```ini
DATABASE_URL="mysql://uubimuuf_jolaapp:...@127.0.0.1:3306/uubimuuf_jola"
ADMIN_SESSION_SECRET="..."          # long random string, different from local
NEXT_PUBLIC_SITE_URL="https://nuevo.jolaschool.org"

# Contact details shown on the site (real values)
NEXT_PUBLIC_CONTACT_PHONE="+591 75472182"
NEXT_PUBLIC_CONTACT_EMAIL="infojola@jolaschool.org"
NEXT_PUBLIC_ADMISSIONS_EMAIL="admisiones@jolaschool.org"
NEXT_PUBLIC_WHATSAPP_NUMBER="59175472182"
NEXT_PUBLIC_CONTACT_ADDRESS_LINE="Calle Santiaguilla casi Cuba, Tiquipaya, Cochabamba, Bolivia"
NEXT_PUBLIC_MAP_URL="https://www.google.com/maps/search/?api=1&query=-17.350246,-66.213632"
NEXT_PUBLIC_MAP_LAT="-17.350246"
NEXT_PUBLIC_MAP_LNG="-66.213632"
NEXT_PUBLIC_YOUTUBE_URL="https://www.youtube.com/channel/UCi1FKFRqKMT0GKv1JBkv5Xg"
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=""

# Outgoing notifications: Gmail sender -> admissions inbox
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="465"
SMTP_USER="jola.school.web@gmail.com"
SMTP_PASS="..."                       # Gmail 16-character app password
SMTP_FROM="JOLA School <jola.school.web@gmail.com>"
ADMISSIONS_NOTIFY_EMAIL="admisiones@jolaschool.org"

# Leave WhatsApp blank until Meta credentials are real; otherwise it logs 401s.
WHATSAPP_ACCESS_TOKEN=""
WHATSAPP_PHONE_NUMBER_ID=""
WHATSAPP_TO="59175472182"
```

## Step 6 – Migrate and build

```bash
cd ~/jola-app
npx prisma migrate deploy
npm run build
npx prisma db seed        # only the first time, if you want demo data
```

`npm run build` runs `prisma generate && next build`. Then press **Restart** in
*Setup Node.js App* (Passenger also restarts on `tmp/restart.txt`).

## Step 7 – Smoke test

```bash
curl -I https://nuevo.jolaschool.org/
curl -I https://nuevo.jolaschool.org/es
curl -I https://nuevo.jolaschool.org/admin          # -> 307 to /admin/login
```

Then in the browser: submit a pre-registration, open `/admin`, log in, export
CSV / Excel / PDF, and check that the notification arrived at
`admisiones@jolaschool.org`.

## Troubleshooting

- **Build killed / 502 during build** – shared plans often cap memory at 1 GB.
  Check *Resource Usage*; retry with
  `NODE_OPTIONS=--max-old-space-size=2048 npm run build`, or build in a Linux
  environment (WSL/GitHub Actions) and upload `.next` **plus** the Linux
  `node_modules`.
- **Prisma: "Query engine binary was not found"** – `prisma generate` must run on
  the server (`npm run build` does it). If it persists, add
  `binaryTargets = ["native", "debian-openssl-3.0.x"]` to the generator block.
- **Images 500** – `sharp` must be installed on Linux (`npm ci` on the server).
- **App not starting** – check `~/logs/` and cPanel → *Errors*; the startup file
  must be `server.js` and the application root must contain `package.json`.
- **502 after inactivity** – Passenger stops idle apps; the first request warms
  up in 1–3 s.

## Email accounts (separate from the app)

`admisiones@jolaschool.org` is already created on cPanel (1 GB quota). Keep email
hosted on cPanel even if the web app later moves to a VPS.

- cPanel → **Email Deliverability** → enable **DKIM** and **SPF** for the domain.
- Add a **DMARC** record (`_dmarc` TXT):
  `v=DMARC1; p=none; rua=mailto:admisiones@jolaschool.org`.
- Webmail: `https://webmail.jolaschool.org` (IMAP 993 / SMTP 465).

The app currently sends through Gmail (`jola.school.web@gmail.com`) and delivers
to `admisiones@jolaschool.org`. To send from the cPanel mailbox instead, point
`SMTP_HOST` to `mail.jolaschool.org` and `SMTP_USER`/`SMTP_PASS` to that mailbox.

## After validation

1. Confirm forms, email, map, and admin exports on `nuevo.jolaschool.org`.
2. When ready, move the app to the final domain/VPS and update
   `NEXT_PUBLIC_SITE_URL` so canonical URLs, sitemap, and JSON-LD point there.
3. Submit the final domain to Google Search Console and request indexing.
