# Arena Navigation & Interaction Audit

**Branch:** `ios-inspired-cross-platform-ui`  
**Scope:** Frontend navigation and local UI interactions only.  
**Verification level:** Static source and route audit. A production build and browser click-through have not been run in this environment.

## Navigation rules

- The Home page is the main discovery feed.
- Social opens the separate social feed.
- A user's avatar or name opens that user's public profile.
- A post card, comment count, or discussion action opens the related post thread.
- Team, player, match, and video cards open their corresponding detail views.
- Filters, tabs, follow controls, likes, reposts, bookmarks, and community join controls remain local UI state unless a backend is connected.
- Controls that require unavailable remote services are disabled or explicitly labelled as preview-only. They must not imply that a remote action was completed.

## Authentication and legal pages

| Control/page | Route | Status |
|---|---|---|
| Sign in / sign up | `/auth` | Registered |
| OTP verification | `/auth/otp` | Registered |
| Forgot password | `/auth/forgot-password` | Registered |
| Privacy Policy | `/privacy` | Registered |
| Cookie Policy | `/cookie-policy` | Registered |
| Terms of Service | `/terms` | Registered |

Password-reset confirmation remains within the existing forgot-password flow. A separate `/auth/reset-password` route is not registered, and no visible control currently links to it.

## Global navigation

| Control | Destination | Status |
|---|---|---|
| Home | `/` | Connected |
| Social | `/feed` | Connected |
| Explore | `/explore` | Connected |
| Live | `/live` | Connected |
| Predictions | `/predictions` | Connected |
| Videos | `/videos` | Connected |
| Communities | `/communities` | Connected |
| Messages | `/messages` | Connected |
| Notifications | `/notifications` | Connected |
| Wallet | `/wallet` | Connected; payment actions are preview-disabled |
| Bookmarks | `/bookmarks` | Connected |
| Profile | `/profile` | Connected |
| Settings | `/settings/*` | Connected |
| Tipster Dashboard | `/dashboard` | Connected; tipster role required |
| Admin Dashboard | `/admin` | Connected; admin role required |

The mobile bottom navigation exposes Home, Live, Predictions, Notifications, and Profile. Social and the remaining destinations are available from the navigation drawer/sidebar.

The global header's Messages and Notifications controls open `/messages` and `/notifications`. The sidebar profile control and the Home composer avatar open `/profile`. The Create Post control returns to Home and opens the composer.

## Home and Social feed

| Control | Destination or action | Status |
|---|---|---|
| Post author avatar/name | `/user/:name` | Connected |
| Post body/card | `/post/:postId` | Connected; clicked post is passed as route state |
| Comment/reply action | `/post/:postId` | Connected |
| Like | Local preview toggle | Connected |
| Repost | Local preview toggle/count | Connected |
| Bookmark | Local preview toggle | Connected |
| Share | Share sheet; copies the post URL or opens device/app sharing | Connected |
| More (ellipsis) | Post options sheet/dialog | Connected |
| Repost from More | Local repost count update | Connected |
| Quote post | Adds a local quoted-post preview to the feed | Connected |
| Report, mute, unfollow, not interested | Local preview state only | Connected as preview interactions |
| Composer Photo/Video/Poll | Opens local picker/preview or poll creator | Connected |
| Composer avatar | `/profile` | Connected |
| Composer Emoji/Location | Disabled with an availability explanation | Intentionally unavailable |

The Social navigation item opens the separate `/feed` feed page. Feed author links, match cards, and trending tags use the same public-profile, match-detail, and Explore destinations as Home.

## Other feed card types

- Prediction card author → `/user/:name`; View prediction → `/predictions/:predictionId`; match → `/live/match/:id`; comments → `/post/:postId`.
- Prediction card like, repost, and bookmark → local preview state; Share → share sheet; More → post options menu.
- Analysis card author/match → public profile/match; comments → post thread; repost/bookmark/like → local preview state; Share → share sheet; More → post options menu.
- Recommended-user card avatar/name/View Profile → public profile; Follow and Like → local preview state.
- Trending card topic/Explore/comments → Explore hashtag search; Share → device share or clipboard.

## Profiles and post threads

| Control | Destination or action | Status |
|---|---|---|
| Home/feed author avatar or name | `/user/:name` | Connected |
| Own profile avatar in navigation/composer | `/profile` | Connected |
| Public profile post card | `/post/:postId` | Connected |
| Tipster profile alias | `/tipster/:name` | Connected to public profile preview |
| Public profile comment action | `/post/:postId` | Connected |
| Public profile repost/like/bookmark | Local preview state | Connected |
| Public profile share action | Share sheet with post URL | Connected |
| Profile followers/following people | `/user/:name` | Connected |
| Followed tipster avatar/name | `/user/:name` | Connected |
| Subscription tipster avatar/name | `/user/:name` | Connected |
| Public profile Share/Copy Link | Device share or clipboard | Connected |
| Post thread author/commenter avatar/name | `/user/:name` | Connected |
| Post thread comment/reply | Focuses the local reply composer | Connected |
| Post thread repost/like/bookmark | Local preview state | Connected |
| Post thread share | Share sheet with thread URL | Connected |
| Post thread More | Post options sheet/dialog | Connected |
| Post thread image/emoji reply tools | Disabled with availability explanations | Intentionally unavailable |

Post links opened without route state use a clearly labelled generic community preview. This is not a persisted post lookup.

