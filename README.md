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
4. Deploy, then send yourself a test request.

Until the key is set, the form says the request was not sent and offers WhatsApp and email.

To test locally, put `RESEND_API_KEY=...` in `.dev.vars` (ignored by git) and run `npm run build` then `npx wrangler pages dev dist`. `npm run dev` does not run the function.
