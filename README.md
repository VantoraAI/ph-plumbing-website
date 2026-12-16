# Ph Plumbing & Heating Services Ltd: website

A fast, static, lead-generation site built for calls, WhatsApp messages and quote requests.
It has no framework and no dependencies. A small Node script builds 23 pages into `dist/`.

```
node src/build.js        # build → dist/
npm run dev              # build + preview at http://localhost:4321
```

Upload the contents of `dist/` to any host (Netlify, Vercel, Cloudflare Pages or Apache/cPanel).
Config files for each host (`vercel.json`, `_headers` and `.htaccess`) are copied into `dist/` automatically.

## Where to edit things

| What | File |
|---|---|
| Business details: phone, address, postcode, hours, company no., banner on/off, placeholder highlighting | `src/data.js` → `site` |
| Service page copy (7 pages) | `src/data.js` → `services` |
| Area page copy (6 pages) | `src/data.js` → `areas` |
| Home FAQs (also output as FAQ schema) | `src/data.js` → `homeFaqs` |
| Form endpoint, reCAPTCHA, GA4, Google Ads, review rating schema | `src/config.js` |
| Layout, sections, other pages (reviews, projects, about, contact, legal) | `src/build.js` |
| Styles / behaviour | `src/assets/css/styles.css` (inlined at build), `src/assets/js/main.js` |

## Launch checklist

Every missing fact is shown on the site as a yellow **[PLACEHOLDER]**. Fill them in, then set
`showPlaceholders: false` in `src/data.js` to remove the highlighting.

1. **Postcode.** This must match the Google Business Profile exactly (`site.postcode`).
2. **Domain.** Set `site.url` (used for canonical URLs, sitemap, schema and Open Graph).
3. **Form → email.** Create a free form at formspree.io with phutchins07@gmail.com as the recipient.
   Turn on reCAPTCHA in Formspree and paste the endpoint into `config.formEndpoint`.
   Until you do, the form falls back to opening the visitor's email app, pre-filled to phutchins07@gmail.com.
   Formspree's free plan doesn't accept file uploads, so photo attachments need a paid plan.
   Alternatively, use any service that accepts a multipart POST.
4. **reCAPTCHA v3 site key** → `config.recaptchaSiteKey`. It only loads once someone starts the form.
   A honeypot field and a minimum fill-time check are already built in.
5. **GA4 ID and Google Ads conversion labels** → `config.js`. They load only after cookie consent.
6. **Gas Safe number and logo.** Only list gas/boiler work you're registered for.
7. **Real Google reviews.** Replace the review cards in `build.js` (`reviewCard`), add the review link,
   then set `config.aggregateRating` to output star-rating schema.
8. **Confirm these:** emergency/out-of-hours policy, company number, years trading, guarantee terms,
   service list details (powerflushing, full bathrooms, maintenance contracts), and the full service area.
9. **Photos.** Swap each striped "Photo placeholder" box for a real WebP image with explicit size:
   `<img src="/assets/img/van.webp" width="1200" height="900" loading="lazy" alt="Ph Plumbing & Heating van in Yealmpton">`
   (omit `loading="lazy"` for images in the first screen). Replace the project captions marked [EXAMPLE].
10. **Logo.** `src/assets/img/logo.svg` / `favicon.svg` and the header mark in `build.js` (`logoMark`) are stand-ins.
11. **Legal.** Have the privacy policy reviewed, and add the date and ICO number.

## Tracking events (dataLayer + gtag)

| Event | When it fires |
|---|---|
| `phone_click` | Any tel: link (`link_location` = header, hero, mobile-bar, etc.) |
| `whatsapp_click` | Any WhatsApp link |
| `quote_open` | Any "Free Quote" button |
| `form_start` | First interaction with a form |
| `form_step` | Step 2 and step 3 shown (`step`) |
| `form_submit` | Successful submission |
| `generate_lead` | Successful submission (GA4 recommended event) |
| `form_error` | Submission failed |

In GA4, mark `phone_click`, `whatsapp_click` and `generate_lead` as key events.
For Google Ads, map events to conversion labels in `config.adsConversions`.
Events are also pushed to `dataLayer`, so Google Tag Manager works too.

## Performance

Mobile Lighthouse (local) scored Performance 99–100, Accessibility 100, Best Practices 100 and SEO 100
on the home, service, area, contact, about and reviews pages. CLS is 0. Fonts are self-hosted,
the CSS is inlined and the JS is about 12KB, loaded with `defer`. The Google Map only loads when tapped.
