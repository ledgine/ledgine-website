# Ledgine website

Source for [ledgine.app](https://ledgine.app), the public site for Ledgine.

Astro static site, hosted on Cloudflare Pages. A push to `main` runs `.github/workflows/deploy.yml`, which builds `dist/` and publishes it to the `ledgine-website` Pages project using the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.

    npm install
    npm run dev
    npm run build

The wordmark is original artwork (`src/components/Wordmark.astro`, `public/wordmark.svg`). Module copy lives in `src/data/modules.js`.
