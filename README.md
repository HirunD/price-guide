# Nico Labs Price Guide

A one-page tool for Nico Labs sales reps. Tick what the business needs, get a rough price to say out loud, then send the lead to Hirun on WhatsApp.

Everything is in one file: `index.html`. No build step, no backend.

## Put it online (GitHub Pages)

1. Create a new repository on GitHub. It can be public or private (private needs a paid plan for Pages).
2. Upload `index.html` (and this README) to the root of the `main` branch: **Add file → Upload files → Commit changes**.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, **Branch** to `main`, folder `/ (root)`. Click **Save**.
5. Wait about a minute. The link appears at the top of the Pages screen, like `https://<your-username>.github.io/<repo-name>/`.

Share that link with reps only. Don't link it from the main Nico Labs site. The page tells search engines not to index it.

## Change a price

1. Open `index.html` on GitHub and click the pencil icon (**Edit this file**).
2. Near the top of the script, find the block marked:

   ```
   CONFIG: ALL PRICES LIVE HERE.
   ```

3. Change the number you want. Every price has an `LKR` and a `USD` value, for example:

   ```js
   essential: { name: 'Essential', includedCourts: 3, includedLocations: 1,
                LKR: { setup: 120000, monthly: 10000 }, USD: { setup: 239, monthly: 39 } },
   ```

   Use whole numbers, no commas (`120000`, not `120,000`).
4. Click **Commit changes**. The live page updates in about a minute (refresh to see it).

What's in the CONFIG block:

| Setting | What it does |
|---|---|
| `QUOTE_MARKUP` | How far above the minimum the rep quotes. `0.20` = 20%. |
| `ROUNDING` | Setup prices round up to this step (LKR 5,000 / USD 10). |
| `COMMISSION_RATE` | Rep's share of the setup price. `0.5` = 50%. |
| `WHATSAPP_NUMBER` | Where leads are sent. Country code, no `+` or spaces. |
| `PACKAGES` | Essential / Business / Advanced: setup, monthly, courts and locations included. |
| `EXTRA_COURT`, `EXTRA_LOCATION` | Price per court or location beyond what the package includes. |
| `EXTRAS` | Add-ons. `max: 1` is a tick box; `max: 2` shows a number picker (price is per unit). |
| `COMPLEXITY` | Simple / Normal / Complex multipliers (setup only) and the guide text. |
| `FEATURES` | Feature names, what the rep says, and which package (`tier`) each one needs. |

## Check the maths

Open the page, open the browser console (F12), and try:

```js
NL.calc({ market: 'LKR', courts: 5, locations: 1, complexity: 'simple' })
```

It returns the package, minimum (`floorSetup`), say-around price (`quoteSetup`), monthly fee and commission.
