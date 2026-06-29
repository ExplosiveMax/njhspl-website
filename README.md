# New Jersey High School Pickleball League Website

Polished multi-page Next.js website for the New Jersey High School Pickleball League.

## Local Development

Use pnpm with Node 18.17 or newer.

```bash
pnpm install
pnpm dev
```

## GitHub Pages Deployment

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Create a new GitHub repository.
2. Push this project to the repository's `main` branch.
3. In GitHub, open the repository settings.
4. Go to **Pages**.
5. Under **Build and deployment**, set **Source** to **GitHub Actions**.
6. Push to `main` again or run the **Deploy to GitHub Pages** workflow manually.

The workflow builds a static export into `out/` and deploys it to:

```text
https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME
```

The workflow automatically sets the correct repository base path for GitHub Pages.

## Other Deployment

This app is ready for Vercel, Netlify, or any host that supports Next.js.

- Build command: `pnpm build`
- Start command: `pnpm start`
- Optional environment variable: `NEXT_PUBLIC_SITE_URL=https://your-domain.com`

Set `NEXT_PUBLIC_SITE_URL` to the production domain before launch so Open Graph, `robots.txt`, and `sitemap.xml` use the final URL.

## Validation

```bash
pnpm check
```
