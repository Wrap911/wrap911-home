/* WRAP 911 — video play fix
   Catalog lists many .mp4 paths that are stills-only (jpg on disk, no movie).
   Old player: create <video>, autoplay, error, tear down in <1s.
*/
(function () {
  function showMissing(host, btn) {
    if (!host) return;
    var stillImg = host.querySelector(".video-still");
    if (stillImg) stillImg.hidden = false;
    if (!host.querySelector(".video-play-error")) {
      var p = document.createElement("p");
      p.className = "muted video-play-error";
      p.textContent = "Still only. No movie on this card.";
      var links = host.querySelector(".video-links");
      if (links) host.insertBefore(p, links);
      else host.appendChild(p);
    }
    if (btn) btn.hidden = false;
  }

  function youtubeId(src) {
    src = String(src || "").trim();
    var patterns = [
      /[?&]v=([A-Za-z0-9_-]{11})/,
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/
    ];
    for (var i = 0; i < patterns.length; i++) {
      var m = src.match(patterns[i]);
      if (m) return m[1];
    }
    return "";
  }

  function playYoutube(host, id) {
    var list = document.getElementById("video-list");
    if (list) {
      var olds = list.querySelectorAll(".catalog-youtube");
      for (var i = 0; i < olds.length; i++) {
        if (olds[i].parentNode) olds[i].parentNode.removeChild(olds[i]);
      }
    }
    var card = host.closest(".video-card") || host;
    card.style.flexWrap = "wrap";
    var frame = document.createElement("iframe");
    frame.className = "catalog-clip catalog-youtube";
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&modestbranding=1&playsinline=1";
    frame.title = "WRAP 911 shop video";
    frame.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    frame.style.cssText = "width:100%;flex:1 0 100%;aspect-ratio:16/9;border:0;border-radius:8px;background:#000;display:block;margin:0 0 8px";
    card.insertBefore(frame, card.firstChild);
  }

  /* Capacitor WKWebView often completes fetch(url, {method:"HEAD"}) with status 0 and ok=false
     even when the mp4 is in the bundle (https://github.com/ionic-team/capacitor/issues/7794).
     A normal browser still gets a real status, so missing files and non-video responses stay refused. */
  function inNativeWebView() {
    try {
      var cap = window.Capacitor;
      if (cap && typeof cap.isNativePlatform === "function" && cap.isNativePlatform()) return true;
    } catch (e) {}
    try {
      var proto = String(location.protocol || "").replace(/:$/, "").toLowerCase();
      if (proto === "capacitor" || proto === "ionic" || proto === "wrap911") return true;
    } catch (e2) {}
    return false;
  }

  /* Live trainer origin. Capacitor serves the shell on wrap911:// / capacitor://;
     WKWebView + local Range handling still fails many H.264 clips even after the HEAD
     bypass (ionic-team/capacitor#6790 / #7258). Stream the same HTTPS mp4s that work
     on wrap911.com. Web / github.io keep relative paths. */
  var MEDIA_BASE = "https://wrap911.com/trainer/";
  function resolveMediaUrl(src) {
    src = String(src || "").trim();
    if (!src) return src;
    if (/^(https?:|blob:|data:)/i.test(src)) return src;
    src = src.replace(/^\.\//, "");
    if (inNativeWebView()) return MEDIA_BASE + src.replace(/^\/+/, "");
    return src;
  }

  function headDecision(res) {
    if (!res || res.status === 0) return "inconclusive";
    var rtype = "";
    try { rtype = String(res.type || ""); } catch (e0) {}
    if (rtype === "opaque" || rtype === "opaqueredirect") return "inconclusive";
    if (!res.ok) return "missing";
    var type = "";
    try { type = String(res.headers.get("content-type") || "").toLowerCase(); } catch (e1) {}
    if (type.indexOf("video") === -1) return "missing";
    return "play";
  }

  function mountClip(host, btn, src, still) {
    var card = host.closest(".video-card") || host;
    card.style.display = "block";
    var old = card.querySelector("video.catalog-clip");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var video = document.createElement("video");
    video.className = "catalog-clip";
    video.controls = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "metadata";
    var poster = still ? resolveMediaUrl(still) : "";
    if (poster) video.poster = poster;
    video.style.cssText = "width:100%;max-height:70vh;margin:0 0 8px;border-radius:8px;background:#000;display:block";
    video.addEventListener("error", function () { showMissing(host, btn); });
    video.src = resolveMediaUrl(src);
    card.insertBefore(video, card.firstChild);
    var playPromise = video.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(function () {
        /* Unmuted autoplay can be blocked even after a tap; controls stay so the user can start. */
      });
    }
  }

  function playSafe(btn) {
    var host = btn && btn.closest ? btn.closest(".video-player-host") : null;
    if (!host) return;
    var src = host.getAttribute("data-video-src") || "";
    var still = host.getAttribute("data-video-still") || "";
    var yid = youtubeId(src);
    if (yid) {
      btn.hidden = true;
      var stillYt = host.querySelector(".video-still");
      if (stillYt) stillYt.hidden = true;
      playYoutube(host, yid);
      return;
    }
    if (!src) {
      showMissing(host, btn);
      return;
    }
    btn.hidden = true;
    var stillImg = host.querySelector(".video-still");
    if (stillImg) stillImg.hidden = true;
    var open = document.querySelectorAll("#video-list video");
    for (var v = 0; v < open.length; v++) {
      try { open[v].pause(); } catch (e1) {}
      if (open[v].parentNode) open[v].parentNode.removeChild(open[v]);
    }
    if (inNativeWebView()) {
      mountClip(host, btn, src, still);
      return;
    }
    fetch(src, { method: "HEAD", cache: "no-store" }).then(function (res) {
      if (headDecision(res) === "missing") throw new Error("not-video");
      mountClip(host, btn, src, still);
    }).catch(function () {
      showMissing(host, btn);
    });
  }


  var REAL = {
    "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-1.mp4": 1,
    "media/videos/architectural/architectural-panel-cutting-excess-vinyl-after-install-2.mp4": 1,
    "media/videos/architectural/architectural-wall-vinyl-panel-using-heat-to-remove-fingers.mp4": 1,
    "media/videos/architectural/architectural-wall-wrap-squeegee-sequence.mp4": 1,
    "media/videos/architectural/architectural-wall-wrap.mp4": 1,
    "media/videos/architectural/cabinet-done.mp4": 1,
    "media/videos/architectural/vinyl-cabinet-installed.mp4": 1,
    "media/videos/architectural/vinyl-oncabinet8.mp4": 1,
    "media/videos/fleet/pink-caddy-wrap3.mp4": 1,
    "media/videos/fleet/pink-caddy-wrap4.mp4": 1,
    "media/videos/fleet/pink-caddy-wrap5.mp4": 1,
    "media/videos/fleet/pink-wrap-caddy-1.mp4": 1,
    "media/videos/fleet/satin-wrap-cherokee.mp4": 1,
    "media/videos/prep/cutting-vinyl-4.mp4": 1,
    "media/videos/prep/cutting-vinyl-5.mp4": 1,
    "media/videos/prep/cutting-vinyl-6.mp4": 1,
    "media/videos/prep/cutting-vinyl3.mp4": 1,
    "media/videos/prep/dull-blade-cut.mp4": 1,
    "media/videos/prep/grey-overlay-peel-magenta-base-stack.mp4": 1,
    "media/videos/prep/stroke-of-the-squeegee.mp4": 1,
    "media/videos/prep/torch-in-vinyl-3.mp4": 1,
    "media/videos/prep/torch-on-vinyl1.mp4": 1,
    "media/videos/prep/torch-on-vinyl2.mp4": 1,
    "media/videos/prep/translucent-vinyl.mp4": 1,
    "media/videos/prep/vinyl-cutting1.mp4": 1,
    "media/videos/prep/vinyl-removal.mp4": 1,
    "media/videos/prep/vinyl-squeegee-sequence.mp4": 1,
    "media/videos/qc/corngraphic.mp4": 1,
    "media/videos/trailer/trailer-rivets-and-marker-lights.mp4": 1,
    "media/videos/trailer/wrapping-around-trailer-marking-light.mp4": 1,
    "media/videos/van/rear-vehicle-gate-wrap.mp4": 1,
    "media/videos/architectural/architectural-cutting-vinyl-around-hinges.mp4": 1,
    "media/videos/architectural/architectural-wrap-cutting-around-hinges.mp4": 1,
    "media/videos/architectural/post-heat-panel-1.mp4": 1,
    "media/videos/architectural/architectural-post-heating-vinyl-2.mp4": 1,
    "media/videos/architectural/architectural-wall-wrap-panel-squeegeeing-styles.mp4": 1,
    "media/videos/architectural/kiosk-brick-film-corner-knife-trim.mp4": 1,
    "media/videos/architectural/controltac-liner-peel-box-floor-hang.mp4": 1,
    "media/videos/architectural/corner-tool-seat-yellow-hard-card.mp4": 1,
    "media/videos/architectural/corner-tuck-relief-knife.mp4": 1,
    "media/videos/architectural/hand-seat-corner-knife-trim.mp4": 1,
    "media/videos/architectural/gloss-recess-glass-out-yellow-squeegee.mp4": 1,
    "media/videos/fleet/dusty-rose-gmc-c-pillar-ladder-tuck.mp4": 1,
    "media/videos/fleet/dusty-rose-tailgate-gmc-emblem-bridge.mp4": 1,
    "media/videos/box-truck/blue-panel-hang-ford-e-450-cab-door.mp4": 1,
    "media/videos/rv-bus/class-c-rv-stripe-walkaround-ford-e-350.mp4": 1,
    "media/videos/trailer/magenta-rivet-field-tented-heads.mp4": 1,
    "media/videos/architectural/purple-wall-liner-peel-squeegee.mp4": 1,
  };
  /* 2.9.2: Search (polish.js) lists only clips that can play. */
  window.WRAP911_VIDEO_REAL = REAL;
  var FIRST = [
    "media/videos/trailer/trailer-rivets-and-marker-lights.mp4",
    "media/videos/van/rear-vehicle-gate-wrap.mp4"
  ];


  function isPaid() {
    try {
      if (window.WRAP911_GATE && window.WRAP911_GATE.paid) return !!window.WRAP911_GATE.paid();
      var lic = JSON.parse(localStorage.getItem("wrap911_license") || "null");
      if (!lic || lic.expired) return false;
      if (lic.expiresAt && Date.now() > Number(lic.expiresAt)) return false;
      return lic.plan === "pro" || lic.plan === "free" || lic.plan === "trial" || lic.sku === "seat" || lic.sku === "pack" || lic.sku === "pass" || lic.sku === "trial" || lic.sku === "field";
    } catch (e) { return false; }
  }
  function freeMax() {
    var c = window.WRAP911_CONFIG || {};
    return c.freeVideoSamples || 8;
  }

  function bucket(cat) {
    cat = String(cat || "").toLowerCase();
    if (cat.indexOf("problem") >= 0) return "Problems";
    if (cat.indexOf("arch") >= 0 || cat.indexOf("store") >= 0 || cat.indexOf("interior") >= 0 || cat.indexOf("prep") >= 0 || cat.indexOf("cabinet") >= 0) return "Interior";
    return "Vehicles";
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderVideos() {
    var list = document.getElementById("video-list");
    if (!list || !window.WRAP911_DATA) return;
    var catalog = window.WRAP911_DATA.VIDEO_CATALOG || [];
    var filterEl = document.getElementById("video-filter-cat");
    var filter = filterEl ? (filterEl.value || "") : "";
    var paid = isPaid();
    var rows = [];
    var i, item, src;
    for (i = 0; i < catalog.length; i++) {
      item = catalog[i];
      src = String(item.src || "").replace(/^\.\//, "");
      if (!REAL[src]) continue;
      if (filter && bucket(item.category) !== filter && item.category !== filter) continue;
      rows.push(item);
    }
    rows.sort(function (a, b) {
      var as = String(a.src || "");
      var bs = String(b.src || "");
      var ai = FIRST.indexOf(as);
      var bi = FIRST.indexOf(bs);
      if (ai < 0) ai = 99;
      if (bi < 0) bi = 99;
      return ai - bi;
    });
    /* Free look = catalog items flagged access:"free" (8 samples). Pack/Seat/HOME = everything playable. */
    if (!paid) {
      var free = [];
      for (i = 0; i < rows.length; i++) {
        if (rows[i].access === "free") free.push(rows[i]);
      }
      if (!free.length) {
        for (i = 0; i < rows.length; i++) if (FIRST.indexOf(String(rows[i].src || "")) >= 0) free.push(rows[i]);
      }
      rows = free.slice(0, freeMax());
    }
    var html = "";
    for (i = 0; i < rows.length; i++) {
      item = rows[i];
      src = String(item.src || "").replace(/^\.\//, "");
      var still = item.still || "";
      var sub = item.subgroup || item.subcategory || "";
      html += '<article class="card video-card" data-access="' + (item.access === "free" ? "free" : "paid") + '">' +
        '<div class="video-player-host" data-video-src="' + esc(src) + '" data-video-still="' + esc(still) + '">' +
        (still ? '<img class="video-still" alt="" loading="lazy" decoding="async" width="720" height="1280" src="' + esc(still) + '">' : '') +
        '<button type="button" class="video-play-btn">Play clip</button></div>' +
        '<div class="card-title">' + esc(item.title) + '</div>' +
        (item.shows ? '<div class="card-sub">What this shows: ' + esc(item.shows) + '</div>' : '') +
        (item.learn ? '<div class="card-sub">What to learn: ' + esc(item.learn) + '</div>' : '') +
        '<div class="card-sub">' + esc(bucket(item.category)) + (sub ? " · " + esc(sub) : "") + (!paid && item.access === "free" ? " · Free sample" : "") + '</div></article>';
    }
    if (!paid) {
      html += (window.WRAP911_NATIVE && window.WRAP911_NATIVE())
        ? '<div class="card tap teaser-paywall" role="button" tabindex="0"><div class="card-title">Rest of the bay videos</div><div class="card-sub">Shop Pack or Seat · Tap to unlock</div></div>'
        : '<div class="card tap teaser-paywall" role="button" tabindex="0"><div class="card-title">Rest of the bay videos</div><div class="card-sub">Pack $89.99 (5 seats) · Seat $24.99 · Tap to unlock</div></div>';
    }
    if (!html) html = '<p class="muted">No clips in this category.</p>';
    list.innerHTML = html;
  }
  window.renderVideos = renderVideos;
  window.WRAP911_APP = window.WRAP911_APP || {};
  window.WRAP911_APP.renderVideos = renderVideos;
  window.WRAP911_VIDEO_PLAYBACK = { inNativeWebView: inNativeWebView, headDecision: headDecision, resolveMediaUrl: resolveMediaUrl, MEDIA_BASE: MEDIA_BASE };

  function tidyVideos() {
    var list = document.getElementById("video-list");
    if (!list) return;
    var cards = list.querySelectorAll(".video-card, .card");
    var i, card, host, src;
    for (i = 0; i < cards.length; i++) {
      card = cards[i];
      if (card.classList.contains("teaser-paywall")) continue;
      host = card.querySelector("[data-video-src]");
      src = host ? (host.getAttribute("data-video-src") || "") : "";
      src = src.replace(/^\.\//, "");
      if (!src || !REAL[src]) card.remove();
    }
    for (i = FIRST.length - 1; i >= 0; i--) {
      host = list.querySelector('[data-video-src="' + FIRST[i] + '"]');
      card = host && (host.closest(".video-card") || host.closest(".card"));
      if (card && card.parentNode === list) list.insertBefore(card, list.firstChild);
    }
  }

  function bind() {
    var list = document.getElementById("video-list");
    if (!list || list.getAttribute("data-play-bound")) return;
    list.setAttribute("data-play-bound", "1");
    list.addEventListener("click", function (ev) {
      var btn = ev.target.closest(".video-play-btn");
      if (!btn) {
        var host = ev.target.closest(".video-player-host");
        if (!host || ev.target.closest("video, iframe")) return;
        btn = host.querySelector(".video-play-btn");
      }
      if (!btn || btn.hidden) return;
      ev.preventDefault();
      ev.stopPropagation();
      playSafe(btn);
    }, true);
  }

  function pinBack() {
    var header = document.querySelector(".app-header");
    if (!header) return;
    var apply = function () {
      var h = header.getBoundingClientRect().height;
      if (h > 0) document.documentElement.style.setProperty("--header-h", Math.ceil(h) + "px");
    };
    apply();
    window.addEventListener("resize", apply);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", apply);
  }

  function arm() {
    pinBack();
    bind();
    renderVideos();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arm);
  } else {
    arm();
  }
})();
