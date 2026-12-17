/* WRAP 911 Trainer. Shop config for the iOS app.
   Shop Pack $89.99 one-time (5 seats, 12 months). Seat $24.99 one-time (1 tech, 12 months).
   7-Day Pass $4.99. Free trial is com.wrap911.trainer.trial.7d.
   Purchases are StoreKit only. Field is off (fieldSkuLive false). Do not print owner codes. */
window.WRAP911_CONFIG = {
  shopName: "WRAP 911",
  contactName: "Gerardo",
  contactEmail: "info@wrap911.com", /* same address as the live sales page footer */
  brands: ["3M", "Avery Dennison", "BriteLine"],
  version: "1.5-b40",
  defaultSku: "W911-PACK",
  proPriceUsd: 89.99,
  proPriceLabel: "W911-PACK $89.99",
  seatPriceUsd: 24.99,
  seatPriceLabel: "W911-SEAT $24.99 one-time",
  fieldPriceUsd: 29,
  fieldPriceLabel: "W911-FIELD $29/mo",
  /* Offer lock 2026-09-26: Field $29/mo sold in the trainer. Set false to hide Field everywhere in the app. */
  fieldSkuLive: false,
  proPeriodDays: 365,
  audience: "other-shops-first",
  aiEndpoint: "https://wrap911-coach-proxy.wrap911.workers.dev",
  hostedUrl: "https://wrap911.github.io/wrap911-home",
  /* iOS branch: StoreKit only. No Payment Links in the app bundle. */
  stripePaymentLink: "",
  stripeSeatLink: "",
  stripeFieldLink: "",
  stripeTestMode: false,
  shopPhoneOpen: false,
  problemUploadEndpoint: "",
  /* Free look limits (license-gate.js / video-fix.js read these) */
  freePhotoSamples: 14,
  freeVideoSamples: 8,
  /* Lessons open on the free look. Empty array = every lesson open. */
  freeLessonIds: ["tr-rivet-rows", "van-deep-recess", "sf-wet-install"],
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
    "problem-doctor",
    "stuck",
    "challenge",
    "quick-fix",
    /* 2.9.3 polish.js: Search, Settings, Help are open to everyone. */
    "search", "settings", "help",
    "start-pick", "start-lesson", "start-doctor", "learn", "more"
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
