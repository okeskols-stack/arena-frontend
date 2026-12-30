# Arena – Design System and Build Guide

Sports community and prediction platform. The layout follows X (Twitter): a three-column shell with a feed. The surfaces follow Facebook: rounded cards, a stories row, reactions and groups. The theme is dark with a red accent.

- **Figma file:** https://www.figma.com/design/tL0F2LdMUVyRvFyS8iSJqt (file key `tL0F2LdMUVyRvFyS8iSJqt`)
- **Pages in the file:** `Foundations` (tokens sheet), `User App` (desktop and mobile screens 01–87), `Tipster, Admin, Settings & Auth` (screens 15–26 and 88–106)
- **Companion file:** `design-tokens.json` (machine-readable tokens, same values as below)
- **Every screen is a top-level frame named `NN · Screen name`.** Use the number to find it.

---

## 1. Stack the design was made for

This matches the uploaded code (`Arena__daniel__FD_-main`).

| Item | Value |
|---|---|
| Framework | React 19 + Vite 5 + TypeScript |
| Routing | `react-router-dom` v7 |
| Styling | Tailwind CSS 3.4 |
| Icons | `lucide-react` (the design uses Lucide icons, 2px stroke) |
| Roles | `user`, `tipster`, `admin` (route guards in `MainLayout.tsx`) |

**Font note:** the code loads **Outfit** (`tailwind.config.js` → `fontFamily.sans`). The Figma design uses **Inter**. Either is fine. To match the Figma exactly, set `sans: ['Inter', 'Outfit', 'sans-serif']`. The weights used are 400, 500, 600, 700 and 800.

---

## 2. Colour tokens

Dark theme only. All colours are Figma variables in the collection `Arena Tokens`.

| Token | Hex | Use |
|---|---|---|
| `bg/app` | `#0A0A0B` | Page background |
| `bg/surface` | `#141517` | Cards, sidebars, modals |
| `bg/surface-2` | `#1C1E21` | Inputs, inner blocks, hover rows |
| `bg/hover` | `#24272B` | Hover and progress tracks, toggle off |
| `border/default` | `#2A2D31` | All 1px borders and dividers |
| `text/primary` | `#F1F3F4` | Main text |
| `text/secondary` | `#8B9196` | Captions, handles, placeholders |
| `text/on-accent` | `#FFFFFF` | Text on red, blue or green fills |
| `brand/red` | `#EF4444` | Primary actions, live, active state |
| `brand/red-soft` | `#3A1618` | Soft red fill (active chip, unread row) |
| `status/green` | `#22C55E` | Wins, free picks, success |
| `status/green-soft` | `#12301F` | Soft green fill |
| `status/blue` | `#3B82F6` | Verified badge, odds, info |
| `status/blue-soft` | `#14233F` | Soft blue fill |
| `status/gold` | `#F5B301` | VIP and premium, pending |
| `status/gold-soft` | `#33270A` | Soft gold fill |

**Colour rules**
- Red means live, the primary action, or the active nav item and tab. Do not use red for decoration.
- Green means win, free, success. Gold means VIP, premium, pending. Blue means verified, odds, info.
- Soft fills (`*-soft`) are for tags and notices. Pair them with their strong colour for text and icons.
- Avatars and team badges use a free colour per person or team, with white initials.

**Tailwind mapping** (add to `tailwind.config.js`; keeps your existing `brand.*` colours working)

```js
colors: {
  arena: {
    bg: '#0A0A0B', surface: '#141517', surface2: '#1C1E21', hover: '#24272B',
    border: '#2A2D31', text: '#F1F3F4', muted: '#8B9196',
  },
  brand: { red: '#EF4444', soft: '#3A1618' },
  status: {
    green: '#22C55E', 'green-soft': '#12301F',
    blue: '#3B82F6',  'blue-soft': '#14233F',
    gold: '#F5B301',  'gold-soft': '#33270A',
  },
}
```

---

