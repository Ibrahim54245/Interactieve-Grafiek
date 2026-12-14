# Quickscan MySQL API

The GitHub Pages site is static, so it sends completed assessments to this separate API. The API accepts submissions only after the configured administrator signs in. Credentials stay in Railway environment variables; never put them in the website or commit them.

## What is stored

- `quickscans`: HORA reference, process name, submitter email, timestamp.
- `quickscan_answers`: one row for each of the 11 graph topics.
- `quickscan_topics`: canonical safety-area and theme labels.
- `quickscan_form`: a SQL view with the same columns as the supplied spreadsheet form.

The graph maps chance rings to `1 = zelden`, `2 = soms`, `3 = vaak`, and consequence colors to `1 = groen`, `2 = oranje`, `3 = rood`. A save is accepted only with all 11 topics and values from 1 to 3.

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
5. Sign in with the configured admin email and password before saving a completed graph. The session token is held only in the current browser tab and expires after two hours. There is no public registration or read endpoint.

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

Copy `.env.example` to `.env`, fill in local MySQL details and a long random `JWT_SECRET`, then run:

```powershell
npm install
npm test
npm start
```
