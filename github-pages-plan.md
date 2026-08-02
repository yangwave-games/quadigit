# GitHub Pages Plan — Quadigit

Deploy target: `https://yangwave-games.github.io/quadigit/`
Recommended source folder: repository root, because this is a GitHub Pages project repository named `quadigit`.
Avoid using `docs/` as the Pages source because this repository already uses `docs/` for internal product/design documents.

Current app snapshot used by this plan:
- Flutter app: Android + iOS, version `1.0.0+1`.
- Brand: `Quadigit`; Vietnamese display name: `Mã 4 Số`.
- Current source content: 64 levels in `assets/levels/levels.json` (`contentVersion: 9`), but this release uses only the 40 free levels.
- Puzzle types implemented: `knowledge`, `abstract_image`, `animation`, `device_query`, `visual_trick`, `cipher`, `gesture_reveal`.
- Local progress/settings storage: Hive CE, box `progress`.
- Monetization code present: Google AdMob banner, interstitial, rewarded ads.
- In-app purchase/payment is not included in this release. Do not mention paid unlocks, unlock-all purchase, subscriptions, or paid content in public release copy.
- App menu has a Privacy button, but it is disabled by `AppConstants.privacyEnabled = false` until privacy content/linking is ready.

---

## Goals

1. Publish a small bilingual public site for store review and player trust.
2. Provide a privacy policy URL that matches the current source code and ad SDK usage.
3. Keep the site lightweight: static HTML/CSS/JS, no analytics, no CDN dependency required.
4. Make all user-facing claims match the app state, especially release level count, ads, local storage, and the absence of in-app purchase.

---

## Information Architecture

### Required Pages

| Page | Path | Purpose |
|------|------|---------|
| Landing | `/quadigit/` or `/quadigit/index.html` | Public product page with app overview and store links. |
| Privacy | `/quadigit/privacy/` | Store-submission privacy policy for AdMob + local data. |

### Optional Later Pages

| Page | Path | When to add |
|------|------|-------------|
| Support | `/quadigit/support/` | Add when store listings need a dedicated support URL. |
| Press kit | `/quadigit/press/` | Add after screenshots/icons/copy are finalized. |

---

## Implementation Location

Preferred layout:

```text
index.html
privacy/
  index.html
assets/
  icon.webp
  hero.webp
  screenshot-menu.webp
  screenshot-level.webp
```

GitHub Pages setup options:
- Easiest for this repository: publish from `/root` on the default branch.
- Acceptable: publish from a dedicated `gh-pages` branch if deployment automation is added later.
- Avoid: publish from `/docs` because the existing `docs/` folder contains project planning/spec files, not public site files.

If GitHub Pages must use `/docs`, rename internal docs first or generate the public site into `docs/` intentionally with a separate `docs/internal/` convention.

---

## Visual Direction

Match the app theme in `lib/core/theme/app_colors.dart`:

| Token | Hex | Source / Usage |
|-------|-----|----------------|
| background | `#0A0A0F` | Page body |
| surface | `#14141C` | Panels/cards |
| surface-high | `#1E1E2A` | Hover/raised states |
| neon-pink | `#FF2D95` | Primary CTA, borders, focus |
| neon-pink-light | `#FF6EC7` | Headings, glow, links |
| magenta | `#8A2BE2` | Secondary accent only |
| error-pink | `#FF1F5A` | Error/warning copy if needed |
| text | `#F5F5FA` | Main text |
| text-muted | `#8A8AA0` | Secondary text |
| locked-dim | `#3A3A4A` | Disabled/locked states |

Typography:
- Use system fonts for the site by default.
- If bundling `assets/fonts/DelaGothicOne-Regular.ttf`, use it only for logo/headline accents to match the app.
- Do not fetch Google Fonts unless we intentionally accept the privacy/network tradeoff.

Design notes:
- Dark neon hacker/codebreaker mood.
- First viewport must clearly show `Quadigit` / `Mã 4 Số`, a 4-digit code motif, and a store/download CTA.
- Use real app screenshots once available. Until then, use app icon/splash assets or generated mock screenshots clearly based on current UI.

---

## Page 1: Landing Page (`index.html`)

### Meta

- `<title>Quadigit — Crack the 4-digit code</title>`
- Description EN: `Quadigit is a lateral-thinking puzzle game where every answer is a 4-digit code.`
- Description VI: `Mã 4 Số là game giải đố tư duy sáng tạo, nơi mỗi đáp án là một mã 4 chữ số.`
- Canonical: `https://yangwave-games.github.io/quadigit/`
- Open Graph image: use app icon/hero image when available.

