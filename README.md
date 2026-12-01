# Timeless Voice

The official site for Sander’s event hosting and voice-over services in Tuguegarao, Cagayan and Isabela. The site is built with Next.js 16.4, TypeScript, React and Tailwind CSS.

## Run locally

Use Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Before deploying changes, run:

```sh
npm run lint
npm run build
```

Use `npm run start` to serve the production build locally.

## Public launch

Production site: `https://timelessvoice.studio`.

- The main pages introduce the services and Sander, display availability, and link to the booking planner.
- Project pricing is quoted directly; the public site does not publish rates.
- Visitors prepare their booking brief on `/plan`. They can email it, copy or download it and reach Sander on Facebook or by phone. The form does not send submissions to a database or confirm bookings; Sander handles confirmation directly.
- No Supabase credentials or other database configuration are required for the public site. Admin and demo inbox code is retained, but `/admin` and `/admin/demo` are unavailable in production unless `SUPABASE_URL` is set.

## Contact

- Email: contact@timelessvoice.studio
- Mobile: 0917 771 7725
- Facebook: https://www.facebook.com/profile.php?id=61597020963887

Keep environment credentials out of Git. The private studio inbox is optional and requires full Supabase configuration and owner authentication before use.
