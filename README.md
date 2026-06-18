# Naol Bayisa Portfolio

Single-page portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Theme: Global Tech Dark

- Background: Slate Black (#0B0F19)
- Surfaces: Deep Slate (#1E293B)
- Primary Accent: Cyber Electric Blue (#2563EB)
- Secondary Accent: Trade Brass (#D97706)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Contact Email Backend

The contact form posts to `/api/contact` and sends mail through SMTP.

Set these environment variables before running the app:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=naolbayisa534@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM_EMAIL=naolbayisa534@gmail.com
CONTACT_TO_EMAIL=naolbayisa534@gmail.com
```

For Gmail, use an app password rather than your normal login password.

## Security

Security headers are configured in `next.config.ts`. Run dependency audit:

```bash
npm audit
```

## Deploy

### Vercel (recommended)

1. Push to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Framework preset: Next.js (auto-detected)
4. Deploy — CD triggers on every push to `main`

### Netlify

1. Import from Git at [netlify.com](https://netlify.com)
2. Build command: `npm run build`
3. Use `@netlify/plugin-nextjs` for Next.js runtime

## Post-Deploy Checklist

- [ ] Anchor links scroll correctly on mobile and desktop
- [ ] Resume PDF downloads from `/resume.pdf`
- [ ] Security headers: `curl -I https://your-domain`
- [ ] Global Trade Desk row selection works
- [ ] Security Audit panel toggles and lists measures
- [ ] External links use `rel="noopener noreferrer"`