## 3. Typography

Font: native system UI first (San Francisco on Apple platforms), then Segoe UI, Inter, Outfit and sans-serif fallbacks. Line height is 1.4 for body copy unless stated.

| Role | Size / weight | Where |
|---|---|---|
| Display | 28–34 / 800 | Auth headings, big numbers (balance 30–40) |
| Page title | 20 / 800 | Header title |
| Card title | 17–19 / 800 | Card headings (`Top tipsters`) |
| Nav label | 18 / 500 (active 700) | Left sidebar |
| Body | 15 / 400, line height 22 | Post text, inputs |
| Strong body | 15 / 700 | Names, row titles |
| Label | 13 / 600 | Form labels, secondary buttons |
| Caption | 12–13 / 400 | Handles, times, helper text |
| Micro | 11 / 700 | Pills and badges |

Numbers (odds, money, scores) use weight 700–800. Currency is Naira: `₦184,500`.

---

## 4. Spacing, radius, borders

- **Spacing scale (px):** 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32
- **Card padding:** 16 (modal 28). **Gap between feed cards:** 12.
- **Radius:** pill buttons and tags `999`, cards `16`, inner blocks `14`, inputs `12`, modals `24`, community avatars `28%` of size (rounded square), user avatars `50%`.
- **Borders:** 1px `border/default`, inside the shape. There are no drop shadows. Depth comes from surface colour only.

---

## 5. Layout rules

### Desktop shell (≥ 1280px, frame width 1440)
Three columns, centred.

| Column | Width | Notes |
|---|---|---|
| Left sidebar | 270 | Logo, nav, red `Post` button, account chip at the bottom |
| Centre feed | 620 | 1px left and right border; header on top; content padding 12 |
| Right rail | 350 | Search, then cards: Live now, Top tipsters, Popular communities |

- **Header:** 20 / 800 title, optional back arrow, optional sub line, optional tabs. Tabs are equal width with a 4px red underline (52px wide) on the active tab.
- **Left nav order:** Home, Explore, Live, Predictions, Videos, Communities, Messages, Notifications, Wallet, Bookmarks, Profile, Settings. Tipsters also get **Dashboard**. Badges (red pill) on Live, Messages and Notifications.
- **Split layouts:** Messages and Group chat use a 380 list plus a 680 chat window instead of 620 + 350. Community detail and Video player put their own panel (chat, up next) in the right rail.
- **Admin:** a different shell with a 260 sidebar, a top bar with search, and a two-column content area (fluid + 380).
- **Auth:** a 720 brand panel (red gradient) and a 720 form side with a 440 card.

### Tablet (768–1279)
Hide the right rail. Keep the left sidebar as icons only (72px).

### Mobile (< 768, frame 390 × 844)
- Top bar (avatar or back, title, actions), content, **bottom nav** (Home, Live, Predictions, Notifications, Profile). Keep `--header-height: 3.5rem` and `--bottom-nav-height: 4rem` from the existing CSS.
- The left menu becomes a **drawer** (screen `M1`), 300px wide.
- Create (`Post` button) becomes a floating red button plus a bottom sheet (screen `M9`).
- Respect safe-area insets at the top and bottom.

---

## 6. Components

Build these once and reuse them. Each is drawn in the Figma frames named in brackets.

**Buttons** (all pill-shaped, 14/700 text, `10 × 18` padding; small = `6 × 14` 13px; large = `14 × 24` 16px)
- `red` primary: fill `brand/red`, white text
- `dark` secondary: fill `bg/surface-2`, border, primary text
- `ghost`: transparent, border
- `white`: fill `text/primary`, dark text (used for `Follow`)
- `soft`: fill `brand/red-soft`, red text
- `gold` and `green`: for Subscribe and Approve
- Icon button: 40px circle with border

**Pill / tag:** fill soft colour, strong text, 11/700, `3 × 8` padding. Variants: `FREE` (green), `VIP` (gold with lock), `LIVE` (red with bolt), role tags, status tags.