## Explore, sports, and matches

| Control | Destination | Status |
|---|---|---|
| Team search result | `/team/:teamId` | Connected |
| Player search result | `/player/:playerId` | Connected |
| Trending topic/hashtag | `/search?q=%23tag` | Connected |
| Hashtag route alias | `/hashtag/:tag` | Connected |
| Sports category | Switches to the matching local Explore search filter | Connected |
| Team squad player | `/player/:playerId` | Connected |
| Team fixture/result | `/live/match/:id` | Connected |
| Player's team link | `/team/:teamId` | Connected |
| Live match card | `/live/match/:id` | Connected |
| Legacy match link alias | `/match/:id` | Connected |

Team/player detail screens use sample preview records. Their navigation is connected, but their data is not live sports data.

## Video cards and player

| Control | Destination or action | Status |
|---|---|---|
| Video author avatar/name | `/user/:name` | Connected |
| Video title | `/videos/:videoId` | Connected |
| Video discussion/comments | `/post/:postId` | Connected |
| Video match chip | `/live/match/:id` | Connected |
| Video play/pause, seek, mute | Local player controls | Connected |
| Video like/repost/bookmark | Local preview state | Connected |
| Video share | Device share or clipboard URL | Connected |
| Video More (ellipsis) | Video options menu with repost, open discussion, share, report, mute and feed preferences | Connected |
| Video list author/match/tag callbacks | Profile, match, and Explore routes | Connected |

The video detail route reuses the existing video card/player component and filters the feed to the requested video ID. If a mock record contains a placeholder URL, the card falls back to one of the existing sample sports clips. Video hosting and user uploads are not connected.

## Communities, messages, notifications, and wallet

| Area | Control | Destination or action | Status |
|---|---|---|---|
| Communities | Community card | `/communities/:communityId` | Connected |
| Communities | Community detail back | `/communities` | Connected |
| Communities | Member avatar/name | `/user/:name` | Connected |
| Communities | Comment action | `/post/:postId` | Connected |
| Communities | Like/repost/join/chat | Local preview state | Connected |
| Communities | Post options | Disabled with preview explanation | Intentionally unavailable |
| Communities | Share | Device share with community post URL | Connected |
| Messages | Conversation selection | `/messages/:chatId` | Connected |
| Messages | Voice/video call controls | Disabled with availability explanation | Intentionally unavailable |
| Messages | Send/reaction/clear sample messages | Local conversation preview state | Connected as preview interactions |
| Messages | Search/report/delete conversation actions | Local notice or explicitly unavailable; no remote action is claimed | Preview-only |
| Messages | Conversation back | `/messages` | Connected |
| Notifications | Post likes/comments/reposts | `/post/preview-post` | Connected to preview thread |
| Notifications | Follows | `/user/:name` | Connected |
| Notifications | Match alerts | `/live` | Connected |
| Notifications | Prediction/tipster alerts | `/predictions` | Connected |
| Wallet | Overview/deposit/withdraw/history/earnings tabs | `/wallet` and `/wallet/:walletTab` | Connected; content is local preview |
| Wallet | Deposit/withdraw submit | Disabled with preview explanation | Intentionally unavailable |
| Predictions | Emoji and voice composer controls | Disabled with availability explanation | Intentionally unavailable |

Messages and community chat are local UI previews; they do not send or persist remote messages.

## Settings, tipster, and admin

- Settings hub links open their corresponding `/settings/*` pages. Back controls return to the settings hub or parent settings page.
- Tipster dashboard links open Predictions, the dashboard, channel members, and Profile.
- Admin dashboard quick actions open Users, Tipster Verification, Reports, and Pricing.
- Admin review list rows select a local record and show its detail panel. Status changes are local preview state.
- Admin View Logs and Emergency Controls are disabled because no backend/system controls are connected.
- Subscription management and the full tipster directory remain disabled in preview where no corresponding screen/service exists.

## Compatibility route aliases

These aliases are retained so existing or older links resolve to the intended page:

- `/match/:id` → Live match page
- `/team/:teamId` and `/teams/:teamId` → Team detail
- `/player/:playerId` and `/players/:playerId` → Player detail
- `/messages/:chatId` → Selected conversation thread
- `/communities/:communityId` → Community detail
- `/post/:postId` and `/posts/:postId` → Post thread
- `/tipster/:name` → Public profile preview
- `/wallet/:walletTab` → Wallet tab view

## Design routes not exposed as active destinations

The following routes from the broader design plan are not registered as active destinations because there is no corresponding screen or connected service in this frontend-only scope, and no enabled control should navigate to them:

- `/league/:id`
- `/communities/:communityId/members`
- `/communities/:communityId/settings`
- `/messages/new`
- `/call/:id`
- `/wallet/result`
- `/auth/reset-password`

Profile editing, followers/following/subscriptions, and wallet tabs remain in-page panels or tabs where those controls already exist. Call controls and payment submission are disabled rather than pretending those flows work.

## Audit limitations

This review checked the registered route table, navigation callbacks, visible action controls in the primary feed/profile/video/sports/admin/settings flows, and disabled controls that depend on missing services. It is a static source audit, not a successful production build or end-to-end browser test. The wallet payment-result route is not exposed because payment submission is disabled in this frontend-only build. No backend, API, database, authentication provider, payment processor, webhook, or external sports-data integration was added or changed.
