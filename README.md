# Sebastián Farias: portfolio and web development services

Portfolio and freelance site built with React + Vite. English/Spanish, light/dark mode, background music.

Live: https://sae-portfolio.pages.dev

## Run it

```
npm install
npm run dev        # http://localhost:5173
```

- `npm run watch`: rebuilds into `dist/` on every save (use with VS Code Live Server's "Go Live")
- `npm test`: checks the quote form rules
- `npm run deploy`: builds and publishes to Cloudflare Pages

All text (both languages), prices, projects, contact info, the resume link and the music link live in `src/data.js`.

## Quote form email

The form posts to `functions/api/quote.js`, a Cloudflare Pages Function that emails the request through [Resend](https://resend.com) (free plan). One-time setup:

1. Create a Resend account with the address in `TO` at the top of that file. Without a verified domain, Resend only delivers to the account's own address.
2. Create an API key with "Sending access" only.
3. Store it as a secret: `npx wrangler pages secret put RESEND_API_KEY --project-name sae-portfolio`
4. The Turnstile widget (Managed mode) covers `sae-portfolio.pages.dev`. Its public site key is `TURNSTILE_SITE_KEY` in `src/data.js`. For a custom domain, add the hostname to the widget in the Cloudflare dashboard.
5. Store the widget's secret key: `npx wrangler pages secret put TURNSTILE_SECRET_KEY --project-name sae-portfolio`
6. Deploy, then send yourself a test request.

Until both secrets are set, the form says the request was not sent and offers WhatsApp and email.

To test locally, put `RESEND_API_KEY=...` and Cloudflare's test secret `TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA` in `.dev.vars` (ignored by git). Build with `VITE_TURNSTILE_SITE_KEY=1x00000000000000000000AA`, then run `npx wrangler pages dev dist`. `npm run dev` does not run the function.
