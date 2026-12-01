# Connect Sander’s studio

The public website and downloadable booking briefs work without an account or a database. Visitors contact Sander directly; the public planner does not write to Supabase. The optional private inbox can connect to the project's Supabase instance when it is configured. No credentials belong in Git.

1. In your Supabase project, run `supabase/migrations/001_booking_inquiries.sql` once. This creates a private inquiry table and its indexes.
2. Create Sander's password-based user in Supabase Authentication. Copy his user UUID.
3. Set these server environment variables in `.env.local` for development and your deployment environment for production.

| Variable | Value |
| --- | --- |
| `SUPABASE_URL` | Project URL |
| `SUPABASE_PUBLISHABLE_KEY` | Project publishable key, or legacy anon key |
| `SUPABASE_SECRET_KEY` | Server secret key, or legacy service-role key |
| `SANDER_ADMIN_USER_ID` | Sander’s Auth user UUID |

4. Restart the local server or redeploy over HTTPS. Open `/admin` and sign in as Sander. The session expires after at most one hour.
5. Confirm that the private inbox opens only for the configured owner. The public planner will still use email, Facebook, phone and downloadable briefs; connecting the inbox does not enable automatic public submissions.

Only the configured owner can read or update inquiries through the app. The demo at `/admin/demo` contains fictional records and keeps edits in memory; both admin routes are unavailable in production if `SUPABASE_URL` is not set. Inbox statuses track follow-up. Sander confirms scheduling directly with the client.
