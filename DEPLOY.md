# TechStart India: deploy and install guide

## 1. Put it on Vercel (free)
1. Create a GitHub repo and push this folder (node_modules and dist are ignored by .gitignore).
2. vercel.com > Add New > Project > import the repo. Framework: Vite. Build: `npm run build`, output: `dist` (already set in vercel.json).
3. Project > Settings > Environment Variables: add `GEMINI_API_KEY` (Production). NEVER put it in the code or a VITE_ variable.
4. Deploy. Share the https link from the reel.

## 2. Security already included
- vercel.json: Content-Security-Policy, HSTS, no-framing, no-sniff, strict referrer, no camera/mic/location.
- Gemini key lives only on the server (not in the browser bundle).
- /api responses are cached by Vercel's CDN (news 25 min, AI headlines 6 h) so visitors cannot burn your Gemini quota; ?refresh=1 is ignored.
- User progress is stored only on the user's own device (no accounts, no personal data on your server).
- Before launch: set a spending/quota limit on the Gemini key in Google AI Studio and restrict it to the Generative Language API.

## 3. Installable app (PWA), no Play Store / App Store
- Android Chrome: an "Install App" button appears in the top bar (or menu > Install app).
- iPhone Safari: Share > Add to Home Screen.
- Desktop Chrome/Edge: install icon in the address bar.
- Replace the placeholder logo: overwrite the PNGs in public/icons/ (icon-192, icon-512, icon-maskable-512, apple-touch-icon 180x180, favicon-48). Keep the same file names and sizes.
- After any release, bump CACHE_VERSION in public/sw.js so users get the update.

## 4. Local run
npm install, copy .env.example to .env.local and set GEMINI_API_KEY, then npm run dev.