### Navigation

- Logo EN: `QUADIGIT`; Logo VI: `MÃ 4 SỐ`
- Links: Features, How to Play, Privacy
- Language toggle: `EN / VI`

Language behavior:
- Default to English.
- Toggle via `document.documentElement.dataset.lang`.
- Store preference in `localStorage` only if desired. It is also fine to keep it session-only to make privacy simpler.

### Hero

Copy:
- H1 EN: `Quadigit`
- H1 VI: `Mã 4 Số`
- Tagline EN: `Crack the 4-digit code`
- Tagline VI: `Giải mã 4 chữ số`
- Supporting EN: `Every door hides a short puzzle. Read the clue, spot the trick, and unlock the next code.`
- Supporting VI: `Mỗi cánh cửa là một câu đố ngắn. Đọc gợi ý, nhìn ra mẹo, rồi mở khóa mã tiếp theo.`

Visual:
- 4 code boxes: `[?] [?] [?] [?]` or animated `0 0 0 0 -> ? ? ? ?`.
- Use a phone screenshot/mock showing the actual app layout: menu, level select, or level screen.

CTA buttons:
- `App Store` link: `https://apps.apple.com/us/app/quadigit/id6789140762`.
- `Google Play` link: `https://play.google.com/store/apps/details?id=com.yangwave.games.quadigit`.
- Disable or label store buttons as `Coming soon` only when that store URL is not ready.

### Features

Keep claims source-aligned:

| EN Title | VI Title | EN Description | VI Description |
|----------|----------|----------------|----------------|
| 40 levels in this release | 40 màn trong bản phát hành này | This release includes 40 playable levels. The source currently contains additional unreleased level content. | Bản phát hành này có 40 màn chơi được sử dụng. Source hiện có thêm nội dung level chưa phát hành. |
| 7 puzzle families | 7 nhóm câu đố | Logic, visual tricks, ciphers, animations, abstract images, device queries, and gesture reveals. | Logic, mẹo thị giác, mật mã, hoạt ảnh, hình trừu tượng, truy vấn thiết bị và cử chỉ mở khóa. |
| Device-aware clues | Gợi ý theo thiết bị | Some puzzles use phone state such as battery, clock, or in-app volume. | Một số câu đố dùng trạng thái như pin, giờ hệ thống hoặc âm lượng trong app. |
| 3-tier hints | Gợi ý 3 tầng | Reveal hints progressively using coins or rewarded ads. | Mở gợi ý từng tầng bằng coin hoặc quảng cáo thưởng. |
| Skip support | Có thể bỏ qua | After repeated wrong attempts, players can skip with coins or a rewarded ad. | Khi bí sau nhiều lần sai, người chơi có thể bỏ qua bằng coin hoặc quảng cáo thưởng. |
| Bilingual | Song ngữ | English and Vietnamese UI and puzzle text. | Giao diện và nội dung câu đố hỗ trợ tiếng Anh và tiếng Việt. |

Do not claim:
- `64 levels` as the playable release count. Use `40 playable levels` for this release.
- `200+ puzzles` as shipped content. This is a roadmap/launch target, not the current release state.
- In-app purchase, paid unlocks, subscriptions, or paid content in this release.
- No ads, because AdMob is integrated.

### How To Play

| Step | EN Title | VI Title | EN Description | VI Description |
|------|----------|----------|----------------|----------------|
| 1 | Pick a door | Chọn cửa | Start from the level grid and choose one of the available release levels. | Bắt đầu từ danh sách cửa và chọn một màn có trong bản phát hành. |
| 2 | Read the clue | Đọc gợi ý | The level may show text, a drawing, an animation, or an interaction. | Màn chơi có thể là chữ, hình vẽ, hoạt ảnh hoặc tương tác. |
| 3 | Enter 4 digits | Nhập 4 chữ số | The code is always exactly four digits, including possible leading zeroes. | Mã luôn gồm đúng bốn chữ số, có thể bắt đầu bằng số 0. |
| 4 | Use hints or skip | Dùng gợi ý hoặc bỏ qua | Spend coins or watch a rewarded ad when stuck. | Dùng coin hoặc xem quảng cáo thưởng khi bị bí. |

### Footer

