# Quadigit Website

Static GitHub Pages site for **Quadigit** / **Mã 4 Số**, a bilingual 4-digit code puzzle game by Yangwave Games.

## Public URLs

- Landing page: <https://yangwave-games.github.io/quadigit/>
- Privacy policy: <https://yangwave-games.github.io/quadigit/privacy/>

## Structure

```text
index.html              # Landing page
privacy/index.html      # Privacy policy
assets/                 # Local images and icon
styles/site.css         # Site styling
scripts/site.js         # Language toggle
github-pages-plan.md    # Product and publishing notes
```

The site is published from the repository root as a GitHub Pages project site under the `/quadigit/` base path. Do not publish from `docs/`.

## Local Preview

Run a static server from the repository root:

```bash
python3 -m http.server 8765
```

Then open:

- <http://127.0.0.1:8765/>
- <http://127.0.0.1:8765/privacy/>

## Release Notes

- App Store link is live: <https://apps.apple.com/us/app/quadigit/id6789140762>. Google Play link is live: <https://play.google.com/store/apps/details?id=com.yangwave.games.quadigit>.
- Public copy should claim **40 playable levels** for this release.
- Do not claim subscriptions, a fully ad-free app for all users, or 64 playable levels in public release copy. Remove Ads is an optional one-time purchase from version 1.1.0.
- Privacy copy must mention AdMob, local Hive CE storage, device/sensor gameplay data, ATT/IDFA, Android Advertising ID, no custom backend, and the optional Remove Ads purchase (store-processed, verified on device, record stored locally).
