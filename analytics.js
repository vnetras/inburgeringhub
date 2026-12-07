// InburgeringHub — Google Analytics 4 (G-5R8LP3ZT7G) + Google Consent Mode v2 (GDPR/EU)
(function () {
  var GA_ID = "G-5R8LP3ZT7G";
  var CONSENT_KEY = "ih_ga_consent";
  var LANG_KEY = "ih_lang";

  function readConsent() {
    try {
      var v = localStorage.getItem(CONSENT_KEY);
      if (v === "granted" || v === "denied") return v;
    } catch (e) {}
    return null;
  }

  function saveConsent(val) {
    try {
      localStorage.setItem(CONSENT_KEY, val);
    } catch (e) {}
  }

  function getLang() {
    var path = window.location.pathname || "/";
    if (path === "/ru" || path.indexOf("/ru/") === 0) return "ru";
    var pageLang = document.documentElement.getAttribute("data-page-lang");
    if (pageLang === "en" || pageLang === "ru") return pageLang;
    if (path === "/knm" || path.indexOf("/knm/") === 0 || path === "/schrijven" || path.indexOf("/schrijven/") === 0) return "en";
    try {
      return localStorage.getItem(LANG_KEY) === "ru" ? "ru" : "en";
    } catch (e) {}
    return document.documentElement.lang === "ru" ? "ru" : "en";
  }

  // 1. Initialize Google Consent Mode v2 BEFORE gtag.js loads
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  var saved = readConsent();
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: saved === "granted" ? "granted" : "denied",
    wait_for_update: 500
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  // 2. Bilingual compact consent banner (shown only until user chooses Accept or Decline)
  function injectStyles() {
    if (document.getElementById("ih-consent-style")) return;
    var css =
      "#ih-consent-bar{position:fixed;left:1rem;bottom:4.5rem;z-index:9999;max-width:348px;width:calc(100vw - 2rem);" +
      "background:#ffffff;color:#0f172a;border:1px solid rgba(15,23,42,0.14);border-radius:14px;" +
      "box-shadow:0 16px 38px -12px rgba(15,23,42,0.22);padding:0.8rem 0.95rem;" +
      "font-family:Manrope,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:0.82rem;line-height:1.45;}" +
      "#ih-consent-bar p{margin:0 0 0.6rem;color:#334155;}" +
      "#ih-consent-bar a{color:#1d3f8a;font-weight:600;text-decoration:underline;}" +
      "#ih-consent-bar .ih-c-btns{display:flex;gap:0.45rem;justify-content:flex-end;flex-wrap:wrap;}" +
      "#ih-consent-bar button{font:inherit;font-weight:700;font-size:0.79rem;padding:0.4rem 0.8rem;min-height:34px;border-radius:8px;cursor:pointer;border:1px solid transparent;}" +
      "#ih-consent-bar button:focus-visible,#ih-consent-bar a:focus-visible{outline:2px solid #1d3f8a;outline-offset:2px;}" +
      "#ih-consent-bar .ih-c-decline{background:#f8fafc;color:#334155;border-color:rgba(15,23,42,0.18);}" +
      "#ih-consent-bar .ih-c-accept{background:#1d3f8a;color:#ffffff;}" +
      "@media (max-width:600px){#ih-consent-bar{left:0.65rem;right:0.65rem;bottom:0.65rem;width:auto;max-width:none;padding:0.65rem 0.8rem;font-size:0.79rem;}#ih-consent-bar p{margin:0 0 0.45rem;}}" +
      "@media print{#ih-consent-bar{display:none !important;}}";
    var st = document.createElement("style");
    st.id = "ih-consent-style";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function renderBanner() {
    var existing = document.getElementById("ih-consent-bar");
    if (existing) existing.remove();
    if (readConsent() !== null) return;
    if (!document.body) return;

    injectStyles();
    var isRu = getLang() === "ru";
    var bar = document.createElement("aside");
    bar.id = "ih-consent-bar";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", isRu ? "Настройки cookie и аналитики" : "Analytics cookies preference");
    bar.innerHTML =
      "<p>" +
      (isRu
        ? 'Мы используем Google Analytics (с режимом согласия), чтобы понимать, какие задания полезнее. <a href="/privacy">Подробнее</a>.'
        : 'We use Google Analytics (with Consent Mode) to understand which practice tools help most. <a href="/privacy">Privacy Policy</a>.') +
      "</p>" +
      '<div class="ih-c-btns">' +
      '<button type="button" class="ih-c-decline" data-ih-consent="denied">' + (isRu ? "Отклонить" : "Decline") + "</button>" +
      '<button type="button" class="ih-c-accept" data-ih-consent="granted">' + (isRu ? "Принять" : "Accept") + "</button>" +
      "</div>";

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-ih-consent]");
      if (!btn) return;
      var choice = btn.getAttribute("data-ih-consent");
      saveConsent(choice);
      window.gtag("consent", "update", {
        analytics_storage: choice === "granted" ? "granted" : "denied"
      });
      bar.remove();
    });

    document.body.appendChild(bar);
  }

  window.ihResetConsent = function () {
    try {
      localStorage.removeItem(CONSENT_KEY);
    } catch (e) {}
    renderBanner();
  };

  // Lightweight privacy-safe GA4 event helper (respects Google Consent Mode v2; never send user text/PII)
  window.ihTrack = function (eventName, params) {
    if (!eventName || typeof window.gtag !== "function") return;
    try {
      var clean = {};
      if (params && typeof params === "object") {
        Object.keys(params).forEach(function (k) {
          var v = params[k];
          if (v !== undefined && v !== null && v !== "") clean[k] = v;
        });
      }
      if (!clean.lang) clean.lang = getLang();
      clean.page_path = window.location.pathname || "/";
      window.gtag("event", String(eventName), clean);
    } catch (e) {}
  };

  // Re-render banner language if user clicks EN/RU toggle while banner is visible
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-set-lang],[data-action='set-ui-lang']")) {
      setTimeout(function () {
        if (document.getElementById("ih-consent-bar")) renderBanner();
      }, 30);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderBanner);
  } else {
    renderBanner();
  }
})();