- Privacy Policy link: `/quadigit/privacy/`
- Contact: `duongtrieu270799@gmail.com`
- Copyright: `© 2026 Yangwave Games. All rights reserved.`

---

## Page 2: Privacy Policy (`privacy/index.html`)

### Meta

- `<title>Privacy Policy — Quadigit</title>`
- Last updated: `July 6, 2026`
- Contact: `duongtrieu270799@gmail.com`

### Required Claims

The policy must match the codebase:

1. No account system.
2. Game progress, completed/skipped levels, hint counts, coins, settings, language, volume settings, full-unlock flag, content-version acknowledgement, and last played level are stored locally on device through Hive CE.
3. The app uses Google AdMob:
   - Banner ads in level select.
   - Interstitial ads after level completion frequency.
   - Rewarded ads for hints/skips.
4. Android declares `INTERNET` and `com.google.android.gms.permission.AD_ID`.
5. iOS declares AdMob app ID and `NSUserTrackingUsageDescription`.
6. Device-related puzzle data is read only for gameplay:
   - Battery via `battery_plus`.
   - Motion sensor availability / accelerometer for gesture puzzles via `sensors_plus`.
   - Clock from the device/system time.
   - In-app volume is the app's own setting, not the user's system volume.
7. The app does not operate a custom backend in the current source.
8. Payment wording must state that this release does not include in-app purchase, paid unlocks, or subscriptions.

### Suggested Section Structure

#### 1. Information We Collect / Thông tin chúng tôi thu thập

EN:
Quadigit does not require an account, login, name, email address, or profile. The app stores gameplay data locally on your device, including progress, skipped levels, hints, coins, language, volume settings, content-version acknowledgement, and last played level.

VI:
Mã 4 Số không yêu cầu tài khoản, đăng nhập, tên, email hoặc hồ sơ người dùng. Ứng dụng lưu dữ liệu chơi cục bộ trên thiết bị, gồm tiến trình, màn đã bỏ qua, gợi ý, coin, ngôn ngữ, âm lượng, phiên bản nội dung đã xác nhận và màn chơi gần nhất.

#### 2. Local Storage / Lưu trữ cục bộ

EN:
Gameplay data is stored locally using the platform's app storage. We do not run a custom game server for this data. Deleting or uninstalling the app may delete local progress.

VI:
Dữ liệu chơi được lưu trong vùng lưu trữ của ứng dụng trên thiết bị. Chúng tôi không vận hành máy chủ riêng để lưu dữ liệu này. Xóa hoặc gỡ cài đặt ứng dụng có thể làm mất tiến trình cục bộ.

#### 3. Device and Sensor Data / Dữ liệu thiết bị và cảm biến

EN:
Some puzzles use device state as part of gameplay, such as battery level, current time, in-app volume settings, or motion gestures. This data is used to resolve the puzzle on the device and is not sent to our server.

VI:
Một số câu đố sử dụng trạng thái thiết bị như pin, giờ hiện tại, âm lượng trong ứng dụng hoặc cử chỉ chuyển động. Dữ liệu này được dùng để giải câu đố ngay trên thiết bị và không được gửi đến máy chủ của chúng tôi.

#### 4. Advertising / Quảng cáo

EN:
Quadigit uses Google AdMob to show banner, interstitial, and rewarded ads. The Google Mobile Ads SDK may automatically collect and share data such as IP address, user product interactions, diagnostic information, device identifiers, account identifiers, Advertising ID, or IDFA when available. Google uses this data for advertising, analytics, and fraud prevention according to Google's policies.

VI:
Mã 4 Số sử dụng Google AdMob để hiển thị quảng cáo banner, quảng cáo toàn màn hình và quảng cáo thưởng. Google Mobile Ads SDK có thể tự động thu thập và chia sẻ dữ liệu như địa chỉ IP, tương tác của người dùng với sản phẩm, thông tin chẩn đoán, mã định danh thiết bị, mã định danh tài khoản, Advertising ID hoặc IDFA khi khả dụng. Google dùng dữ liệu này cho quảng cáo, phân tích và chống gian lận theo chính sách của Google.

Link to:
- Google Privacy Policy: `https://policies.google.com/privacy`
- Google AdMob privacy information: `https://support.google.com/admob/answer/6128543`

#### 5. iOS App Tracking Transparency / Minh bạch theo dõi trên iOS

EN:
On iOS, the app may request tracking permission where required by Apple's App Tracking Transparency framework. If you deny permission, ads may be less personalized.

