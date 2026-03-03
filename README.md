# DABOI BROWSER 🌐

A neon-blue themed Ultraviolet proxy, ready to deploy on Vercel.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Build UV static files

```bash
npm run build
```

This copies the UV bundle, handler, and service worker from `node_modules/ultraviolet/dist` → `public/uv/`.

### 3. Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deploys.

---

## How It Works

| Component | Role |
|---|---|
| `public/index.html` | Neon blue UI (DABOI BROWSER) |
| `public/uv/uv.config.js` | UV codec & prefix config |
| `public/uv/uv.bundle.js` | UV client bundle (built) |
| `public/uv/sw.js` | UV service worker |
| `server.js` | Bare server (Vercel serverless function) |
| `vercel.json` | Routing + COEP/COOP headers |

## Notes

- The bare server runs at `/bare/`
- Proxied pages are served at `/service/`
- COEP + COOP headers are required for SharedArrayBuffer (used by some UV transports)
- If Vercel restricts WebSockets, consider using `epoxy-tls` transport

## Customization

Edit `public/uv/uv.config.js` to change the encoding or prefix:
- `prefix`: URL path for proxied pages (default `/service/`)
- `bare`: URL path for bare server (default `/bare/`)
- `encodeUrl`: Change codec (`xor`, `base64`, `plain`)
