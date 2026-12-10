# Petrichor Cancer Support website

Static site (HTML, CSS, JavaScript). No build step.

## 1. Add your details
Open `config.js` and fill in WhatsApp, email, donation link and bank details. Empty items are hidden automatically.

## 2. Host on Vercel
**Option A (easiest):** put this folder in a GitHub repo, go to vercel.com, click Add New > Project, import the repo, leave Framework as "Other", leave build settings empty, click Deploy.
**Option B:** install Node, then in this folder run `npx vercel --prod`.

## 3. After it is live
Open `index.html` and change `content="/og.png"` to `content="https://YOUR-SITE.vercel.app/og.png"` so WhatsApp and social previews show the image.
