# Twikky requirements

## Experience

- Twikky is a polished social networking frontend with a black/charcoal/gold visual identity.
- The website is responsive for desktop and mobile browsers, installable as a PWA, and usable as a real Android application through Capacitor.
- The product must remain functional with guest access and local preview data while backend work is pending.
- User-facing UI must not use sample-access labels or similar wording.

## Access and onboarding

- Welcome screen with a concise product message, monetisation announcement, referral announcement and Twikky AI coming-soon action.
- Login fields for email/phone and password, forgot-password link, and create-account action.
- Registration fields for first name, last name, phone, email, password and optional referral code.
- Continue as Guest creates or restores a local preview session without requiring credentials.
- Temporary development access is intentionally open: registration and login accept any entered values without verification, credential matching or password-complexity rules and proceed directly to the Home feed.
- Temporary access stores only a minimal non-credential session in `sessionStorage`; submitted email, phone and password values are never persisted or sent externally and are cleared when the browser session ends.
- This open-access mode is a frontend-only development boundary, separate from future secure authentication, accounts, payments and referral processing.

## Core social surfaces

- Home feed with top navigation, post composer, public audience indicator, photo/image/video support, stories, reaction controls, comments, share and post options.
- Home Stories are a rectangular, horizontally scrollable 16-card carousel directly beneath the composer: one Create Story card plus 15 clearly labeled sample updates with portrait proportions, badges and readable captions.
- Every Story card is interactive. Create Story opens a local story composer; sample stories open a full-screen viewer with progress indicators, profile header, close control and left/right navigation.
- Reactions include Like, Love, Fire, additional reactions and Trophy, with local counts.
- Dedicated Reels surface with Following/Trending tabs, record/upload affordances, preview, caption, hashtag, audience selector, post action and vertical viewer controls.
- Main navigation is always a five-item top row directly below the app header: Home, Friends, Messenger, Notifications and Videos/Reels, with gold active state and unread badges.
- The app header is a separate top row with the Twikky logo at left and Create, Search and Hamburger actions at right; the hamburger opens the separate Menu/Hub containing additional features, shortcuts, account options and settings.
- Desktop side navigation includes profile, friends, messages, groups, reels, games, pages, saved, events, birthdays, feeds, Twikky AI, professional mode, settings and logout.
- Functional local screens for profiles, friends, messaging, groups, pages, events, notifications, saved posts, settings and professional mode.

## Local functionality

- Persist suitable UI state with `localStorage`; keep temporary access session state in `sessionStorage` only.
- Local post creation, comments, reactions, friend interactions, profile editing, messaging and media previews must work without a backend.
- Local image and video uploads should preview in the relevant composer.
- Responsive menus must not overlap content or introduce horizontal scrolling.
- Every major surface should open with realistic local preview content: stories, feed posts, conversations, reels, friend profiles, alerts, groups, pages and search results.
- Preview records must be clearly marked in the interface as seeded preview content, remain removable/replacable later, and must never overwrite genuine user-created local records.

## Branding and mobile packaging

- Application name: Twikky.
- Android package ID: `com.twikky.social`.
- Shared React frontend packaged with Capacitor.
- PWA manifest, icons, splash-screen assets, black-and-gold status-bar theme and Android back-button handling are included or prepared.
- Camera/gallery and push-notification integration points are documented and prepared for future native implementation.
- Android Studio project and signed APK instructions are delivered when the native project can be generated successfully.

## Scope boundary

- No real backend, database, authentication provider, payment flow or referral payout is implemented in this frontend phase.
- Monetisation and referral copy is announcement-only.
- Do not claim an APK exists unless an actual Android build succeeds.
