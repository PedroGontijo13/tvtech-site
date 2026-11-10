# TVTech site

Landing page for TVTech. Next.js 14 (App Router) + Tailwind, with a scroll-driven 3D rainy cyberpunk city (Three.js r128) as the background. Design tokens come from the "Cyberpunk Glitch" design system (`ds/`).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Notes

- `components/CityScene.tsx` is the WebGL scene. It renders at low resolution on purpose (lo-fi look): change `PR` to trade sharpness for speed. It falls back to a static background when WebGL is unavailable or the GPU context is lost, and respects `prefers-reduced-motion`.
- `public/og.png` is the share image. Regenerate it with `node scripts/make-og.mjs` (needs `sharp`, already a devDependency).
- Set `NEXT_PUBLIC_SITE_URL` for the canonical URL. On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL`.
- Content only states verified facts (no invented metrics or testimonials). Contact goes to LinkedIn until the company has a real email.
