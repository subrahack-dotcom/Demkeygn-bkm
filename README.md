# Keygen

- `Frontend/` — the website (design-only demo, no backend calls). Deploy on Vercel.
- `server/` — the backend, to be deployed on Railway. Nothing runs here yet; see `server/README.md`.

## Deploy the site on Vercel

1. Push this folder to a Git repository and import it in Vercel.
2. Set **Root Directory** to `Frontend`.
3. Leave the build command as `bun run build` (or `npm run build`). The build writes
   `.vercel/output`, which Vercel picks up on its own.

## Run the site locally

```
cd Frontend
bun install
bun run dev
```
