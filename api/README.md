# Quickscan MariaDB API

The website is static, so it sends completed assessments to this separate API. Users can create an account or sign in before saving. Passwords are stored as salted scrypt hashes. Account registration is open and rate-limited; email addresses are not verified. The configured administrator is created from environment variables on first startup. Keep secrets in environment variables or the ignored local `.env`, never in the website or a commit.

## What is stored

- `quickscans`: HORA reference, process name, submitter email, timestamp.
- `quickscan_answers`: one row for each of the 11 graph topics.
- `quickscan_topics`: canonical safety-area and theme labels.
- `quickscan_form`: a SQL view with the same columns as the supplied spreadsheet form.

The graph maps chance rings to `1 = zelden`, `2 = soms`, `3 = vaak`, and consequence colors to `1 = groen`, `2 = oranje`, `3 = rood`. A save is accepted only with all 11 topics and values from 1 to 3.

When no API URL is configured, GitHub Pages saves completed scans in the current browser's local storage instead. Those scans do not sync to other devices and are not visible in MariaDB or phpMyAdmin; use the PDF export to keep a separate copy.

## Deploy on Railway

1. Create a Railway project and add a managed MySQL service.
2. Add a Node.js service from this repository and set its root directory to `/api`. Railway runs `npm start`; the API creates/updates its tables and form view at startup.
3. Add these variables to the API service. Reference the MySQL service's variables in Railway rather than copying credentials into source files:
   - `MYSQLHOST`, `MYSQLPORT`, `MYSQLUSER`, `MYSQLPASSWORD`, `MYSQLDATABASE`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD` (at least 12 characters)
   - `JWT_SECRET` (at least 32 random bytes)
   - `FRONTEND_ORIGIN=https://ibrahim54245.github.io`
4. Generate a public Railway domain for the API service. Set that URL in `window.QUICKSCAN_API_BASE_URL` in the root `api-config.js`, then deploy the website to GitHub Pages.
5. Sign in with the configured admin email and password, or create an account, before saving a completed graph. The session token is held only in the current browser tab and expires after two hours. There is no public read endpoint.

Generate a secret locally with Node.js, without sharing it:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

## Query the spreadsheet-shaped data

Run this in Railway's MySQL query console:

```sql
SELECT
  quickscan_id,
  `HORA-referentie`,
  Procesnaam,
  Veiligheidsgebied,
  Veiligheidsthema,
  Kans,
  Gevolg,
  aangemaakt_op
FROM quickscan_form
ORDER BY quickscan_id, Veiligheidsgebied, Veiligheidsthema;
```

## Local API development

Start MySQL in XAMPP, then create a database and a dedicated API user in phpMyAdmin (replace the example password with a strong random one):

```sql
CREATE DATABASE quickscan
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
CREATE USER 'quickscan_api'@'localhost' IDENTIFIED BY 'replace-with-a-strong-password';
CREATE USER 'quickscan_api'@'127.0.0.1' IDENTIFIED BY 'replace-with-a-strong-password';
GRANT ALL PRIVILEGES ON quickscan.* TO 'quickscan_api'@'localhost';
GRANT ALL PRIVILEGES ON quickscan.* TO 'quickscan_api'@'127.0.0.1';
```

Copy `.env.example` to `.env` and set `MYSQLHOST=127.0.0.1`, `MYSQLPORT=3306`, `MYSQLUSER=quickscan_api`, `MYSQLDATABASE=quickscan`, and the matching `MYSQLPASSWORD`. Also set a local `ADMIN_EMAIL`, an `ADMIN_PASSWORD` of at least 12 characters, `JWT_SECRET` of at least 32 random bytes, and `FRONTEND_ORIGIN=http://127.0.0.1:5500`.

The website automatically uses `http://127.0.0.1:3000` when opened from `localhost` or `127.0.0.1`. For the published website, configure its public API URL as described above; a localhost API is only reachable on your own computer.

The API creates the tables and spreadsheet-shaped view when it starts. Run:

```powershell
npm install
npm test
npm start
```
