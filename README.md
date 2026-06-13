# AMER 24/7 — Next.js App

The full AMER 24/7 mobile prototype, converted from the HTML/Babel UI kit to a
**Next.js 14 (App Router)** project. Every screen is included — nothing was dropped:

- **Splash** — scroll-scrubbed 363-frame cinematic hero (Apply / Explore / Skip)
- **Home** — greeting, search, 4 hero quick-actions (Apply · Track · Book · Support),
  activity tracker, Explore Services grid, promo, Visa-for-Travellers marquee,
  24/7 Courier, live stats, auto-scrolling Partners marquee, footer
- **Login** — phone OTP + email sign-in/register, UAE PASS, Google/Apple
- **Services** hub list → **Service hub** (category → service boxes) → **Form** (A/B/C/D) → **Success**
- **Track applications** — expandable live timeline cards
- **Book an appointment** — service / branch / date / time-slot picker
- **Support** — contacts, hours, FAQ, socials
- **Account** — Personal information (editable), Documents, My applications,
  Payment methods (add/remove), Notifications, Start application, Sign out

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.jsx        Root layout (loads globals.css, Outfit font)
  globals.css       Design-system tokens + base + core + screen styles (one file)
  page.jsx          App shell — device frame, screen router, tab bar
components/
  icons.jsx         Stroke icon set (AmerIcons)
  helpers.js        money / haptic / greet / I (icon render)
  ui.jsx            Button · SegmentedControl · Input
  catalog.js        Service catalog + form definitions (AMER)
  StatusBar.jsx
  SplashScreen.jsx
  HomeScreen.jsx
  sections.jsx      VisaChecker · LiveStats
  login.jsx         LoginScreen · ApplicationTracker
  hub.jsx           HubScreen · ServicesScreen · SupportScreen · AccountScreen
  account.jsx       TrackScreen · BookScreen · AccountDetail (+ sub-screens)
  FormScreen.jsx    FormScreen · DoneScreen
public/
  assets/           logos + images
  hero-bg-fr/       363 cinematic hero frames
```

## Notes

- Hero frames load from `public/hero-bg-fr/`. The splash streams all 363 frames and
  scrubs them to scroll — identical behaviour to the original.
- The font (Outfit) is pulled from Google Fonts in `globals.css`. Swap in self-hosted
  `.woff2` (or `next/font`) for fully offline use.
- This is a client-rendered single-page experience (`app/page.jsx` is a client component).