VI:
Trên iOS, ứng dụng có thể yêu cầu quyền theo dõi theo khung App Tracking Transparency của Apple. Nếu bạn từ chối, quảng cáo có thể ít cá nhân hóa hơn.

#### 6. Android Advertising ID / Mã quảng cáo Android

EN:
On Android, AdMob may use the Google Advertising ID where available. You can reset or limit ad personalization in your device's Google ads settings.

VI:
Trên Android, AdMob có thể sử dụng Google Advertising ID khi khả dụng. Bạn có thể đặt lại hoặc hạn chế cá nhân hóa quảng cáo trong phần cài đặt quảng cáo Google trên thiết bị.

#### 7. Payments and In-App Purchases / Thanh toán và mua trong ứng dụng

Current release wording:

EN:
This release does not include in-app purchases, paid subscriptions, or paid unlocks. Quadigit does not collect or store payment card information.

VI:
Bản phát hành này không bao gồm mua trong ứng dụng, gói đăng ký trả phí hoặc mở khóa trả phí. Mã 4 Số không thu thập hoặc lưu thông tin thẻ thanh toán.

Update this section only if a future release adds real in-app purchase.

#### 8. Children's Privacy / Quyền riêng tư trẻ em

EN:
Quadigit is not directed to children under 13. We do not knowingly collect personal information from children. The app may show ads through Google AdMob.

VI:
Mã 4 Số không hướng đến trẻ em dưới 13 tuổi. Chúng tôi không cố ý thu thập thông tin cá nhân từ trẻ em. Ứng dụng có thể hiển thị quảng cáo qua Google AdMob.

#### 9. Changes / Thay đổi

EN:
We may update this policy from time to time. The updated version will be posted on this page with a new "Last updated" date.

VI:
Chúng tôi có thể cập nhật chính sách này theo thời gian. Phiên bản mới sẽ được đăng tại trang này cùng ngày cập nhật mới.

#### 9. Data Deletion / Xoá dữ liệu

Gameplay progress is stored locally on your device. You can delete local gameplay data by clearing the app's storage in your device settings or by uninstalling the app. Data handled by Google AdMob is managed under Google's privacy controls and policies.

Tiến trình chơi được lưu cục bộ trên thiết bị của bạn. Bạn có thể xoá dữ liệu chơi cục bộ bằng cách xoá dữ liệu ứng dụng trong phần cài đặt thiết bị hoặc gỡ cài đặt ứng dụng. Dữ liệu do Google AdMob xử lý được quản lý theo các công cụ kiểm soát quyền riêng tư và chính sách của Google.

#### 11. Contact / Liên hệ

Email: `duongtrieu270799@gmail.com`

---

## Technical Notes

- Static pages only: no build framework required unless the site grows.
- Inline CSS/JS is acceptable for the first version.
- No analytics script by default.
- Internal links should either be relative or include the GitHub Pages project base path `/quadigit/`.
- Use `lang` and `data-lang` attributes for bilingual copy.
- Respect `prefers-reduced-motion` for glow/floating animations.
- Add `404.html` only if routing becomes more complex.
- Compress screenshots to WebP.
- Make store buttons visibly disabled or say `Coming soon` until each store's real URL exists.

---

## App Integration Follow-Up

After `/quadigit/privacy/` is live:

1. Add a privacy route or external URL handler in Flutter.
2. Change `AppConstants.privacyEnabled` from `false` to `true`.
3. Wire the menu Privacy button to the live policy URL or in-app privacy screen.
4. Add the same privacy URL to App Store Connect and Google Play Console.

Before claiming purchase support publicly in a future release:

1. Add real IAP dependency and purchase flow.
2. Persist purchase entitlement through the intended store receipt/product state, not only local test flag.
3. Update landing copy and privacy section 7.

---

## Acceptance Checklist

- Landing page says this release has 40 playable levels.
- The plan may mention that source contains 64 levels, but public release copy must not present all 64 as playable.
- Landing page does not claim 200+ shipped levels.
- Landing page does not claim in-app purchase, paid unlocks, subscriptions, or paid content for this release.
- Privacy policy mentions AdMob, ATT/IDFA, Android Advertising ID, local storage, and no custom backend.
- Privacy policy states that this release does not include in-app purchase or paid unlocks.
- `docs/` internal project documents are not accidentally published as the public website.
- Store links are real or clearly marked `Coming soon`.
- Contact email is visible on both landing footer and privacy page.
