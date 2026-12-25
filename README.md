# Bishnupriya Chakrabarty

A light, illustrated portfolio for the Kolkata vocalist. The homepage includes a switchable synthesized tanpura, animated ASCII sargam, a filterable listening library, performance stills, and programmes. Each recording has its own static page. The portfolio uses Next.js App Router, shadcn/ui with Base UI, Tailwind CSS, and locally served fonts.

## Development

Use Bun 1.3.13, Node.js 22 or later, and stable Rust with rustfmt for checks.

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run test` for Biome, rustfmt, the production build, and the compiled Rust test suite. `bun run test:rust` checks the existing build. `bun run start` serves that build locally. The test harness uses only the Rust standard library. Next.js runs its own framework type check during the build.

## Vercel

Import the repository with the Next.js preset, the project root, and production branch `main`. The Bun lockfile selects the package manager. The build command is `bun run build`. No API keys or Rust installation are needed for deployment.

Canonical and social links use `SITE_URL` when supplied, then the project's `VERCEL_PROJECT_PRODUCTION_URL`. The local build defaults to https://bishnupriya-chakrabarty.vercel.app. Set `SITE_URL` to an absolute HTTPS origin and rebuild when switching to a custom domain.

Google Analytics 4 loads across the site from [app/layout.tsx](app/layout.tsx). The public measurement ID is in the layout. Vercel's built-in `VERCEL_ENV` limits tracking to production, so local and preview builds skip it. No custom analytics variable or Tag Manager container is needed.

## Content and sharing

- Edit biography, repertoire, dates, and concert sources in [lib/music.ts](lib/music.ts). Match the YouTube ID to a licensed WebP preview in `public/recordings`. Update the expected archive size in [checks/site.rs](checks/site.rs) after adding a track.
- The homepage only contacts YouTube after a listening action. A recording page loads the privacy-enhanced player directly. Audio and video are hosted on YouTube. The optional drone uses Web Audio.
- [OG preview](public/og.jpg) is 1200 × 630 and [square preview](public/og-square.jpg) is 600 × 600. The lotus favicon is available as SVG, ICO, and PNG. The web manifest includes 192 and 512 px icons.
- The site generates canonical links, Open Graph and X cards, ProfilePage and VideoObject JSON-LD, /robots.txt, /sitemap.xml with video entries, /llms.txt and /llms-full.txt. The two text guides also have leading-dot aliases.
- See [research, credits and rights](SOURCES.md) for provenance and uncertainties.
