# Dayo's Kitchen Pickleball Court

A deployable React + Vite + Express reservation system for a pickleball venue, with public booking pages, player dashboards, admin tools, Firebase Auth/Firestore integration, payment proof workflows, and configurable venue branding.

## What is customizable

Most public-facing venue settings live in environment variables and are collected in `src/config/appConfig.ts`:

- `VITE_APP_NAME`, `VITE_APP_SHORT_NAME`, `VITE_APP_TAGLINE`
- `VITE_APP_HEADLINE_LINE_1`, `VITE_APP_HEADLINE_LINE_2`, `VITE_APP_DESCRIPTION`
- `VITE_APP_HERO_IMAGE`
- `VITE_VENUE_LOCATION`, `VITE_VENUE_PHONE`, `VITE_VENUE_EMAIL`, `VITE_VENUE_MAP_URL`
- `VITE_GCASH_ACCOUNT_NAME`, `VITE_GCASH_ACCOUNT_NUMBER`
- `VITE_STAT_COURTS`, `VITE_STAT_MEMBERS`, `VITE_STAT_HOURS` and their `*_LABEL` variants

Server-side access controls are configured with:

- `ADMIN_EMAILS`
- `ENABLE_DEMO_ACCOUNTS`
- `DEMO_ADMIN_EMAIL`
- `DEMO_PLAYER_EMAIL`

## Local setup

1. Install Node.js 22 or newer.
2. Install dependencies:

```bash
npm install
```

3. Copy the example environment file and fill in Firebase values:

```bash
cp .env.example .env
```

4. Start the app:

```bash
npm run dev
```

The app runs on `http://localhost:3000` by default.

## Required Firebase settings

The frontend requires these Vite variables:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_DATABASE_ID=(default)
```

The server uses Firebase Admin. In production, provide Google Application Default Credentials through your hosting platform, and set:

```bash
FIREBASE_PROJECT_ID=
FIREBASE_DATABASE_ID=(default)
ADMIN_EMAILS=owner@example.com,staff@example.com
```

`firebase-applet-config.json` is now valid JSON (`{}`) and can still be used by AI Studio/Firebase applet environments, but environment variables are preferred for regular deployment.

## Scripts

```bash
npm run dev       # Express + Vite dev server
npm run build     # Production client and server bundle
npm start         # Run dist/server.cjs
npm run lint      # TypeScript check
npm test          # Jest tests
npm run test:e2e  # Playwright tests
npm run clean     # Remove build output
```

## Production deployment

### Generic Node host

```bash
npm ci
npm run build
NODE_ENV=production PORT=3000 npm start
```

The server serves `/api/*`, `/api/health`, and the compiled Vite app from `dist`.

### Docker

```bash
docker build -t dayos-kitchen-pickleball-court .
docker run --env-file .env -p 3000:3000 dayos-kitchen-pickleball-court
```

Make sure your host injects Firebase Admin credentials for server-side Firestore/Auth access.

## Verification

Before deploying, run:

```bash
npm run lint
npm run build
```

Both commands should pass.
