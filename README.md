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

`app/api/market/route.ts` queries `https://api.dexscreener.com/token-pairs/v1/ethereum/<contract>` server-side. Only while the page is open and its tab is visible, the browser polls `/api/market` every 15 seconds. Switching to a background tab stops polling; returning triggers an immediate request. Closing the page stops polling entirely. No cron job or background price updater is configured. The most liquid eligible Ethereum pair is selected. If no priced pair is returned, the UI shows unavailable rather than inventing a price. API failures show a separate error state.

The displayed FDV and market capitalization are third-party estimates; neither is proof of liquid market depth. The token is not represented as USD-pegged or redeemable.

## Important

The project is a newly built, standalone reproduction based on the supplied token image and design direction; it is not an export of the previous hosted site's repository.

Contact email displayed in footer: ustd.officals@atomicmail.io (mailto link).


## TokenPocket buy button
The homepage button opens the official TokenPocket website. In the wallet select Ethereum > Swap and paste the contract address. This does not guarantee a trade route or preselect a token. No transaction is initiated by the website.

## Automatic language
The site uses the visitor's primary browser language (Chinese `zh-*` -> Chinese, otherwise English). A visitor can override this with the header language button, which persists in localStorage. The document language attribute updates when the selected language changes.
