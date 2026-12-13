/* WRAP 911 Trainer — shop config (LIVE)
   Offer lock (pack-first): W911-PACK $89.99 one-time (5 seats, 12 months, default sell)
   · W911-SEAT $24.99 one-time (1 tech, 12 months). Field monthly plan is retired and hidden (fieldSkuLive false).
   Lead CTA (2026-11-25): the App Store page (appStoreUrl). Stripe stays as the web checkout.
   Free look: rules, Coach, 14 shop photos, 8 sample videos, 3 sample lessons.
   Live: stripeTestMode false, live Payment Links. Pack/Seat links return to /trainer/?session_id={CHECKOUT_SESSION_ID};
   ios-license-bridge.js claims a W911 code from the license Worker, and falls back to an honor unlock for cs_live_
   sessions while the Worker cannot read Stripe. ?license=STRIPE no longer unlocks (2026-09-27). Field is off
   (fieldSkuLive false, 2026-09-27). Do not print owner codes. */
window.WRAP911_CONFIG = {
  shopName: "WRAP 911",
  appStoreUrl: "https://apps.apple.com/us/app/wrap911/id6816763473",
  contactName: "Gerry",
  contactEmail: "info@wrap911.com", /* same address as the live sales page footer */
  brands: ["3M", "Avery Dennison", "BriteLine"],
  version: "2.9.4",
  defaultSku: "W911-PACK",
  proPriceUsd: 89.99,
  proPriceLabel: "W911-PACK $89.99",
  seatPriceUsd: 24.99,
  seatPriceLabel: "W911-SEAT $24.99 one-time",
  fieldPriceUsd: 29,
  fieldPriceLabel: "W911-FIELD $29/mo",
  /* Field plan is retired (off since 2026-09-27). Keep false; it hides Field everywhere in the app. */
  fieldSkuLive: false,
  proPeriodDays: 365,
  audience: "other-shops-first",
  aiEndpoint: "https://wrap911-coach-proxy.wrap911.workers.dev",
  hostedUrl: "https://wrap911.github.io/wrap911-home",
  stripePaymentLink: "https://buy.stripe.com/3cI6oI3ML8WU2ZjdzP9ws03",
  stripeSeatLink: "https://buy.stripe.com/eVq8wQ1EDc9643nanD9ws04",
  stripeFieldLink: "https://buy.stripe.com/fZueVe5UT6OM9nH2Vb9ws05",
  stripeTestMode: false,
  shopPhoneOpen: false,
  problemUploadEndpoint: "",
  /* Photo Fix is on: POST /coach/photo is live (paid Pack/Seat only, server-enforced). */
  photoFix: true,
  /* Problem Doctor daily reads. Free look is 1. Pack and Seat share the higher cap. */
  doctorFreePerDay: 1,
  doctorPaidPerDay: 15,
  /* Free look limits (license-gate.js / video-fix.js read these) */
  freePhotoSamples: 14,
  freeVideoSamples: 8,
  /* Lessons open on the free look. Empty array = every lesson open. */
  freeLessonIds: ["bt-rivet-mastery", "van-deep-recess", "sf-wet-install"],
  /* Hotfix 2.6.1: ONE list of screens a free phone may open. app-core.js showScreen and
     license-gate.js both read this. Paid content inside stays gated (photo cap, video cap,
     lesson lock, practice lock, game rounds). module, scenarios, flashcards, jobs, calc, badges stay paid. */
  freeScreens: [
    "rules", "home", "pricing", "contact", "coach", "about",
    "photos", "photo", "videos",
    "lesson", "vehicle", "library",
    "practice-hub", "practice",
    "drills", "drill-spot", "drill-checklist", "drill-checklist-pick",
    "games", "game",
    "photo-fix",
    "problem-doctor",
    "stuck",
    /* 2.9.2 polish.js: Search, Settings, Help are open to everyone. */
    "search", "settings", "help"
  ],
  plans: [
    {
      id: "preview",
      name: "Free look",
      priceExample: "Free",
      status: "available",
      blurb: "Shop rules, Coach, 14 shop photos, 8 sample videos, and 3 sample lessons. Enough to see how WRAP 911 trains. The rest of the lessons, videos, jobs, and calculator unlock with a seat or the pack."
    },
    {
      id: "w911-pack",
      name: "W911-PACK (default)",
      priceExample: "$89.99",
      status: "locked-price",
      blurb: "Full trainer for the crew. 5 seats, 12 months, one-time. All lessons, photos, Problems, videos, drills, jobs, and calculator. This is the default sell."
    },
    {
      id: "w911-seat",
      name: "W911-SEAT",
      priceExample: "$24.99 one-time",
      status: "locked-price",
      blurb: "One tech, 12 months, one-time. Same library as the pack."
    }
  ],
  demoCodes: {}
};
