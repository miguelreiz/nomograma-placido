---
description: How to build and deploy the Nomograma Placido application
---

## Build for Production

1. Run the production build:
```
pnpm run build
```
This creates:
- `dist/public/` — Client-side assets (HTML, JS, CSS)
- `dist/index.js` — Server entry point (Express)

2. Preview the production build locally:
```
pnpm run preview
```

## Deploy

### Option A: Static hosting (Vercel, Netlify, GitHub Pages)
The `dist/public/` folder can be deployed to any static hosting service.
Since this is an SPA with client-side routing, configure redirects:
- For Netlify: create `_redirects` with `/* /index.html 200`
- For Vercel: create `vercel.json` with `rewrites`

### Option B: Node.js server (VPS, Railway, Render)
1. Upload the entire `dist/` folder
2. Set `NODE_ENV=production`
3. Run `node dist/index.js`
4. The Express server serves static files and handles SPA routing

### Option C: GitHub Pages
1. Build the project: `pnpm run build`
2. Deploy `dist/public/` to GitHub Pages
3. Note: GitHub Pages doesn't support SPA routing natively; use a `404.html` redirect trick

## Environment Variables
- `PORT` — Server port (default: 3000)
- `NODE_ENV` — Set to `production` for production builds
