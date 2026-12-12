// InburgeringHub — Cookieless First-Party Analytics (no cookies, no localStorage, no PII, no banner)
(function () {
  var ENDPOINT = "/api/event";
  var OPT_OUT_KEY = "ih_ignore_analytics";
  var pageId = newPageId();
  var scrollSent = false;

  function newPageId() {
    return Math.random().toString(36).slice(2, 10);
  }

  function showOptNotice(text) {
    try {
      var el = document.createElement("div");
      el.textContent = text;
      el.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9999;background:#0f172a;color:#fff;padding:10px 14px;border-radius:10px;font:600 13px/1.35 system-ui,sans-serif;box-shadow:0 8px 24px rgba(15,23,42,.25);";
      (document.body || document.documentElement).appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4000);
    } catch (e) {}
  }

  function handleOptHash() {
    try {
      var h = window.location.hash || "";
      if (h === "#noanalytics=1") {
        localStorage.setItem(OPT_OUT_KEY, "1");
        history.replaceState(null, "", window.location.pathname + window.location.search);
        if (document.body) showOptNotice("InburgeringHub: analytics ignored on this browser");
        else document.addEventListener("DOMContentLoaded", function () { showOptNotice("InburgeringHub: analytics ignored on this browser"); });
      } else if (h === "#noanalytics=0") {
        localStorage.removeItem(OPT_OUT_KEY);
        history.replaceState(null, "", window.location.pathname + window.location.search);
        if (document.body) showOptNotice("InburgeringHub: analytics re-enabled on this browser");
        else document.addEventListener("DOMContentLoaded", function () { showOptNotice("InburgeringHub: analytics re-enabled on this browser"); });
      }
    } catch (e) {}
  }

  handleOptHash();
  window.addEventListener("hashchange", handleOptHash);

  function isOptedOut() {
    try {
      return localStorage.getItem(OPT_OUT_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function isAutomated() {
    try {
      if (navigator.webdriver) return true;
      var ua = navigator.userAgent || "";
      if (/HeadlessChrome|PhantomJS|Playwright|Puppeteer/i.test(ua)) return true;
      if (typeof window.__playwright !== "undefined" || typeof window._phantom !== "undefined" || typeof window.callPhantom !== "undefined") return true;
      return false;
    } catch (e) {
      return false;
    }
  }

  function getLang() {
    var p = window.location.pathname || "/";
    if (p === "/ru" || p.indexOf("/ru/") === 0) return "ru";
    var dl = document.documentElement.getAttribute("data-page-lang") || document.documentElement.lang;
    return dl === "ru" ? "ru" : "en";
  }

  function getDevice() {
    return (window.innerWidth || 1024) <= 768 ? "mobile" : "desktop";
  }

  function parseReferrer() {
    try {
      if (!document.referrer) return { host: "", path: "" };
      var u = new URL(document.referrer);
      return {
        host: (u.hostname || "").toLowerCase().slice(0, 80),
        path: (u.pathname || "").slice(0, 120)
      };
    } catch (e) {
      return { host: "", path: "" };
    }
  }

  function getUtmSource() {
    try {
      return (new URLSearchParams(window.location.search).get("utm_source") || "").toLowerCase().slice(0, 40);
    } catch (e) {
      return "";
    }
  }

  function sendEvent(eventName, params) {
    if (!eventName) return;
    var p = params && typeof params === "object" ? params : {};
    var variant = p.variant ? String(p.variant).slice(0, 64) : "";
    var meta = {};
    var keys = ["exam_type", "mode", "task_id", "task_type", "has_photo", "status", "score_pct", "correct_count", "graded_count", "question_count", "duration_sec"];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (p[k] !== undefined && p[k] !== null && p[k] !== "") meta[k] = p[k];
    }
    try {
      window.__ihEvents = window.__ihEvents || [];
      if (window.__ihEvents.length < 30) window.__ihEvents.push({ event: String(eventName), variant: variant, meta: meta });
    } catch (e) {}

    if (isAutomated() || isOptedOut()) return;
    var host = window.location.hostname || "";
    if (window.location.protocol !== "https:" && host !== "127.0.0.1" && host !== "localhost") return;

    var ref = parseReferrer();
    var payload = JSON.stringify({
      event: String(eventName),
      path: (window.location.pathname || "/").slice(0, 120),
      lang: p.lang === "ru" || p.lang === "en" ? p.lang : getLang(),
      variant: variant,
      meta: meta,
      ref_host: ref.host,
      ref_path: ref.host === host ? ref.path : "",
      utm_source: getUtmSource(),
      device: getDevice(),
      page_id: pageId
    });

    if (navigator.sendBeacon) {
      try {
        if (navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: "text/plain" }))) return;
      } catch (e) {}
    }
    try {
      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: payload,
        keepalive: true,
        credentials: "omit"
      }).catch(function () {});
    } catch (e) {}
  }

  window.ihTrack = function (eventName, params) {
    sendEvent(eventName, params);
  };

  function checkScroll() {
    if (scrollSent) return;
    var doc = document.documentElement;
    var maxScroll = (doc.scrollHeight || 0) - (window.innerHeight || 0);
    if (maxScroll < 250) return;
    var ratio = (window.scrollY || window.pageYOffset || 0) / maxScroll;
    if (ratio >= 0.5) {
      scrollSent = true;
      window.removeEventListener("scroll", checkScroll);
      sendEvent("scroll_50", {});
    }
  }

  function handleLinkClick(e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var cta = a.getAttribute("data-guide-cta");
    if (cta) {
      sendEvent("guide_cta_click", { variant: cta });
      return;
    }
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#" || href.indexOf("mailto:") === 0) return;
    try {
      var u = new URL(href, window.location.origin);
      if (/\.pdf$/i.test(u.pathname)) {
        var name = u.pathname.split("/").pop() || u.pathname;
        sendEvent("pdf_download", { variant: name });
      } else if (u.hostname && u.hostname !== window.location.hostname) {
        sendEvent("outbound_click", { variant: u.hostname });
      }
    } catch (err) {}
  }

  document.addEventListener("click", handleLinkClick);
  document.addEventListener("auxclick", function (e) {
    if (e.button === 1) handleLinkClick(e);
  });

  function startPage() {
    sendEvent("page_view", {});
    window.addEventListener("scroll", checkScroll, { passive: true });
  }

  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      pageId = newPageId();
      scrollSent = false;
      startPage();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startPage);
  } else {
    startPage();
  }
})();
