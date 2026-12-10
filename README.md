# RJ Civil Contractor & Interior Designer

React + Vite + TypeScript business website for civil contracting and interior design.

## Development

```powershell
npm install
npm run dev
```

## Validation

```powershell
npm run build
npm test
npm run lint
npm run format
```

## Lead submission

Set `VITE_LEAD_ENDPOINT` to an HTTPS POST endpoint that accepts JSON and returns a successful response only after receipt. Copy `.env.example` to `.env.local` for local development.

The form will not claim success without a confirmed server response. With no endpoint configured, it clearly reports that the enquiry was not sent and offers available WhatsApp or call alternatives.

## Business information

Contact information and service areas are intentionally empty in `src/data/business.ts`. No phone, WhatsApp, email, address, service area, testimonial, rating, experience, certification or project count has been invented.

## Pricing

The estimator in `src/lib/estimate.ts` uses development sample rates only. `verified` is false. Update it to true only after owner-approved rates are supplied and replace the sample rates.

Projects in `src/data/projects.ts` are visibly labelled as SAMPLE projects and must not be presented as real customer work in production.

## Sub-path deployment

The Vite base is `./`, which supports relative asset paths for sub-directory hosting. When deploying behind a sub-path, serve the `dist` directory at that URL and keep a valid SPA fallback.

Examples:

- Netlify: `public/_redirects` rewrites unknown routes to `index.html`.
- Apache: configure the SPA fallback to serve `dist/index.html` for unknown routes.
- Vercel/Cloudflare Pages: configure the platform's SPA rewrite to `/index.html`.

Build and deploy:

```powershell
npm run build
```