**Avatar:** initials on a colour, sizes 24, 32, 36, 40, 44, 48, 56, 72, 88, 96. Optional ring.

**Verified badge:** 18px blue circle with a white check.

**Tabs:** see header rules above. **Filter chips:** pill, active = soft red fill + red border + red text, inactive = `bg/surface-2` + border.

**Card:** fill `bg/surface`, 1px border, radius 16. `CardBox` has a 19/800 title, rows, and an optional red "Show more" link.

**Post card** [01, 13]: avatar, name + verified + optional `Tipster` tag + handle + time + more icon, body, optional extra block (prediction, poll, live match, video), reaction summary, then the action row (reply, repost, like, views, bookmark, share).

**Prediction card** [01, 54, M4]: league + kickoff + `FREE`/`VIP` pill; teams with badges; `PICK` label + pick text + blue odds pill; confidence bar (green fill). Locked version shows a lock, the price and an `Unlock` button.

**Live match card** [01, 03]: red `LIVE 67'` pill; teams and score (30/800).

**Stats bar** [04]: label row (home value, label, away value) above a 6px two-colour bar (red vs blue).

**Input** [many forms]: label 13/600 above; field fill `bg/surface-2`, border, radius 12, padding `13 × 14`; optional left icon; focus = red border. Text area minimum height 70–160.

**Toggle:** 44 × 24, on = red, off = `bg/hover`, white 18px knob.

**Drop zone:** dashed look is drawn as a bordered `bg/surface-2` block with a red upload icon.

**Modal** [17, 36–53, 56, 59, 87]: 24 radius, 28 padding, header with optional icon tile, title 22/800 and close icon; footer buttons right-aligned. Widths: 480–680. On mobile, use a bottom sheet.

**Popover menu** [36, 39]: 260 wide, radius 16, rows with icon + 15/600 text; destructive rows in red.

**Toast** [106]: `bg/surface-2` card with a 32px soft-colour icon tile, title, message, close. Four types: success, error, info, warning.

**Skeleton** [104]: `bg/hover` rounded blocks matching the real layout.

**Empty state** [103]: 64px soft-red icon circle, 20/800 title, 14 muted text, one red button.

**Table rows** [18, 19, 66, 86]: header row on `bg/surface-2` with 12/700 muted labels; rows with 1px bottom border.

---

## 7. Routes and screens

"Exists" means the route is already in the uploaded code. "New" means the Figma design adds a screen the code does not have yet.

### Auth and public

| Route | Screen (Figma frame) | Status |
|---|---|---|
| `/auth` | 22 Login, 23 Sign up | Exists |
| `/auth/otp` | 24 Verify OTP | Exists |
| `/auth/forgot-password` | 25 Forgot password | Exists |
| `/auth/reset-password` | 96 Set new password | New |
| `/onboarding` | 95 Pick sports and teams | New |
| `/terms` | 26 Terms of Service | Exists |
| `/privacy` | 98 Privacy Policy | Exists |
| `/cookie-policy` | 99 Cookie Policy | Exists |
| success states | 97 Account created, password updated, email verified | New |

### Main app (all `user` roles)

