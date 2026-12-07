# Deploy JOLA School on cPanel (Node.js / Passenger)

This guide deploys the Next.js app on a **subdomain** of `jolaschool.org` using the
cPanel feature **Setup Node.js App** (Phusion Passenger). The WordPress site on the
root domain stays untouched.

## Facts verified on the account

| Item | Value |
| --- | --- |
| cPanel | `https://jolaschool.org:2083` |
| cPanel user / home | `uubimuuf` / `/home/uubimuuf` |
| Shared IP | `75.102.22.57` |
| Node.js support | **Yes** – *Setup Node.js App* + *Application Manager* (Passenger) |
| Python / Ruby | Also available |
| Databases | *Manage My Databases* (MySQL), phpMyAdmin, remote access |
| Existing database | `uubimuuf_wp99` (WordPress, ~21.6 MB) – do not touch |
| Email | *Email Accounts*, forwarders, deliverability, spam filters |
| Extras | Terminal, Cron Jobs, JetBackup 5, MultiPHP, SSL active |

**Still to confirm inside cPanel:**

- [ ] Node.js versions offered by *Setup Node.js App* (must include >= 20.9).
- [ ] Memory / CPU limits (`Resource Usage`, `LVE`).
- [ ] Email account quota and per-mailbox size (*Email Accounts*).

## Requirements

- **Node.js >= 20.9** (Next.js 16 refuses to run on older versions).
- **MySQL 5.7+ / MariaDB 10.3+** (Prisma `mysql` provider).
- A subdomain, recommended: `app.jolaschool.org`.

## Step 1 – Create the subdomain

cPanel → **Domains** → *Create A New Domain* → `app.jolaschool.org`.
Leave the document root as proposed (e.g. `/home/uubimuuf/app.jolaschool.org`);
cPanel's Node.js app will attach Passenger to it automatically.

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
| Node.js version | highest available **>= 20.9** (20.x / 22.x / 24.x) |
| Application mode | `Production` |
| Application root | `jola-app` |
| Application URL | `app.jolaschool.org` |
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
NEXT_PUBLIC_SITE_URL="https://app.jolaschool.org"
# SMTP (start with the current Gmail app password, switch to cPanel mail later)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="465"
SMTP_SECURE="true"
SMTP_USER="jola.school.web@gmail.com"
SMTP_PASS="..."
SMTP_TO="admisiones@jolaschool.org"
```

Keep the WhatsApp/Meta values as they are; the app degrades gracefully while the
Meta token is a placeholder.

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
curl -I https://app.jolaschool.org/
curl -I https://app.jolaschool.org/es
curl -I https://app.jolaschool.org/admin          # -> 307 to /admin/login
```

Then in the browser: submit a pre-inscription, open `/admin`, log in, export
CSV / Excel / PDF.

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

cPanel → **Email Accounts** → *Create*:

- `admisiones@jolaschool.org` – main admissions inbox.
- `no-reply@jolaschool.org` – optional sender for automated notifications.

Per-mailbox settings: quota, forward to Gmail if desired. After creating them,
add **DKIM** (cPanel → *Email Deliverability* → DKIM) and a **DMARC** record
(`_dmarc` TXT, `v=DMARC1; p=none; rua=mailto:admisiones@jolaschool.org`) to
improve deliverability. The app can then switch from Gmail SMTP to
`mail.jolaschool.org:465` using the mailbox password.
