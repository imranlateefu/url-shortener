# ✂️ Snip — MERN URL Shortener

## Local Setup

```bash
# 1. Install backend deps
npm install

# 2. Install frontend deps
cd client && npm install && cd ..

# 3. Run backend (port 5000)
npm run dev

# 4. Run frontend (port 3000) — new terminal
cd client && npm start
```

## Deploy: Render (backend) + Vercel (frontend)

### Render
- Build: `npm install`
- Start: `node server.js`
- Env vars:
  - `MONGO_URI` → your Atlas URI
  - `BASE_URL` → https://your-app.onrender.com
  - `CLIENT_URL` → https://your-app.vercel.app
  - `NODE_ENV` → production

### Vercel
- Root directory: `client`
- Env vars:
  - `REACT_APP_API_URL` → https://your-app.onrender.com

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/shorten` | `{ originalUrl }` → creates short URL |
| GET | `/:shortCode` | Redirects to original URL |
| GET | `/api/stats/:shortCode` | Returns click count + metadata |
