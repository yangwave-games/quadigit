# Quadigit Website

Static GitHub Pages site for **Quadigit** / **Ma 4 So**, a bilingual 4-digit code puzzle game by Yangwave Games.

## Public URLs

- Landing page: <https://quadigit.github.io/>
- Privacy policy: <https://quadigit.github.io/privacy/>

## Structure

```text
index.html              # Landing page
privacy/index.html      # Privacy policy
assets/                 # Local images and icon
styles/site.css         # Site styling
scripts/site.js         # Language toggle
github-pages-plan.md    # Product and publishing notes
```

The site is published from the repository root. Do not publish from `docs/` or the old `/quadigit/` base path.

## Local Preview

Run a static server from the repository root:

```bash
python3 -m http.server 8765
```

Then open:

- <http://127.0.0.1:8765/>
- <http://127.0.0.1:8765/privacy/>

## Release Notes

- Store links are intentionally marked `Coming soon` until real App Store and Google Play URLs are available.
- Public copy should claim **40 playable levels** for this release.
- Do not claim paid unlocks, subscriptions, no ads, or 64 playable levels in public release copy.
- Privacy copy must continue to mention AdMob, local Hive CE storage, device/sensor gameplay data, ATT/IDFA, Android Advertising ID, no custom backend, and no in-app purchases in this release.