| Route | Screen | Status |
|---|---|---|
| `/` | 01 Home | Exists |
| `/feed` | 01 Home (feed variant) | Exists |
| `/explore` | 02 Explore, 68 Sports tab, 69 Search tab, 70 Hashtags tab | New |
| `/search?q=` | 63 Search results | New |
| `/hashtag/:tag` | 64 Hashtag page | New |
| `/team/:id` | 14 Team page | New |
| `/player/:id` | 65 Player page | New |
| `/live` | 03 Live scores | Exists |
| `/live/match/:id` | 04 Match detail | New |
| `/league/:id` | 66 League standings | New |
| `/predictions` | 05 Predictions (Channels and Leaderboard) | Exists |
| `/predictions/:id` | 54 Prediction detail | New |
| `/videos` | 06 Videos | Exists |
| `/videos/:id` | 67 Video player | New |
| `/communities` | 07 Communities | Exists |
| `/communities/:id` | 55 Community detail (feed + chat) | New |
| `/communities/:id/members` | 57 Members | New |
| `/communities/:id/settings` | 58 Community settings | New |
| `/communities/new` | 56 Create community (modal) | New |
| `/messages` | 10 Messages | Exists |
| `/messages/:id` | 60 Group chat | New |
| `/messages/new` | 59 New message (modal) | New |
| `/call/:id` | 61 Voice call, 62 Video call | New |
| `/notifications` | 09 Notifications | Exists |
| `/bookmarks` | 12 Bookmarks | Exists |
| `/post/:id` | 13 Post thread | New |
| `/wallet` | 08 Wallet overview | Exists |
| `/wallet/deposit` | 71 Card, 72 Bank transfer and USSD | New |
| `/wallet/withdraw` | 73 Withdraw | New |
| `/wallet/history` | 74 History | New |
| `/wallet/earnings` | 75 Earnings | New |
| `/wallet/result` | 76 Payment success and failed | New |
| `/profile` | 11 Profile | Exists |
| `/profile/edit` | 31 Edit profile, 32 Upload picture (modal) | New |
| `/profile/followers` | 33 Followers | New |
| `/profile/following` | 34 Following | New |
| `/profile/subs` | 35 Subs tab | New |
| `/user/:name` | 28 User profile (other user) | Exists |
| `/tipster/:name` | 29 Tipster profile, 30 Subscribe sheet (modal) | New |
| `/become-tipster` | 15 Step 1, 88 Step 2, 89 Step 3, 90 Application status | Exists |
| `/unauthorized`, `*` | 105 404, error and offline | Exists |

### Overlays (open on top of any screen)

| Trigger | Screen |
|---|---|
| Post button or Create | 17 Create picker, 41 Post, 42 Prediction, 43 Multi-Bet, 44 Live, 45 Analysis, 46 Betting slip, 47 Screenshot, 48 Video, 49 Subscriber update, 50 Schedule, 51 Poll, 52 Promote |
| Locked pick | 53 Unlock and success (also 17 Premium form) |
| ⋯ on a post | 36 Post menu, 37 Report, 38 Share, 39 Repost and quote |
| Tap an image | 40 Image viewer |
| System | 103 Empty states, 104 Skeletons, 106 Toasts, confirm dialog, bottom sheet |

### Tipster only (`/dashboard`, guard `tipster`)

| Route | Screen |
|---|---|
| `/dashboard` | 16 Tipster dashboard |
| `/dashboard/subscribers` | 91 Subscribers |
| `/dashboard/earnings` | 92 Earnings |
| `/dashboard/payouts` | 93 Payouts |
| `/dashboard/predictions` | 94 My predictions |

### Settings (`/settings/*`)

| Route | Screen | Status |
|---|---|---|
| `/settings` | 20 Settings hub | Exists |
| `/settings/account` | 77 Account | Exists |
| `/settings/account/connected` | 81 Connected accounts | Exists |
| `/settings/account/download-data` | 83 Download your data | Exists |
| `/settings/account/payout` | 85 Payout (tipster) | Exists |
| `/settings/account/channels/:channelId/members` | 86 Members (tipster) | Exists |
| `/settings/account/pricing` | 21 Settings detail (channel pricing section) | Exists |
| `/settings/account/delete` | 87 Delete account (modal) | New |
| `/settings/privacy` | 21 Settings detail (Privacy section) | Exists |
| `/settings/privacy/blocked`, `/settings/privacy/muted` | 84 Blocked and muted | Exists |
| `/settings/notifications` | 21 Settings detail (Notifications section) | Exists |
| `/settings/display` | 79 Display | Exists |
| `/settings/display/language` | 80 Language | Exists |
| `/settings/security` | 78 Security | Exists |
| `/settings/security/sessions` | 82 Active sessions | Exists |

