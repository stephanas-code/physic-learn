# Deploying PhysiLearn to Vercel

This guide explains two recommended options to deploy this Vite + React app to Vercel:

- Option A (recommended): Deploy the frontend as a static site (no server required).
- Option B: Deploy the frontend plus lightweight serverless API endpoints (if you want `/api` behavior).

Prerequisites

- A Vercel account (https://vercel.com).
- `git` and your repo pushed to GitHub/GitLab/Bitbucket, or the Vercel CLI installed (`npm i -g vercel`).
- Node.js installed locally for building.

Quick checks before deployment

- Confirm the project builds locally:

```powershell
npm install
npm run build
```

- The Vite build output is in `dist/` (Vite's default). The `package.json` already contains a `build` script (`vite build`).

Option A — Static frontend only (simple)

1. Push your repository to GitHub (or another supported Git provider).
2. On Vercel, choose **New Project → Import Git Repository** and select this repo.
3. Configure the project settings when prompted:
   - **Framework Preset:** Other (or Vite)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy. Vercel will build and serve the static site.

Notes:
- The app in this repository uses local static lessons/quizzes by default, so you do not need any API keys or server-side components for basic operation.

Option B — Add serverless `/api` endpoints (optional)

If you want the mock proxy endpoints (or to later add server-side features), convert `server/proxy.mjs` into Vercel Serverless Functions under the `api/` folder.

Example: create `api/generate.js` (mock) in project root:

```javascript
// api/generate.js
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  // Simple mock response compatible with the front-end expectations
  res.status(200).json({ text: 'Mock generated content from /api/generate' });
}
```

And `api/chat.js`:

```javascript
// api/chat.js
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  res.status(200).json({ text: '(mock) Chat response' });
}
```

Vercel auto-routes files in `api/` to `https://<your-deployment>/api/<name>` so no rewrites are required.

Environment variables

- This project no longer requires Gemini API keys by default. If you later add secrets, set them in the Vercel dashboard under **Settings → Environment Variables**.

Deploy using Vercel CLI (alternative to Git integration)

```powershell
npm i -g vercel
vercel login
vercel --prod
```

Local development with serverless functions

- Use `vercel dev` to run a local environment that serves both the static site and `api/` functions:

```powershell
npx vercel dev
```

Troubleshooting

- Build fails: check output of `npm run build` locally and ensure `dist/` is produced.
- API 404s: confirm `api/*.js` files exist and are exported as default handlers.
- Env vars not present: add them in the Vercel dashboard and re-deploy.

That is all — deploy the repo using Option A for the simplest path. If you want, I can also add `api/generate.js` and `api/chat.js` files directly in the repository so the app has serverless endpoints ready for Vercel deployment. Reply “Add api files” to have me create them.
