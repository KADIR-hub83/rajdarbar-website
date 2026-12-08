# RajDarbar Website (Next.js)

Responsive cream-and-gold landing page for the RajDarbar Android app with direct APK download links.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Deploy on Vercel

Push this folder to a GitHub repository and import the repository in Vercel. Framework: Next.js. Build command: `npm run build`.

## APK download URL

The APK URL is configured in `app/page.tsx` as `APK_URL`. It currently points to the v1.0.1 GitHub Release asset:
`https://github.com/KADIR-hub83/RajDarbar-Android-APK/releases/download/v1.0.1/RAJDARBARMatka.apk`

Update this constant when the v1.0.2 release APK asset is published. The browser download attribute requests the filename `rajdarbarmatka.apk`.
