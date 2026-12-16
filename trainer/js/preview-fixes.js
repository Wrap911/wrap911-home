/* WRAP 911 preview-only fixes (Directive 004 preview). Not for main without approval.
   1. Browser Back / swipe-back returns to the previous trainer screen (history states).
   2. Problem Doctor gets a Search button that opens the trainer search.
   3. Photo detail: a broken image is hidden (no alt-text line); the raw scene description stays hidden via CSS. */
(function () {
  "use strict";

  /* ---------- 3. broken photo detail image ---------- */
  var img = document.getElementById("photo-image");
  var missing = document.getElementById("photo-image-missing");
  if (img) {
    img.alt = "";
    img.addEventListener("error", function () {
      if (!img.getAttribute("src")) return;
      img.hidden = true;
      if (missing) missing.hidden = false;
    });
    img.addEventListener("load", function () {
      img.hidden = false;
      if (missing) missing.hidden = true;
    });
    try {
      new MutationObserver(function () { img.alt = ""; }).observe(img, { attributes: true, attributeFilter: ["alt"] });
    } catch (e) {}
  }

  /* ---------- 2. Problem Doctor search button ---------- */
  function addDoctorSearch() {
    var back = document.getElementById("btn-back-problem-doctor");
    if (!back || document.getElementById("btn-search-problem-doctor")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "back-link";
    btn.id = "btn-search-problem-doctor";
    btn.textContent = "Search problems";
    btn.style.marginLeft = "0.6rem";
    btn.addEventListener("click", function () {
      try {
        if (window.WRAP911_POLISH && typeof window.WRAP911_POLISH.openSearch === "function") {
          window.WRAP911_POLISH.openSearch("");
        }
      } catch (e) {}
    });
    back.parentNode.insertBefore(btn, back.nextSibling);
  }

  /* ---------- 1. history for screen navigation ---------- */
  var KEYS = ["view", "vehicleId", "lessonId", "photoId", "moduleId", "vehicleTab"];
  var depth = 0;
  var restoring = false;
  var lastKey = "";

  function core() { return window.WRAP911_APP && window.WRAP911_APP.core; }

  function snap() {
    var c = core();
    var st = (c && c.state) || {};
    var active = document.querySelector(".screen.active");
    var view = active && active.id ? active.id.slice(7) : (st.view || "home");
    var s = { w911: true, view: view };
    for (var i = 1; i < KEYS.length; i++) s[KEYS[i]] = st[KEYS[i]] == null ? null : st[KEYS[i]];
    var tab = document.querySelector("#vehicle-tabs .mode-tab.active");
    if (tab) s.vehicleTab = tab.getAttribute("data-vtab") || s.vehicleTab;
    return s;
  }
  function keyOf(s) { return KEYS.map(function (k) { return String(s[k]); }).join("|"); }

  function onScreen() {
    if (restoring) return;
    var s = snap();
    if (s.view === "rules") return;
    var k = keyOf(s);
    if (k === lastKey) return;
    try {
      if (!history.state || !history.state.w911) {
        history.replaceState(s, "");
        depth = 0;
      } else {
        depth += 1;
        s.w911depth = depth;
        history.pushState(s, "");
      }
    } catch (e) {}
    lastKey = k;
  }

  function show(s) {
    var c = core();
    var A = window.WRAP911_APP || {};
    if (!c) return;
    restoring = true;
    try {
      var v = s.view || "home";
      if (v === "lesson" && s.lessonId && A.openLesson) A.openLesson(s.lessonId);
      else if (v === "vehicle" && s.vehicleId && A.openVehicle) {
        A.openVehicle(s.vehicleId);
        if (s.vehicleTab === "workflow") {
          var t = document.querySelector('#vehicle-tabs [data-vtab="workflow"]');
          if (t) t.click();
        }
      } else if (v === "photo" && s.photoId) {
        c.state.photoId = s.photoId;
        var card = document.querySelector('#photo-list [data-photo], #photo-list .thumb-card');
        c.showScreen("photos");
        if (c.renderPhotosList) c.renderPhotosList();
      } else {
        c.showScreen(v);
        if (v === "home" && c.renderHome) c.renderHome();
      }
    } catch (e) {}
    restoring = false;
    lastKey = keyOf(snap());
  }

  window.addEventListener("popstate", function (ev) {
    var s = ev.state;
    if (s && s.w911) {
      depth = s.w911depth || 0;
      show(s);
    }
  });

  function hook() {
    var c = core();
    if (!c || typeof c.showScreen !== "function") return false;
    if (c._previewHistHooked) return true;
    var origShow = c.showScreen;
    c.showScreen = function () {
      var r = origShow.apply(this, arguments);
      setTimeout(onScreen, 0);
      return r;
    };
    ["openLesson", "openVehicle"].forEach(function (fn) {
      var A = window.WRAP911_APP;
      if (typeof A[fn] === "function" && !A[fn]._previewHist) {
        var o = A[fn];
        var w = function () { var r = o.apply(this, arguments); setTimeout(onScreen, 0); return r; };
        w._previewHist = true;
        A[fn] = w;
      }
    });
    c._previewHistHooked = true;
    addDoctorSearch();
    setTimeout(onScreen, 0);
    return true;
  }

  var tries = 0;
  (function wait() {
    if (hook()) {
      /* later wrappers (field-bg, license-gate) may replace showScreen; re-hook on top */
      var n = 0;
      var t = setInterval(function () {
        n++;
        var c = core();
        if (c && c._previewHistHooked) {
          /* check if something wrapped after us: our wrapper calls onScreen; detect by marker on function */
        }
        if (n > 20) clearInterval(t);
      }, 250);
      return;
    }
    if (++tries < 80) setTimeout(wait, 100);
  })();

  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("#vehicle-tabs .mode-tab")) setTimeout(onScreen, 0);
  }, true);
})();

/* 4. Learn opens the Training library (all lessons). The job-types grid was removed in Directive 004,
   and the old Learn handler only tried to reveal that removed panel. Capture phase runs first. */
(function () {
  function onLearn(ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("#goto-learn-job");
    if (!t) return;
    if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
    var A = window.WRAP911_APP;
    if (!A || typeof A.renderLibrary !== "function" || !A.core) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    try { A.renderLibrary(); } catch (e) {}
    A.core.showScreen("library");
  }
  document.addEventListener("click", onLearn, true);
  document.addEventListener("keydown", onLearn, true);
})();
