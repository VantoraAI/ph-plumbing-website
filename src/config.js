// =====================================================================
//  INTEGRATIONS: fill these in before launch (see README.md)
// =====================================================================
module.exports = {
  // Form → email. Create a free form at https://formspree.io with
  // phutchins07@gmail.com as the recipient (supports file uploads, honeypot
  // "_gotcha" and reCAPTCHA) and paste the endpoint here, e.g.
  // 'https://formspree.io/f/abcdwxyz'. Any service that accepts multipart POST works.
  // If left empty, the form falls back to opening the visitor's email app
  // pre-filled to phutchins07@gmail.com, so no lead is ever lost.
  formEndpoint: '',

  // Google reCAPTCHA v3 site key (https://www.google.com/recaptcha/admin).
  // Loaded only when someone starts the form, so it doesn't slow the page.
  recaptchaSiteKey: '',

  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. Loaded only after cookie consent.
  ga4Id: '',

  // Google Ads conversions: map site events → 'AW-XXXXXXXXX/abcDEF123' send_to labels.
  adsConversions: {
    // phone_click: 'AW-XXXXXXXXX/xxxxxxxx',
    // whatsapp_click: 'AW-XXXXXXXXX/xxxxxxxx',
    // form_submit: 'AW-XXXXXXXXX/xxxxxxxx',
  },

  // Add once you have real Google reviews (outputs aggregateRating schema), e.g.
  // aggregateRating: { ratingValue: '4.9', reviewCount: '37' },
  aggregateRating: null,

  // Social / directory profiles for schema "sameAs" (Google Business Profile URL, Facebook, Checkatrade...)
  sameAs: [],
};