### Admin (`/admin/*`, guard `admin`)

| Route | Screen | Status |
|---|---|---|
| `/admin` | 18 Admin dashboard | Exists |
| `/admin/pricing` | 19 Verification, reports and pricing | Exists |
| `/admin/users/:id` | 100 User detail | New |
| `/admin/verification/:id` | 101 Verification review | New |
| `/admin/reports/:id` | 102 Report detail | New |

### Mobile screens (390 × 844, to the right of the desktop screens on `User App`)
`27` Home, `M1` Menu drawer, `M2` Live, `M3` Match detail, `M4` Predictions, `M5` Wallet, `M6` Notifications, `M7` Chat, `M8` Profile, `M9` Create sheet, `M10` Login.

---

## 8. Behaviour rules

- **Tabs** switch content on the same route (use a query param, for example `?tab=stats`) so the back button works.
- **Locked content:** a `VIP` pick shows the lock state until the user unlocks it (one-off price) or subscribes to the tipster. After unlocking, show screen 53's success state, then reveal the pick.
- **Live picks** lock automatically at the time shown on the form (default 75').
- **Wallet:** every spend (unlock, subscribe, promote) shows the wallet balance and a `Pay from wallet` row. Failed payments show screen 76 and never charge the user.
- **Destructive actions** (delete post, delete account, remove) always use the confirm dialog from screen 106. Delete account requires typing `DELETE`.
- **Role-based nav:** show `Dashboard` only for `tipster`. Admin uses its own shell.
- **Loading:** show skeletons (104) for feeds and lists, not spinners. **Empty:** use 103 patterns. **Errors:** use 105 for pages and toasts for actions.
- **Accessibility:** touch targets at least 44px on mobile (`min-w-touch` already exists in the Tailwind config). Never use colour alone for status; pair it with text or an icon.

---

## 9. Suggested build order

1. Establish responsive tokens and the cross-platform app shell.
2. Refine the shared shell: `Sidebar`, `Header`, `RightSidebar`, mobile bottom navigation and drawer.
3. Build and standardize the shared components in section 6.
4. Refine screens in this order: Home, Live and Match, Predictions and Prediction detail, Profile and tipster profile, Wallet flows, Create flows, Communities, Messages, Explore, Settings, Tipster dashboard, Admin, Auth.
5. Implement new routes from section 7 only after their required product behaviour and data contracts are defined.


---

## 10. Cross-platform app design foundation

The visual language is iOS-inspired, not iOS-exclusive. Arena remains a responsive web application and must work in current desktop and mobile browsers on Apple, Android, Windows and other supported platforms.

### Platform adaptation

- **Phones:** compact top bar, bottom navigation, safe-area spacing, 44px minimum touch targets, full-width sheets and one-column content.
- **Tablets (768–1279px):** compact icon navigation rail, fluid central content and no permanently reserved right rail.
- **Desktop (1280px and wider):** expanded navigation, central content column and optional contextual right rail. Use available width without stretching reading-heavy content.
- **Large desktop:** keep the content hierarchy centred and capped; do not enlarge every card and text element simply because the viewport is wider.

### Foundation tokens

The current implementation defines the core tokens in `src/index.css` and exposes the semantic palette through `tailwind.config.js`.

| Token | Value | Purpose |
|---|---|---|
| App background | `#0A0A0B` | Main canvas |
| Surface | `#141517` | Cards and panels |
| Raised surface | `#1C1E21` | Inputs and nested surfaces |
| Hover surface | `#24272B` | Hover and pressed context |
| Border | `#2A2D31` | Dividers and outlines |
| Primary text | `#F1F3F4` | Main content |
| Secondary text | `#8B9196` | Supporting content |
| Accent | `#EF4444` | Primary action and active state |
| Soft accent | `#3A1618` | Subtle active backgrounds |

### Interaction and accessibility

- Prefer restrained transitions and clear pressed, hover, focus and disabled states.
- Respect `prefers-reduced-motion`.
- Keep keyboard focus visible.
- Use semantic buttons and links with accessible names.
- Keep touch targets at least 44px.
- Respect device safe areas without making desktop layouts unnecessarily inset.
- Do not rely on colour alone to communicate status.
- Use native system typography where available, with web-safe fallbacks.

### Implementation boundary

This design foundation changes presentation and responsive layout only. It does not authorize changes to authentication rules, role permissions, API contracts, database models, payment logic or server-side business rules. Any UI work that exposes a missing backend capability must remain clearly identified as a frontend state until that capability is separately implemented.


---

## 11. First nine screens – implementation notes

The first nine user-facing screens have received the initial responsive UI pass on the `ios-inspired-cross-platform-ui` branch:

1. **Home:** sport filter chips now narrow the sample feed by its existing sport tags; the existing feed, post and media interactions remain local preview behaviour.
2. **Explore:** the Explore screen is now registered in the application routes. Trending counts, team/player listings and sport categories remain sample content.
3. **Live:** match tabs and fixture cards remain available; the right rail includes a live-match preview. Fixture scores and clocks are illustrative, not a live data provider.
4. **Match details:** selected fixture IDs now resolve to the matching preview fixture, including shareable `/live/match/:id` routes. Only the original sample fixture has commentary/statistics; other fixtures explicitly show unavailable-detail states. Live chat remains local preview state.
5. **Predictions:** channel and leaderboard UI remains sample content. Subscription, prediction settlement and wallet charging are not connected.
6. **Videos:** the video feed uses the existing feed service; upload and hosting are not connected.
7. **Communities:** discovery and detail interactions remain local preview state; membership and chat are not persisted.
8. **Wallet:** sample balances and transactions are labelled as preview data. Deposit and withdrawal controls are disabled until a payment backend is connected.
9. **Notifications:** sample activity is labelled as preview data and notification rows use keyboard-accessible button semantics.

The shared palette has been normalized across these screens. The mobile navigation now follows the five-item design (Home, Live, Predictions, Notifications, Profile).

**Important boundary:** this phase is a frontend presentation and navigation pass. It does not provide real-time sports data, persistent social interactions, notification delivery, community messaging, prediction settlement, or payment processing. Those require separately configured backend services and data contracts.


---

## 12. Remaining application screens – UI/UX pass

The follow-up pass extends the same visual system and route coverage to the rest of the screens already present in the frontend:

- **Profiles and social detail:** own profile, public user profile, post thread, team detail and player profile.
- **Creator and role workspaces:** become-a-tipster flow, tipster dashboard and admin dashboard.
- **Saved content and conversations:** bookmarks and messages.
- **Settings:** settings hub, account, privacy, blocked and muted accounts, connected accounts, notifications, display, language, security, active sessions, downloads, payout account, channel settings, channel members and subscription pricing.
- **Administration:** platform pricing and dashboard surfaces.
- **Authentication and supporting pages:** sign-in/sign-up, password recovery, OTP and legal information.
- **Standalone feed:** aligned with the shared palette.

The main application now exposes direct frontend routes for /teams/:teamId, /players/:playerId and /posts/:postId in addition to the existing nested interactions. These routes render the current sample UI content and are intended as navigation/presentation entry points.

### Frontend-only rule

This repository's assigned scope is UI/UX and frontend navigation. Do not add or modify backend services, API integrations, database schemas or migrations, authentication providers, server functions, payment processing, webhooks, external sports-data connections or persistent notification/message infrastructure. Keep existing service interfaces untouched. Use existing frontend state and clearly labelled preview content for demonstrations. Do not imply that sample values are live or persisted.

Any controls that would normally require a remote service must remain visual/local preview interactions, or be visibly disabled with a concise explanation. A missing service is not permission to create one in this repository.
