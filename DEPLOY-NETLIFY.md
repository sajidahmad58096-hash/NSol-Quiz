# Deploy the assessment

The application is configured for Netlify Functions and Neon Postgres. Publishing requires access to the Netlify and database accounts.

1. Create a Neon Postgres project and copy its pooled connection string.
2. Push this folder to a private GitHub repository and import it in Netlify.
3. Set these environment variables for Netlify Functions, then redeploy:
   - `NETLIFY_DATABASE_URL`: the Neon pooled connection string.
   - `ADMIN_USER`: hiring manager login name (defaults to `admin`).
   - `ADMIN_PASSWORD`: a unique, high-entropy password of at least 16 characters. Production will not accept the local default `admin`.
4. Open `/admin` on the deployed site and sign in. Netlify admin sessions expire after 8 hours.

The public candidate header does not link to admin. Admin endpoints require a signed, expiring session. The answer key remains server-side; timed assessment sessions cannot use the practice explanation endpoint.

For local loopback preview, `/admin` uses username `admin` and password `admin` by default. Set `ADMIN_USER` and `ADMIN_PASSWORD` before starting `server.ps1` to override them. Local SQLite and deployed Postgres data are separate.