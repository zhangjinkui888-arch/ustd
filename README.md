# USTD Token Website

A Next.js website with the supplied USTD artwork, bilingual UI and DEX Screener market data.

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Vercel deployment

1. Extract this ZIP and upload the directory to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository.
3. Framework preset: **Next.js**. Build command: `npm run build` (auto-detected).
4. Click **Deploy**. No environment variables are needed.

## Market data

`app/api/market/route.ts` queries `https://api.dexscreener.com/token-pairs/v1/ethereum/<contract>` server-side. Only while the page is open and its tab is visible, the browser polls `/api/market` every 15 seconds. Switching to a background tab stops polling; returning triggers an immediate request. Closing the page stops polling entirely. No cron job or background price updater is configured. The most liquid eligible Ethereum pair where USTD is the base token is selected, to avoid displaying the quote token’s USD price as USTD’s price. If no priced pair is returned, the UI shows unavailable rather than inventing a price. API failures show a separate error state.

The displayed FDV and market capitalization are third-party estimates; neither is proof of liquid market depth. The token is not represented as USD-pegged or redeemable.

## Important

The project is a newly built, standalone reproduction based on the supplied token image and design direction; it is not an export of the previous hosted site's repository.

Contact email displayed in footer: ustd.officals@atomicmail.io (mailto link).


## TokenPocket buy button
The single Buy on TokenPocket button uses the TokenPocket mobile DApp browser scheme to open a Uniswap swap page with Ethereum and the specific USTD contract preselected. TokenPocket must be installed; the mobile deep link is not physically device-tested. If it cannot open, locate the token using its contract address in the wallet. No transaction is initiated by the website. A trade depends on available liquidity and routing.

## Automatic language
The site uses the visitor's primary browser language (Chinese `zh-*` -> Chinese, otherwise English). A visitor can override this with the header language button, which persists in localStorage. The document language attribute updates when the selected language changes.

## Original logo

The original image remains unchanged at `public/ustd-art.jpg`. The SVG at `public/ustd-logo.svg` embeds the original JPEG bytes in a 32×32 SVG container, preserving its aspect ratio. After deployment the public SVG URL is `https://YOUR-DOMAIN/ustd-logo.svg`. This SVG is supplied only for Etherscan submission and is not used as the website’s branding or favicon. It is not a pure vector trace, so Etherscan acceptance is subject to review.
