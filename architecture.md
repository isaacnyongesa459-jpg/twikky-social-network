# Twikky architecture

## Product architecture

Twikky is a frontend-first social networking application with one shared React application used by the browser/PWA and by the Capacitor Android shell. The current data layer is intentionally local: posts, comments, reactions, friends and profile edits are persisted in `localStorage`, while the temporary open-access session stores only a minimal non-credential identity in `sessionStorage`. Login and registration currently accept any values and never send or persist submitted credentials; a future secure authentication service can replace this boundary without changing screen components. Major surfaces also include clearly marked seeded preview records so the app feels complete on first launch.

The application uses Vite + React + JavaScript, `lucide-react` for icons, and CSS custom properties for the black-and-gold visual system. View navigation is handled by stable browser paths (`/home`, `/friends`, `/messages`, `/alerts`, `/reels`, `/profile`, `/groups`, `/pages`, `/events`, `/saved`, `/settings`, `/professional`) with a small history adapter in `src/App.jsx`. The main shell uses a compact app-header row followed by a five-item top navigation row; the hamburger opens the separate Menu/Hub drawer for secondary features and account controls. The browser build is a PWA through `vite-plugin-pwa`; Android wraps the same `dist` output through Capacitor with package ID `com.twikky.social`.

## Design direction

### Design Movement

High-contrast mobile social utility: a restrained neo-brutalist editorial shell softened by approachable rounded cards.

### Core Principles

1. **Signal before decoration** — content, reactions and people are always more prominent than chrome.
2. **Gold is earned** — the yellow accent marks actions, selection and energy, not every surface.
3. **Edge-to-edge momentum** — mobile navigation stays close to the thumb and desktop layouts open into a calm two-column rhythm.
4. **Human texture** — initials, real photo assets, concise status copy and compact metrics keep the interface social rather than sterile.

### Color Philosophy

Near-black (`#080808`) is the default canvas, allowing the gold brand color (`#FFD400`) to feel like a live signal. Charcoal cards are close enough to the canvas to preserve density while still giving touch targets clear boundaries. White is reserved for primary text and warm greys for supporting information so the visual hierarchy survives small screens.

### Layout Paradigm

A persistent app rail and a content well rather than a centered marketing grid. On mobile the rail collapses into two compact top rows: the app header and the five-item main navigation. Secondary destinations remain in the separate Menu/Hub drawer. The feed uses a readable single column, while desktop adds a secondary rail for trends and suggested people without stealing attention from posts.

### Signature Elements

- A clipped-corner Twikky mark: black square, gold ring, and white `T` glyph.
- Gold hairline dividers and selected nav pills that look like active signal paths.
- Metric rows and reaction chips that keep engagement visible without turning the feed into a dashboard.

### Interaction Philosophy

Actions respond immediately and stay local: tap Like, choose a reaction, add a comment, follow a friend, edit a profile, or create a post and the UI updates in place. Small stateful feedback is preferred over modal interruptions. Uploads preview directly inside the composer or Reel composer.

### Animation

Use short, low-amplitude transitions only for view changes, menus and reaction pickers. Avoid continuous motion. The app should feel fast on low-end Android devices; respect reduced-motion preferences and keep all transitions under 220ms.

### Typography System

Use `Inter` with system fallbacks for compact UI labels, paired with a heavier display weight for section titles. Headings are tight and high-contrast; body copy stays at 14–16px with 1.5 line height. Uppercase micro-labels use letter spacing sparingly.

### Brand Essence

A focused social home for people who want real connection without the noise. Personality: energetic, direct, warm.

### Brand Voice

Headlines are concise and active. CTAs sound inviting rather than sales-led.

- “Stay in the loop.”
- “Share something worth remembering.”

### Wordmark & Logo

The mark is a rounded black tile with a gold orbit ring around a white `T`, paired with a bold lowercase `twikky` wordmark. It reads clearly in a launcher icon, splash screen, rail header and compact mobile top bar.

### Signature Brand Color

Twikky Gold `#FFD400` — bright enough to be unmistakable against black, warm enough to feel social rather than warning-coded.

## Future backend seams

### Seeded preview boundary

- Seed arrays in `src/App.jsx` provide first-launch stories, feed posts, conversations, reels, friends, alerts, groups, pages and search results.
- Seeded records are presentation fixtures, not accounts or backend data, and the UI labels them as seeded preview content.
- Reconciliation is additive: existing local posts and friends are retained, while missing seeded records are appended by stable IDs. This keeps genuine local activity intact and allows the fixture layer to be removed or replaced when a real data service arrives.

- `src/lib/storage.js` is the local persistence seam; replace its operations with API calls when backend approval arrives.
- Media objects use preview URLs now and can later map to object-storage IDs.
- `src/lib/navigation.js`-style path handling can be kept while authentication and server-side route protection are introduced.
- Capacitor native capabilities remain optional at runtime and can later connect to push notifications, camera, gallery and deep links.
