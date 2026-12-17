/* Apple In-App Purchase on the iOS app only (Capacitor.getPlatform() === "ios").
   Non-renewing Shop Pack, Seat, and 7-Day Pass through StoreKit 2
   (@capgo/native-purchases). Prices come from StoreKit (priceString).
   Shop Pack and Seat unlock this phone for 365 days. The 7-Day Pass unlocks
   this phone for 7 days. No Stripe link, website buy button, or unlock-code field.
   Web and PWA: this file returns immediately. */
(function () {
  var Logic = window.WRAP911_IAP_LOGIC;
  if (!Logic || !Logic.isNativeApp()) return;

  var PACK = "com.wrap911.trainer.pack.12mo";
  var SEAT = "com.wrap911.trainer.seat.12mo";
  var PASS = "com.wrap911.trainer.pass.7d";
  var TRIAL = "com.wrap911.trainer.trial.7d";
  var IDS = [PACK, SEAT, PASS, TRIAL];
  var TRIAL_USED_KEY = "wrap911_trial_used";
  var trialSeen = false;
  var API = "https://wrap911-coach-proxy.wrap911.workers.dev";
  var CREW_KEY = "wrap911_crew_code";
  var CLAIM_TRY = "wrap911_apple_claim_tried";
  var LS = "wrap911_license";
  var TERMS = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
  var PRIVACY = "https://wrap911.com/privacy.html";
  var cap = window.Capacitor;
  var NP = cap.Plugins && cap.Plugins.NativePurchases;
  var products = {};
  var productError = "";
  var storeCode = "";
  var PURCHASE_WAIT_MS = 45000;
  var JS_MARK = "iap-7";
  var diag = null;
  var steps = [];
  var buyingId = "";
  var lastJws = "";

  function readLic() {
    try { return JSON.parse(localStorage.getItem(LS) || "null"); } catch (e) { return null; }
  }
  function crewCode() {
    try { return localStorage.getItem(CREW_KEY) || ""; } catch (e) { return ""; }
  }
  function deviceId() {
    var k = "wrap911_device", id = "";
    try { id = localStorage.getItem(k) || ""; } catch (e) {}
    if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) {
      var b = new Uint8Array(16);
      crypto.getRandomValues(b);
      id = Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      try { localStorage.setItem(k, id); } catch (e2) {}
    }
    return id;
  }
  function refreshUi() {
    var core = window.WRAP911_APP && window.WRAP911_APP.core;
    if (!core) return;
    try { if (core.updatePlanChip) core.updatePlanChip(); } catch (e) {}
    try { if (core.renderHome) core.renderHome(); } catch (e2) {}
    try { if (window.WRAP911_PLAN_FIX_PAINT) window.WRAP911_PLAN_FIX_PAINT(); } catch (e3) {}
  }
  function writeLicense(lic, force) {
    var cur = readLic();
    if (!Logic.shouldWrite(cur, lic, Date.now(), !!force)) return cur;
    if (cur && cur.source === "apple" && /^W911-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(String(cur.code || ""))) {
      lic.code = cur.code;
    }
    try { localStorage.setItem(LS, JSON.stringify(lic)); } catch (e) {}
    refreshUi();
    return lic;
  }
  function priceText(id) {
    var p = products[id];
    var s = p && (p.priceString || p.localizedPrice);
    return s ? String(s) : "";
  }
  function escapeText(t) {
    return String(t || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function note(line) {
    steps.push(String(line));
    if (steps.length > 6) steps = steps.slice(steps.length - 6);
    var el = document.getElementById("iap-steps");
    if (el) el.textContent = steps.join(" · ");
  }
  function diagText() {
    var plugin = !!(NP && NP.purchaseProduct);
    var pay = !diag ? "payments ?" : (diag.canMakePayments ? "payments yes" : "payments NO");
    var build = diag && diag.build ? diag.build : "?";
    var scenes = diag ? String(diag.sceneCount) : "?";
    var windows = diag ? String(diag.windowCount) : "?";
    var kinds = diag && diag.windows ? (" " + diag.windows) : "";
    var onScreen = !diag ? "window ?" : (diag.rootInWindow ? "window yes" : "window NO");
    var store = storeCode || "?";
    return "Build " + build + " · js " + JS_MARK + " · plugin " + (plugin ? "yes" : "NO") +
      " · " + pay + " · store " + store + " · scenes " + scenes + " · windows " + windows + kinds + " · " + onScreen;
  }
  function contactMail() {
    var cfg = window.WRAP911_CONFIG || {};
    return cfg.contactEmail || "";
  }
  function css() {
    if (document.getElementById("w911-iap-css")) return;
    var s = document.createElement("style");
    s.id = "w911-iap-css";
    s.textContent =
      ".iap-card{background:#161018;border:1px solid #ffb000;border-radius:14px;padding:16px;margin:12px 0}" +
      ".iap-card h2{margin:0 0 6px;font-size:1.15rem;letter-spacing:.04em}" +
      ".iap-card .iap-lead{margin:0 0 8px;line-height:1.4}" +
      ".iap-card button,.iap-card .iap-web{display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;border-radius:12px;padding:14px 12px;font-weight:800;margin-top:10px}" +
      ".iap-card button.buy{background:linear-gradient(100deg,#ff2d8c,#ffb000);color:#fff;border:0;box-shadow:0 0 0 1px rgba(255,176,0,.35),0 10px 24px rgba(255,45,140,.32);font-size:1.05rem}" +
      ".iap-card button.buy.trial{background:#ffb000 !important;color:#161018 !important;border:0;box-shadow:0 10px 24px rgba(255,176,0,.3);font-size:1.1rem}" +
      ".iap-card .trial-fine{margin:6px 0 4px}" +
      ".iap-card button.buy.seat{background:#24182a;color:#fff6ee;border:1px solid #ffb000;box-shadow:none}" +
      ".iap-card button.restore{background:transparent;color:#ffb000;border:1px solid #4a2a44;box-shadow:none;font-weight:700}" +
      ".iap-card .iap-web{background:transparent;color:#fff6ee;border:1px solid #4a2a44;font-weight:700;font-size:.95rem}" +
      ".iap-card .fine{font-size:12px;opacity:.8;margin:12px 0 0;line-height:1.45}" +
      ".iap-card a{color:#ffb000}" +
      ".iap-card .msg{font-size:14px;margin-top:10px;line-height:1.4}" +
      ".iap-card .diag{font-size:12px;line-height:1.35;color:#ffb000;margin:0 0 8px;word-break:break-word}" +
      ".iap-card .code{font-size:1.15rem;letter-spacing:.06em}" +
      ".iap-card label{display:block;margin-top:12px}" +
      ".iap-card input{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:12px;border-radius:12px;border:1px solid #4a2a44;background:#100c12;color:#fff6ee;font-size:1rem}";
    document.head.appendChild(s);
  }
  /* One free trial per Apple ID. StoreKit keeps the non-consumable trial in
     Transaction.all, so this survives a reinstall once the store is read. */
  function trialWasUsed() {
    if (trialSeen) return true;
    try { return localStorage.getItem(TRIAL_USED_KEY) === "1"; } catch (e) { return false; }
  }
  function markTrial(list) {
    if (!Logic.trialUsed || !Logic.trialUsed(list)) return;
    trialSeen = true;
    try { localStorage.setItem(TRIAL_USED_KEY, "1"); } catch (e) {}
  }
  function buyLabel(id, name) {
    var price = priceText(id);
    return price ? ("Buy " + name + " · " + price) : ("Buy " + name);
  }
  function shortId(id) {
    if (id === SEAT) return "seat";
    if (id === PASS) return "pass";
    if (id === TRIAL) return "trial";
    return "pack";
  }
  function planName(sku) {
    if (sku === "pack") return "Shop Pack";
    if (sku === "pass") return "7-Day Pass";
    if (sku === "trial") return "Free trial";
    return "Seat";
  }
  function activeLicense() {
    var lic = readLic();
    if (!lic || lic.source !== "apple") return null;
    if (lic.expiresAt && Date.now() > Number(lic.expiresAt)) return null;
    if (lic.sku !== "pack" && lic.sku !== "seat" && lic.sku !== "pass" && lic.sku !== "trial") return null;
    return lic;
  }
  function rememberCode(code) {
    try { localStorage.setItem(CREW_KEY, code); } catch (e) {}
    var lic = readLic();
    if (lic && lic.source === "apple" && lic.sku === "pack" && code) {
      lic.code = code;
      try { localStorage.setItem(LS, JSON.stringify(lic)); } catch (e2) {}
    }
    refreshUi();
    try { render(); } catch (e3) {}
  }
  function setMsg(t) {
    var m = document.getElementById("iap-msg");
    if (m) m.textContent = t;
  }
  function reportJs(text) {
    var line = String(text || "error").replace(/\s+/g, " ").slice(0, 140);
    note("JS " + line);
  }
  function buttonFromEvent(ev) {
    var node = ev.target;
    if (!node || !node.closest) return null;
    return node.closest("[data-iap], #iap-restore");
  }
  function finishBuying(btn) {
    buyingId = "";
    if (btn) {
      btn.disabled = false;
      btn.removeAttribute("data-buying");
    }
  }
  function purchase(btn) {
    var id = btn.getAttribute("data-iap");
    if (!btn.getAttribute("data-tap")) note("tap " + shortId(id));
    if (!NP || !NP.purchaseProduct) {
      note("no purchase method");
      setMsg("App Store purchasing is not available in this build. You were not charged.");
      return;
    }
    if (!products[id]) {
      note("product missing");
      setMsg(Logic.missingProductsMessage());
      return;
    }
    if (diag && diag.canMakePayments === false) {
      note("payments off");
      setMsg("In-App Purchases are turned off on this iPhone. Check Screen Time and Restrictions. You were not charged.");
      return;
    }
    if (buyingId) {
      note("purchase already running");
      return;
    }
    buyingId = id;
    btn.setAttribute("data-buying", "1");
    btn.disabled = true;
    setMsg("Opening App Store checkout…");
    note("purchase called");
    var finished = false;
    var timer = setTimeout(function () {
      if (finished) return;
      finishBuying(btn);
      note("timed out");
      setMsg(Logic.purchaseStallMessage());
    }, PURCHASE_WAIT_MS);
    NP.purchaseProduct({ productIdentifier: id, productType: "inapp", quantity: 1 }).then(function (tx) {
      finished = true;
      clearTimeout(timer);
      note("purchase returned");
      var stamped = tx || {};
      if (!stamped.purchaseDate) stamped.purchaseDate = new Date().toISOString();
      if (!stamped.productIdentifier) stamped.productIdentifier = id;
      if (id === TRIAL) markTrial([stamped]);
      var row = Logic.pickEntitlement([stamped], Date.now());
      if (row) grantRow(row, true);
      return readOnDevice();
    }).then(function () {
      finishBuying(btn);
      setMsg(id === TRIAL ? "Your free 7-day trial has started. Every feature is open on this phone." : "This phone is unlocked.");
      render();
    }).catch(function (e) {
      finished = true;
      clearTimeout(timer);
      finishBuying(btn);
      var raw = String(e && (e.message || e) || "");
      if (/cancel/i.test(raw)) {
        note("cancelled");
        setMsg("");
      } else if (/cannot find product|not found/i.test(raw)) {
        note("product not found");
        setMsg(Logic.missingProductsMessage());
      } else {
        note(raw ? raw.slice(0, 140) : "purchase failed");
        setMsg(raw ? raw : "Purchase did not finish, so you were not charged. Please try again.");
      }
    });
  }
  function readStore() {
    if (!NP || !NP.getPurchases) {
      return Promise.reject(new Error("App Store purchasing is not available in this build."));
    }
    function one(opts) {
      return NP.getPurchases(opts).then(function (r) {
        return { purchases: (r && r.purchases) || [], error: "" };
      }, function (e) {
        return { purchases: [], error: String((e && (e.message || e)) || "Could not read App Store purchases.") };
      });
    }
    /* Transaction.all, then currentEntitlements. Both stay on the phone
       and neither asks for an Apple Account or password. */
    return Promise.all([
      one(),
      one({ onlyCurrentEntitlements: true })
    ]).then(function (parts) {
      var list = [];
      var errors = [];
      parts.forEach(function (part) {
        if (part.error) errors.push(part.error);
        for (var i = 0; i < part.purchases.length; i++) list.push(part.purchases[i]);
      });
      markTrial(list);
      return { list: list, error: errors.length === parts.length ? errors[0] : "" };
    });
  }
  function finishRestore(row, errorText) {
    if (row) grantRow(row, true);
    render();
    setMsg(Logic.restoreMessage(!!row, errorText));
  }
  /* Seat, Shop Pack and 7-Day Pass are non-renewing. This button reads the Apple
     transactions already on the phone (StoreKit) and nothing else. It never asks for
     an Apple Account, an email, or a code. A found Shop Pack still claims its seats
     from the license server in the background. */
  function restore() {
    setMsg("Checking this phone…");
    note("tap restore");
    function from(found) {
      if (found.error && !found.list.length) return { error: found.error, row: null };
      return { error: "", row: Logic.pickEntitlement(found.list, Date.now()) };
    }
    readStore().then(function (first) {
      var got = from(first);
      if (got.row) {
        note("restored " + got.row.sku);
        finishRestore(got.row, "");
        return;
      }
      return new Promise(function (resolve) { setTimeout(resolve, 700); }).then(readStore).then(function (second) {
        var again = from(second);
        if (again.row) note("restored " + again.row.sku);
        finishRestore(again.row, again.row ? "" : (again.error || got.error || ""));
      });
    }).catch(function (e) {
      var raw = String((e && (e.message || e)) || "Restore failed.");
      note(raw.slice(0, 140));
      finishRestore(null, raw);
    });
  }
  function installTaps() {
    if (installTaps.done) return;
    installTaps.done = true;
    window.addEventListener("error", function (ev) {
      reportJs(ev && ev.message);
    });
    window.addEventListener("unhandledrejection", function (ev) {
      var reason = ev && ev.reason;
      reportJs((reason && (reason.message || reason)) || "rejection");
    });
    document.addEventListener("pointerdown", function (ev) {
      try {
        var btn = buttonFromEvent(ev);
        if (!btn || !btn.getAttribute("data-iap")) return;
        var id = btn.getAttribute("data-iap");
        btn.setAttribute("data-tap", "1");
        note("tap " + shortId(id));
      } catch (e) {
        reportJs(e && (e.message || e));
      }
    }, true);
    document.addEventListener("click", function (ev) {
      var btn = buttonFromEvent(ev);
      if (!btn) return;
      try {
        if (btn.id === "iap-restore") restore();
        else purchase(btn);
      } catch (e) {
        reportJs(e && (e.message || e));
      }
    }, true);
  }
  function claimPack(tx, force) {
    var have = crewCode();
    if (have && /^W911-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(have) && !force) return Promise.resolve(have);
    if (!tx || !tx.jwsRepresentation) return Promise.resolve("");
    var last = 0;
    try { last = Number(localStorage.getItem(CLAIM_TRY) || 0); } catch (e) {}
    if (!force && Date.now() - last < 86400000) return Promise.resolve("");
    try { localStorage.setItem(CLAIM_TRY, String(Date.now())); } catch (e2) {}
    return fetch(API + "/license/apple", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jws: tx.jwsRepresentation, device: deviceId() })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.ok && /^W911-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(d.code)) {
        rememberCode(d.code);
        return d.code;
      }
      return "";
    }).catch(function () { return ""; });
  }
  function grantRow(row, force) {
    if (!row) return null;
    var jws = row.tx && row.tx.jwsRepresentation;
    if (jws) lastJws = String(jws);
    if (jws && window.WRAP911_CREW_EMAIL && window.WRAP911_CREW_EMAIL.rememberAppleReceipt) {
      var txn = "";
      try { txn = window.WRAP911_CREW_EMAIL.txnFromJws(jws) || String((row.tx && (row.tx.originalTransactionId || row.tx.transactionId)) || ""); } catch (eTxn) {}
      window.WRAP911_CREW_EMAIL.rememberAppleReceipt(jws, txn);
    }
    var lic = writeLicense(Logic.licenseFrom(row, Date.now()), force);
    if (row.sku === "pack") claimPack(row.tx, !!force);
    return lic;
  }
  function readOnDevice() {
    if (!NP || !NP.getPurchases) return Promise.resolve(false);
    /* Same two StoreKit queries as Restore: Transaction.all + currentEntitlements. */
    return readStore().then(function (res) {
      var row = Logic.pickEntitlement((res && res.list) || [], Date.now());
      if (row) {
        grantRow(row, false);
        return true;
      }
      var cur = readLic();
      if (cur && cur.source === "apple") {
        /* A purchase just wrote this license. StoreKit can return an empty list
           for a moment. Keep a fresh unlock; the next read removes it if it is really gone. */
        var age = Date.now() - Number(cur.checkedAt || 0);
        if (Number(cur.expiresAt) > Date.now() && age < 20000) return true;
        try { localStorage.removeItem(LS); } catch (e) {}
        refreshUi();
      }
      return false;
    }).catch(function () { return false; });
  }
  function removeNode(node) {
    if (node && node.parentNode) node.parentNode.removeChild(node);
  }
  /* Guideline 3.1.1: the iOS binary must not offer Stripe, a website checkout,
     or a license-key field. The same HTML is the website, so this runs only
     after isNativeApp() has already returned for web. */
  function stripExternalPurchase() {
    removeNode(document.getElementById("stripe-link-wrap"));
    removeNode(document.getElementById("iap-code-note"));
    removeNode(document.querySelector("#screen-pricing .unlock-box"));
    removeNode(document.getElementById("unlock-code"));
    removeNode(document.getElementById("btn-unlock"));
    removeNode(document.getElementById("unlock-feedback"));
    var stripeHost = "buy." + "stripe.com";
    var buyQuery = "?bu" + "y=";
    var links = document.querySelectorAll("a.iap-web, a[href*='" + stripeHost + "'], a[href*='" + buyQuery + "']");
    for (var i = 0; i < links.length; i++) removeNode(links[i]);
  }
  /* Pricing on iOS is the Buy with Apple card only. Plan codes, the locked-price
     rows, the repeated Free look / Apple line, and the no-license banner go. */
  function stripPricingChrome() {
    stripExternalPurchase();
    var screen = document.getElementById("screen-pricing");
    if (!screen) return;
    var kids = screen.children;
    for (var i = kids.length - 1; i >= 0; i--) {
      var n = kids[i];
      if (!n || n.id === "iap-card" || n.tagName === "H1") continue;
      removeNode(n);
    }
  }
  function exposePaywall() {
    var card = document.getElementById("goto-pricing");
    var home = document.getElementById("screen-home");
    var about = document.getElementById("goto-about");
    if (card && home && about && about.parentNode === home && card.parentNode !== home) {
      home.insertBefore(card, about);
    }
    if (card) {
      var title = card.querySelector(".card-title");
      if (title) title.textContent = "Pricing";
    }
    var details = document.getElementById("home-pricing-collapse");
    if (details) {
      details.open = true;
      var summary = details.querySelector("summary");
      if (summary) summary.textContent = "Pricing";
    }
    var detail = document.getElementById("home-plan-detail");
    if (detail && /\$\d/.test(detail.textContent || "")) {
      detail.textContent = "Free look is open. A 7-Day Pass, Shop Pack, or Seat unlocks the rest.";
    }
  }
  function render() {
    var screen = document.getElementById("screen-pricing");
    if (!screen) return;
    css();
    stripPricingChrome();
    exposePaywall();
    var lead = screen.querySelector(".lead");
    if (lead) lead.textContent = "Seat is 1 tech for 12 months. Shop Pack is 5 seats for 12 months. 7-Day Pass is one phone for 7 days. One payment. It does not auto-renew.";
    var card = document.getElementById("iap-card");
    if (!card) {
      card = document.createElement("div");
      card.id = "iap-card";
      card.className = "iap-card";
      screen.appendChild(card);
    }
    /* The heading stays above the card. insertBefore(card, null) appends when
       the heading is the only child left after the other pricing rows go. */
    var h1 = screen.querySelector("h1");
    if (h1 && card.parentNode === screen) screen.insertBefore(card, h1.nextSibling);
    var lic = activeLicense();
    var status = "";
    if (lic) {
      var when = new Date(Number(lic.expiresAt)).toLocaleDateString();
      var name = planName(lic.sku);
      status = lic.sku === "trial"
        ? '<p class="msg"><b>Free trial is active</b> until ' + escapeText(when) + ". Buy a plan any time to keep going after that.</p>"
        : '<p class="msg"><b>' + name + " is active</b> until " + escapeText(when) + ".</p>";
    }
    var buttons = "";
    var paidButtons =
      '<button type="button" class="buy" data-iap="' + SEAT + '">' + escapeText(buyLabel(SEAT, "Seat")) + "</button>" +
      '<button type="button" class="buy seat" data-iap="' + PACK + '">' + escapeText(buyLabel(PACK, "Shop Pack")) + "</button>" +
      '<button type="button" class="buy seat" data-iap="' + PASS + '">' + escapeText(buyLabel(PASS, "7-Day Pass")) + "</button>";
    var trialNote = "";
    if (!NP) {
      buttons = '<p class="msg">App Store purchasing is not available in this build.</p>';
    } else if (!lic) {
      var canTrial = !!products[TRIAL] && !trialWasUsed();
      if (canTrial) {
        buttons =
          '<button type="button" class="buy trial" data-iap="' + TRIAL + '">Start 7-day free trial</button>' +
          '<p class="fine trial-fine">Free for 7 days. No charge. It does not turn into a paid plan. One trial per Apple ID.</p>' +
          paidButtons;
      } else {
        if (trialWasUsed()) trialNote = '<p class="msg">Your free trial has ended. Pick a plan to keep every feature on this phone.</p>';
        buttons = trialNote + paidButtons;
      }
    } else if (lic.sku === "trial") {
      buttons = paidButtons;
    } else if (lic.sku === "seat") {
      buttons = '<button type="button" class="buy" data-iap="' + PACK + '">' + escapeText(buyLabel(PACK, "Shop Pack")) + "</button>";
    } else if (lic.sku === "pass") {
      buttons =
        '<button type="button" class="buy" data-iap="' + PACK + '">' + escapeText(buyLabel(PACK, "Shop Pack")) + "</button>" +
        '<button type="button" class="buy seat" data-iap="' + SEAT + '">' + escapeText(buyLabel(SEAT, "Seat")) + "</button>";
    }
    var restore = NP ? '<button type="button" class="restore" id="iap-restore">Restore purchases</button>' : "";
    var packP = priceText(PACK);
    var seatP = priceText(SEAT);
    var passP = priceText(PASS);
    var priceLine = (packP || seatP || passP)
      ? ("Shop Pack " + (packP || "App Store") + ". Seat " + (seatP || "App Store") + ". 7-Day Pass " + (passP || "App Store") + ". ")
      : "";
    card.innerHTML =
      "<h2>Buy with Apple</h2>" +
      '<p class="iap-lead">Full trainer on this phone. The free trial and the 7-Day Pass last 7 days. Seat and Shop Pack last 12 months. Shop Pack is this phone plus four more.</p>' +
      buttons +
      status +
      restore +
      '<p class="msg" id="iap-msg"></p>' +
      '<p class="fine">' + escapeText(priceLine) +
      "One-time purchase. It does not auto-renew. The free trial lasts 7 days from the day you start it and costs nothing. A 7-Day Pass lasts 7 days from the purchase date. Shop Pack and Seat last 12 months from the purchase date. " +
      "Payment is charged to your Apple ID. " +
      '<a href="' + TERMS + '" target="_blank" rel="noopener">Terms of Use (EULA)</a> · ' +
      '<a href="' + PRIVACY + '" target="_blank" rel="noopener">Privacy policy</a></p>';
    if (productError) setMsg(productError);
    if (buyingId) {
      var pendingBtn = card.querySelector('[data-iap="' + buyingId + '"]');
      if (pendingBtn) pendingBtn.disabled = true;
    }
  }
  function loadProducts() {
    if (!NP || !NP.getProducts) return Promise.resolve();
    return NP.getProducts({ productIdentifiers: IDS, productType: "inapp" }).then(function (r) {
      var next = {};
      ((r && r.products) || []).forEach(function (p) {
        next[p.identifier || p.productIdentifier] = p;
      });
      products = next;
      productError = (products[PACK] && products[SEAT] && products[PASS]) ? "" : Logic.missingProductsMessage();
    }).catch(function () {
      productError = Logic.missingProductsMessage();
    });
  }
  function loadStorefront() {
    window.WRAP911_IAP_US = false;
    if (!NP || !NP.getStorefront) return Promise.resolve();
    return NP.getStorefront().then(function (r) {
      storeCode = String((r && r.countryCode) || "");
      window.WRAP911_IAP_US = false;
      note("store " + (storeCode || "none"));
    }).catch(function () {
      storeCode = "";
      window.WRAP911_IAP_US = false;
      note("store failed");
    });
  }
  function hookCore() {
    var core = window.WRAP911_APP && window.WRAP911_APP.core;
    if (!core || core._iapHook || typeof core.renderPricing !== "function") return;
    var orig = core.renderPricing;
    core.renderPricing = function () {
      var result = orig.apply(this, arguments);
      render();
      return result;
    };
    core._iapHook = true;
  }
  function loadDiagnostics() {
    if (!NP || !NP.diagnostics) {
      note(NP ? "no diagnostics" : "no plugin");
      return Promise.resolve();
    }
    return NP.diagnostics().then(function (d) {
      diag = d || {};
      note("diag build " + (diag.build || "?") + " pay " + (diag.canMakePayments ? "yes" : "no"));
    }).catch(function (e) {
      note("diag failed " + String((e && e.message) || e || "").slice(0, 80));
    });
  }
  function boot() {
    installTaps();
    render();
    hookCore();
    loadDiagnostics().then(render);
    loadStorefront().then(function () {
      try { if (window.WRAP911_PLAN_FIX_PAINT) window.WRAP911_PLAN_FIX_PAINT(); } catch (e) {}
      render();
    });
    loadProducts().then(render);
    readOnDevice().then(render);
  }
  /* Latest StoreKit signed transaction for Problem Doctor. Same on-device
     read as Restore. It does not ask for an Apple Account. */
  window.WRAP911_APPLE_RECEIPT = function () {
    function pack(jws) { return { jws: jws || "", device: deviceId() }; }
    if (!NP || !NP.getPurchases) return Promise.resolve(pack(lastJws));
    return readStore().then(function (found) {
      var row = Logic.pickEntitlement(found.list || [], Date.now());
      var jws = row && row.tx && (row.tx.jwsRepresentation || row.tx.jws);
      if (jws) lastJws = String(jws);
      return pack(lastJws);
    }).catch(function () { return pack(lastJws); });
  };
  window.WRAP911_IAP = { readOnDevice: readOnDevice, render: render, productIds: IDS, hook: hookCore };
  if (NP && NP.addListener) {
    try {
      NP.addListener("transactionUpdated", function (tx) {
        var row = Logic.pickEntitlement([tx], Date.now());
        if (row) grantRow(row, true);
        render();
      });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(function () { hookCore(); render(); }, 400);
  setTimeout(function () { hookCore(); render(); }, 1600);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) readOnDevice().then(render);
  });
})();
