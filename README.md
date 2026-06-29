# New Jersey High School Pickleball League Website

Polished multi-page Next.js website for the New Jersey High School Pickleball League.

## Local Development

Use pnpm with Node 18.17 or newer.

```bash
pnpm install
pnpm dev
```

## Vercel Deployment

This project is set up to deploy through Vercel from a GitHub repository.

1. Create a new GitHub repository.
2. Push this project to the repository's `main` branch.
3. In Vercel, choose **Add New Project**.
4. Import the GitHub repository.
5. Keep Vercel's detected Next.js settings.
6. Deploy.

- Build command: `pnpm build`
- Start command: `pnpm start`
- Optional environment variable: `NEXT_PUBLIC_SITE_URL=https://your-domain.com`

Set `NEXT_PUBLIC_SITE_URL` to the production domain before launch so Open Graph, `robots.txt`, and `sitemap.xml` use the final URL.

The contact form submits directly to Formspree. No backend, login, or database is required.

## Validation

```bash
pnpm check
```
