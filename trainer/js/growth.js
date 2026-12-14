/* WRAP 911 — Directive 004 growth (isolated development only)
   First-session card + native review (iOS only). Do not deploy without approval. */
(function () {
  var SEEN_KEY = "wrap911_first_session_seen";
  var SUCCESS_KEY = "wrap911_successful_sessions";
  var REVIEW_KEY = "wrap911_native_review_requested";

  function isPaid() {
    try {
      var raw = localStorage.getItem("wrap911_license");
      if (!raw) return false;
      var lic = JSON.parse(raw);
      if (!lic || lic.expired) return false;
      if (lic.expiresAt && Date.now() > Number(lic.expiresAt)) return false;
      return !!(lic.sku || lic.code);
    } catch (e) { return false; }
  }

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  }

  function showCard() {
    var card = document.getElementById("first-session-card");
    if (!card) return;
    if (localStorage.getItem(SEEN_KEY)) { card.hidden = true; return; }
    var title = document.getElementById("first-session-title");
    var sub = document.getElementById("first-session-sub");
    var note = document.getElementById("first-session-note");
    var btn = document.getElementById("first-session-doctor");
    if (isPaid()) {
      if (title) title.textContent = "Need a quick fix?";
      if (sub) sub.textContent = "Problem Doctor is open. Use it any time on a real job.";
      if (note) note.textContent = "Your license includes the full daily limit.";
      if (btn) btn.textContent = "Open Problem Doctor";
    }
    card.hidden = false;
  }

  function dismiss(reason) {
    if (reason !== "success" && reason !== "voluntary") return;
    localStorage.setItem(SEEN_KEY, reason);
    var card = document.getElementById("first-session-card");
    if (card) card.hidden = true;
  }

  function recordSuccess() {
    var n = parseInt(localStorage.getItem(SUCCESS_KEY) || "0", 10) + 1;
    localStorage.setItem(SUCCESS_KEY, String(n));
    dismiss("success");
    if (n >= 2 && isIOS() && !localStorage.getItem(REVIEW_KEY) && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
      // Native StoreKit review is requested from the iOS wrapper only.
      // Web version never calls this.
      try {
        localStorage.setItem(REVIEW_KEY, "1");
        if (window.WRAP911_NATIVE && typeof window.WRAP911_NATIVE.requestReview === "function") {
          window.WRAP911_NATIVE.requestReview();
        }
      } catch (e) {}
    }
  }

  function bind() {
    var doctor = document.getElementById("first-session-doctor");
    var learn = document.getElementById("first-session-learn");
    var dismissBtn = document.getElementById("first-session-dismiss");
    if (doctor) doctor.addEventListener("click", function () {
      var target = document.getElementById("goto-problem-doctor");
      if (target) target.click();
    });
    if (learn) learn.addEventListener("click", function () {
      var lib = document.getElementById("goto-learn-job") || document.getElementById("goto-photos");
      if (lib) lib.click();
    });
    if (dismissBtn) dismissBtn.addEventListener("click", function () { dismiss("voluntary"); });
    showCard();
  }

  document.addEventListener("DOMContentLoaded", bind);

  window.WRAP911_GROWTH = {
    recordSuccess: recordSuccess,
    dismiss: dismiss,
    showCard: showCard
  };
})();
