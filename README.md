# NSOL Real Estate VA Assessment Portal

A full-stack candidate assessment portal for screening real estate virtual assistants across 60 scenario-based questions in eight operational domains. The app includes timed assessment and practice modes, progress tracking, question review, candidate diagnostics, and a private hiring manager dashboard.

## Features

- Candidate intake with required name and email and optional VA designation.
- Timed, full-screen assessment with a 60-minute limit, question navigator, answer locking, a five-question forward-jump limit, in-app calculator, and interruption handling. Leaving the tab or exiting full screen discards the attempt and returns to intake.
- Practice mode with immediate answer explanations.
- Scored pass/fail results with the candidate's score, percentage, and pass mark. Ending from the assessment submits saved answers and displays the score page.
- Private `/admin` dashboard with candidate search, score previews, single and bulk submission deletion, CSV/JSON exports, assessment settings, and question bank editing and bulk replacement/reset.
- Server-side answer key and scoring; assessment data persisted in SQLite locally or Postgres when deployed to Netlify.
- NSOL BPO navy and yellow branding.

## Assessment structure

| Domain | Questions | Section benchmark |
| --- | ---: | ---: |
| Transaction Coordination & Documentation | 15 | 11/15 |
| Property Management & Tenant Operations | 10 | 7/10 |
| MLS Listing Management & Compliance | 7 | 5/7 |
| CRM Management & Lead Generation | 7 | 5/7 |
| Appointment, Calendar & Email Management | 6 | 5/6 |
| Social Media, Content & Paid Ads | 6 | 5/6 |
| Bookkeeping & Financial Admin | 5 | 4/5 |
| Website, Tech & E-commerce Ops | 4 | 3/4 |

The default overall pass threshold is 75% (45/60). Authorized admins can update the overall threshold. Combined domain checks are also included in diagnostic reports.

## Run locally (Windows)

Requirements: Windows PowerShell 5.1 or later. The local server uses Windows' built-in SQLite library and has no package installation step.

```powershell
.\start.ps1
```

This starts the loopback-only server and opens <http://127.0.0.1:4173>. To run it in the current terminal and view logs:

```powershell
.\server.ps1 -Port 4173
```

The local admin login defaults to `admin` / `admin`. Set `ADMIN_USER` and `ADMIN_PASSWORD` in the process environment before starting the server to override these local credentials. Do not use the local defaults on a publicly reachable deployment.

Local database files are written under `data/` and are excluded from Git.

## Deploy to Vercel

The Vercel build serves the static app from `public/` and routes `/api/*` to a Node.js function adapter that calls the shared Postgres API. Vercel deployment requires a Postgres database; local SQLite data does not transfer.

1. Connect this GitHub repository to a Vercel project with the repository root as the project root. The checked-in `vercel.json` selects `public/` as the output and routes `/admin` to the portal.
2. Create a Neon Postgres database (or attach a compatible Postgres integration) and set these Vercel environment variables for Production and Preview as needed:
   - `DATABASE_URL` (or `POSTGRES_URL`): pooled Postgres connection string.
   - `ADMIN_USER`: admin login name.
   - `ADMIN_PASSWORD`: unique high-entropy password of at least 16 characters.
3. Redeploy after saving environment variables. Verify `/api/health` returns `{"ok":true,"database":"postgres"}`, then sign in at `/admin`.
## Deploy to Netlify

See [DEPLOY-NETLIFY.md](DEPLOY-NETLIFY.md) for full setup instructions. In summary:

1. Create a Neon Postgres database and connect the GitHub repository to Netlify.
2. Configure `NETLIFY_DATABASE_URL`, `ADMIN_USER`, and `ADMIN_PASSWORD` in Netlify environment variables.
3. Deploy the site and open `/admin` to sign in.

Use a unique, high-entropy production admin password of at least 16 characters. Netlify admin sessions expire after eight hours. Local SQLite data and deployed Postgres data are separate.

## Project layout

```text
public/                 Candidate portal, assessment runner, admin UI, and styles
api/                    Vercel Node.js adapter for the shared API
netlify/functions/      Shared Postgres API and private assessment question bank
vercel.json             Vercel static hosting, admin rewrite, and response headers
server.ps1              Local API and static server backed by SQLite
start.ps1               Starts the local server and opens the portal
netlify.toml            Netlify build, function, redirects, and security headers
DEPLOY-NETLIFY.md       Netlify deployment setup
```

## Security and usage notes

- Candidate-facing routes do not link to the admin dashboard. Admin APIs require an authenticated admin session.
- Correct answers are not included in the public question feed.
- Timed assessments require full-screen mode. Leaving the tab or exiting full screen discards the attempt and returns to intake. Choosing **End Assessment** submits saved answers and shows the score page; unanswered questions are scored as incorrect.
- Review assessment questions and explanations against your internal policies and applicable local requirements before using results in hiring decisions.



