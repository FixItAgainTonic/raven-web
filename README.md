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
- `src/components/Demo.astro` and `src/styles/demos.css`: the four animated demos, a Raven window drawn in HTML and
  acted out with CSS keyframes (no video: the rendered clips of the crow flickered). They play only while on screen.
- `public/nero/`: the crow's stills and the animated cookie scene, SVGs from the app's repository
  (`design/crow/nero3d/hd/`) without their background rectangle. The site calls him "the crow", never by name.
- `src/config.ts`: the site's address and where the releases are.
- `public/seal/index.html`: `/seal`, where someone away from their Mac seals a password for their Raven (the app's
  `src/main/mcp/sealed.js` makes the link and opens the result). It stands alone on purpose: no layout, no script of the
  site's, no analytics, and it makes no request (`vercel.json` sends its Content-Security-Policy). Keep it that way, and
  change the sealing steps only together with the app.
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
`Platform request` (the “Other systems?” dialog, one event per system ticked, with `platform`: `windows`, `linux`,
`mac-intel`, `iphone`, `ipad`, `android`). To see which system is asked for most, break that event down by `platform`
in Vercel ▸ raven-web ▸ Analytics ▸ Events.
