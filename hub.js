// Shared InburgeringHub language switcher:
// - On single-language paired pages (html[data-page-lang]), EN/RU switcher uses real links (<a data-switch-lang>)
//   and syncs localStorage "ih_lang".
// - On root-only legal pages (/about, /privacy, /contact), EN/RU toggles in-page language on the same URL.
(function () {
  var LANG_KEY = "ih_lang";
  var pageLang = document.documentElement.getAttribute("data-page-lang");

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang === "ru" ? "ru" : "en");
    } catch (e) {}
  }

  function detectInitialLang() {
    if (pageLang === "en" || pageLang === "ru") return pageLang;
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "ru") return saved;
    } catch (e) {}
    return "en";
  }

  function syncLegalNavLinks(lang) {
    if (pageLang) return;
    var p = lang === "ru" ? "/ru" : "";
    var map = {
      home: p + "/",
      knm: p + "/knm/",
      schrijven: p + "/schrijven/",
      guides: p + "/guides/"
    };
    document.querySelectorAll("a[data-nav-key]").forEach(function (a) {
      var k = a.getAttribute("data-nav-key");
      if (map[k]) a.setAttribute("href", map[k]);
    });
  }

  function applyInPageLang(lang) {
    var safe = lang === "ru" ? "ru" : "en";
    document.documentElement.setAttribute("data-ui-lang", safe);
    document.documentElement.setAttribute("lang", safe);
    saveLang(safe);
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var isAct = btn.getAttribute("data-set-lang") === safe;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });
    syncLegalNavLinks(safe);
  }

  if (pageLang === "en" || pageLang === "ru") {
    saveLang(pageLang);
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll("[data-switch-lang]").forEach(function (a) {
        a.addEventListener("click", function () {
          saveLang(a.getAttribute("data-switch-lang"));
        });
      });
    });
  } else {
    applyInPageLang(detectInitialLang());
    document.addEventListener("DOMContentLoaded", function () {
      applyInPageLang(detectInitialLang());
      document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyInPageLang(btn.getAttribute("data-set-lang"));
        });
      });
    });
  }
})();
