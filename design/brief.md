# 온:공 landing page

## Official App Store badge — 2026-12-03

Replace the hero's custom download button with Apple's unmodified [white Korean SVG badge](https://tools.applemediaservices.com/api/badges/download-on-the-app-store/white/ko-kr?size=250x83), stored at `public/app-store-badge-ko.svg`.
Follow the [App Store marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/): one badge in the page layout, a 48px displayed height and 12px clear space on each side, without recoloring or animation in either theme.
The header and final CTA use underlined text links to the same Korea storefront destination.
This supersedes the custom `Button` and `Download` icon treatment recorded below.

## Release screenshots — 2026-12-03

Replace the reconstructed phone screens with captures of the 1.1.0 app running in the iOS Simulator.
Use the existing DEBUG fixtures for repeatable demonstration data, without real authorization, purchases or personal records.
Keep the current page typography, palette, sections and responsive layout; preserve the app's own colors inside each capture.
Store the captures under `public/screenshots/` and render them through `PhoneFrame` with descriptive alternative text.
Use the app's connection guide for the Focus feature and the iOS widget gallery's real sample for the widget feature.
Remove the hero's mock-screen disclaimer once its capture is in place.
The App Store buttons already shipped in PR #18 and keep their Korea storefront destination.
Verify the rendered page at 1440px and 390px in both color schemes, including image loading and screenshot proportions.

## Original brief and amendments

Audience & goal: Korean middle school, high school and university students whose study is interrupted by their phone.
They must understand what the app blocks and what it does not block, and leave with the intent to be notified at launch (pre-release; the only action is a `mailto:` "출시 알림 받기").
Revised on 2026-12-01, after the release of 1.0.0: the only action is a link to the Korea App Store page (`APP_STORE_HREF` in `lib/site.ts`): "App Store에서 받기" in the hero and the final CTA, "앱 받기" in the header, each a `Button` with a `Download` icon, not Apple's badge artwork.

Tone: calm, tidy, honest; reference feel: a quiet study desk, editorial and airy, the timer numerals as the typographic hero.
Copy is 해요체, with no exaggeration and no scolding ("폰 중독 탈출!" is out).

Brand hue: amber, fixed. Light `#A85F10` = `oklch(0.5581 0.1255 59.86)`, dark `#F4A646` = `oklch(0.7848 0.1425 68.29)`.
It is the warm lamp on a dark desk, and it is the dot in the app icon.
Neutrals come from the icon: navy `#1E2744` = `oklch(0.2799 0.0551 269.56)` and cream `#FFF4E2` = `oklch(0.9710 0.0265 80.25)`.
Light mode is navy text on cream; dark mode is cream text on navy, the same pair as the icon.
Amber is used only for primary buttons, emphasis, and progress.
On cream, amber is 4.48:1, so in light mode it is only for large text, icons, borders and progress; small text links are navy with an underline.
Button text: white on amber in light (4.87:1), navy on amber in dark (7.27:1); never cream on amber in dark (1.9:1).
Derived neutrals: muted text light `oklch(0.47 0.04 272)` 6.30:1 on cream, dark `oklch(0.80 0.03 78)` 7.85:1 on navy.
No gradients.

Motif: the ring and the dot (two circles). Used only in the timer illustration and as a small divider mark between sections; never scattered as background decoration.

Type: Pretendard Variable (self-hosted, OFL, same file as prep-book-landing) as the only sans family; Geist Mono is not used.
Scale: `text-sm` meta and UI, `text-base` body, `text-lg` lead, `text-2xl`/`text-3xl` section titles, `text-4xl`/`text-5xl` hero title, timer numerals `text-6xl` with `tabular-nums` and `font-light`.

Layout: `max-w-6xl` container, `px-4 md:px-6`, sections `py-16 md:py-24`.
Hero is a split (copy left, phone right) on `lg`, stacked on mobile (copy first).
Features alternate text and a small phone screen left/right on `md`, stacked on mobile with text first.
Everything is left-aligned except the final CTA, which is short and centered.

Sections:

1. Header: `AppIcon` + "온:공" wordmark, anchor links 작동 방식 · 기능 · 기록 · 개인정보 · 문의 in the order of the sections (hidden under `md`; the CTA stays), `Button` "앱 받기" (the App Store link; "출시 알림 받기" until 2026-12-01).
2. Hero: `AppIcon` 64px above the two-line h1 "공부할 땐, / 온전히 공부만.", lead copy, `Button` (App Store link) + underlined text link "어떻게 작동하나요", and a muted line "iOS 17 이상 · iPhone 전용 · 매일 제한은 무료" (the disabled "App Store · 곧 출시" element was removed on 2026-12-01). Right: `PhoneFrame` with the full-screen timer (remaining time large, ring + dot progress, "쉬기" and "집중 종료") and the caption "화면 예시 · 실제 앱과 다를 수 있어요".
3. Promise strip: three short lines with icons ("내가 고른 앱과 웹사이트만 · 계정 없이 · 고른 앱과 사용량은 iPhone에만"; from 1.1.0 crash and problem reports leave the device).
4. How it works: three steps, each with a static illustration card (permission, chosen apps and websites, the 25–50 minute lengths), a horizontal row on `md`.
5. Features ×3, alternating: 짧게 쉬기 (break waiting screen), 매일 제한 (daily schedule with lunch window), 집중 모드와 함께 (iOS Focus "공부" on). Each has the feature name as a label, a two-line benefit headline, the body, a one-line note, and a small `PhoneFrame` (`FeatureRow`). 오늘의 기록 was removed on 2026-12-01: 1.1.0 replaced today's history sheet with the 순공 calendar.
   5b. Records (기록, added 2026-12-01 for 1.1.0) under the heading "공부한 시간만, / 하루하루 모아봐요." (the subtitle of the app's calendar sheet), as `bg-secondary` tiles instead of more alternating rows, so the section does not read as three more features: one wide tile for 순공 캘린더 (copy beside the phone from `md` up; month card and grid, 24 selected), then 주간 회고 (summary with day tiles, moment, note to next week) and 홈 화면 위젯 (a home screen with the "오늘 집중" small widget and the "오늘의 제한 계획" medium widget) side by side. Each phone runs off its tile's bottom edge at `h-124`, which keeps the review's note card visible. Mock numbers derive from one data set each in `lib/landing-data.ts` and follow the app's text rules. The mocks keep this page's navy, cream and amber, not the app's 2026-11-23 redesign palette.
6. Privacy: headline "집중은 나의 것. 기록도 나의 것." and three emphasized lines with lucide icons.
7. FAQ: `Accordion`, seven questions; two were added on 2026-12-01: "무료인가요?" (the trial and the one-time unlock) first, so the price is not found after the pitch only, and the problem report last. The Records lead also names the trial and the unlock.

Section headings (how it works, features, privacy, FAQ) are a small label that matches the navigation link, then a headline, then a lead sentence (`SectionHeading`).
Revised on 2026-11-02 after comparing with a v0.dev build of the same prompt: the headlines, feature notes, promise strip, step illustrations, hero line break and caption, footer wordmark, and the flat offset phone shadow (`--phone-shadow`) came from that comparison. The v0 feature cards were not adopted because they show controls the app does not have (a weekday picker). 8. Final CTA: `AppIcon`, "오늘의 집중부터 시작해요." (until 2026-12-01 "출시되면 가장 먼저 알려 드릴게요."), the free everyday layer and the trial in one line, `Button`. 9. Footer: `AppIcon` + "온:공" + "나의 하루에, 온전히.", donminzzi lab, 온음(WarmWake) link, 개인정보처리방침 (`/privacy`), contact email, © donminzzi lab.

Phone screens: the screen subtree is wrapped in `.dark` so it always renders navy + cream + dark amber, like the icon, in both page themes.
`PhoneFrame` takes either `src` (a future 1179×2556 screenshot, `aspect-[1179/2556]`) or children (the reconstructed UI), so a real screenshot can replace the mock later.
Mock strings follow the shipped app (`focus-study/App/FocusView.swift`, `TodayHistoryView.swift`), except the hero buttons, which use the requested "쉬기" / "집중 종료".

States: the page has no data regions.
Copy language: ko.

Assets and decisions to confirm:

- `public/icon.png` is the app icon. All icon uses go through `components/brand/app-icon.tsx`, which renders a labelled placeholder if the file is missing; the favicon is wired the same way.
- Contact email `ydm2790@gmail.com` (from the prep-book-landing footer), kept in one constant in `lib/site.ts`.
- 온음(WarmWake) URL `https://warmwake.donminzzi.kr` (from the warm_alarm README).
- `/privacy` is a short interim page that states only the facts in the request; it needs the user's review before launch.
- No user counts, ratings or improvement figures anywhere.
