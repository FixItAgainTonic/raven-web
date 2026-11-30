// Addresses that live outside the copy, in one place.

/** The site's own address. The same one is written inside the app (src/main/site.js in the raven repository). */
export const SITE = 'https://raven-browser.com';

/** Where the releases are: this repository's GitHub Releases. The app's scripts/release.js puts them there. */
export const REPO = 'FixItAgainTonic/raven-web';

/** The disk image: always the latest release, with the same file name every time. */
export const DMG_URL = `https://github.com/${REPO}/releases/latest/download/Raven.dmg`;

/** What the download buttons point to: src/pages/download.ts counts the download, then sends on to DMG_URL. */
export const DOWNLOAD_URL = '/download';

/** What Raven runs on, said next to the download button. */
export const REQUIREMENTS = 'Apple Silicon · macOS 13 or later';
