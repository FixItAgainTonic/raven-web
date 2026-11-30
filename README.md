# raven-web

Raven's site: the page, the download, and the update feed. Astro on Vercel; every push to `main` goes live.

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # types
npm run build
```

## What is where

- `src/pages/index.astro`, `privacy.astro`, `404.astro`: the pages, in English. The copy is in the pages themselves.
- `src/components/Nero.astro` and `public/nero/`: Nero's clips and stills. They come from the app's repository
  (`design/crow/nero3d/hd/`): the clips are the 1440 px masters scaled to 720 (`ffmpeg -vf scale=720:-2 -crf 26`), the
  stills are the SVGs without their background rectangle. The clips are drawn on `#0c0c0e`, the page's own black, so
  the page behind them must stay that colour.
- `src/config.ts`: the site's address and where the releases are.
- `src/pages/download.ts`: `/download` counts the download and sends the browser to the latest release's `Raven.dmg`.
- `src/pages/updates/mac-arm64.json.ts`: the update feed every installed Raven asks once a day. It serves
  `src/updates/mac-arm64.json` and counts the checks by version. **Its address never changes**: it is written inside
  every copy of Raven.
- `src/lib/count.ts`: counting, with Vercel Web Analytics. No cookies; never call `identify`.

## Releases

Nothing here is edited by hand for a release. In the app's repository, `npm run release -- --publish` creates the
GitHub release on this repository (`Raven.dmg` and `Raven-mac-arm64.zip`) and pushes one commit that adds the version
to `src/updates/mac-arm64.json`. The push redeploys the site. The app's `docs/UPDATES.md` has the whole story.

## Events counted

`Download` (server, a browser following a link to `/download`), `Download click` (the page's own buttons),
`Update check` (the app's daily check, with its version).
