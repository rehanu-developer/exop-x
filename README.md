# ExOP X website — Phase 3

A one-page, responsive website in plain HTML, CSS, and vanilla JavaScript. No dependencies or build step.

## Open it

Open `index.html` directly, or serve this folder with a static web server. For example, run `python -m http.server 4173 --bind 127.0.0.1` from this folder and visit `http://127.0.0.1:4173`.

## Files

- `index.html`: page content, metadata, accessible SVG icons, and ten tutorial slots.
- `style.css`: dark styling with EXOPAI blue accents, responsive layouts, focus states, and reduced-motion behavior.
- `script.js`: reply and save demos, navigation, dialogs, videos, and scroll reveals.
- `config.js`: price, currency, Stripe Payment Link, support address, and recordings.
- `assets/favicon.svg`: static star favicon; replace if needed.
- `assets/og-image.png`: 1200 × 630 social preview.
- `assets/og-image.svg`: editable source for the social preview.

## Brand colors

The dark background uses the extension’s neutral surfaces. Brand accents are `#1788D4` (light) and `#1748D4` (dark), defined at the top of `style.css`. Primary actions use dark blue with white labels. Light blue is used for branding, highlights, links, and keyboard focus.

## Configuration

Set `checkoutUrl` in `config.js` to your HTTPS Stripe Payment Link (`buy.stripe.com` or `checkout.stripe.com`). All purchase buttons share it. An empty or invalid URL opens an honest preview notice. No payments can be collected until the link is supplied.

Change `price` and `currency` in the same file to update every visible price. Keep the static title, metadata, and social-preview image consistent with the final price: crawlers may not run JavaScript.

Replace the `example.com` URLs in the Open Graph and Twitter tags with absolute URLs on your actual public domain. Add a canonical link once the production URL is known.

The support address is `team.exopai@gmail.com`. The current copy offers a 7-day license refund and includes future updates. The update-delivery method remains an explicit prelaunch placeholder in the FAQ.

## Recordings

Each of the ten video entries has an ID matching its slot in the HTML. Set `url` to a YouTube, Vimeo, or MP4/WebM/OGG URL. Relative video paths also work, for example `assets/install.mp4`. An optional `poster` URL replaces the illustrated thumbnail. You can edit each video's title and description in the HTML.

Unconfigured videos are clearly marked “Recording coming soon” and cannot be played. Configured recordings load only after the visitor clicks Play. Closing the dialog stops playback. No embed is loaded in the background.

For self-hosted recordings, an optional `captions` array supports WebVTT tracks:

```js
{ id: "install", url: "assets/install.mp4", poster: "assets/install-poster.jpg",
  captions: [{ src: "assets/install-en.vtt", lang: "en", label: "English" }] }
```

Supply captions through YouTube/Vimeo when using those services. Relative caption paths work best from a local or hosted HTTP server.

## What this site does

The Generate demo cycles through explicitly labeled sample replies. The text can be edited. The Save demo supports tags, a note, editing, and removal. Demo content lives only in memory and resets on refresh. No AI requests, API keys, or analytics are used by the demos.

Google Fonts loads Geist, Geist Mono, and Poppins, with system fallbacks. Configured video providers receive requests only when a visitor plays their recording (custom remote poster images are requested when loaded).

## Product delivery

The approved copy describes an automatic product email sent to the buyer after payment. A static website cannot verify Stripe payments or send that email on its own. Connect fulfillment to successful payments through your chosen delivery service or server-side automation. A Stripe receipt alone is not the product-delivery integration. Never put Stripe secret keys, AI keys, or email credentials in these public files.

No payment link, real recordings, email fulfillment, analytics, or public deployment has been configured in Phase 3. The launch checklist is the next approval-gated phase.

## Validation

The local browser review passed 41 checks in an isolated Chrome session, including the editable reply demo, animation cancellation, Save/edit/remove, safe note rendering, mobile navigation, checkout fallback and configuration, video dialog creation and cleanup, FAQ controls, reduced motion, and opening the HTML directly. Layouts were checked for horizontal overflow at 12 widths from 320px to 1920px. Desktop and mobile screenshots were inspected. No JavaScript runtime errors were reported. Real Stripe payments, product delivery, and supplied video playback await their actual configuration.
