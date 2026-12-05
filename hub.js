// Shared InburgeringHub language switcher (synced via localStorage "ih_lang")
(function () {
  const LANG_KEY = "ih_lang";

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "ru") return saved;
    } catch (e) {}
    return "en"; // Default English for global audience & SEO
  }

  function applyLang(lang) {
    const safe = lang === "ru" ? "ru" : "en";
    document.documentElement.setAttribute("data-ui-lang", safe);
    document.documentElement.setAttribute("lang", safe);
    try {
      localStorage.setItem(LANG_KEY, safe);
    } catch (e) {}
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === safe);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === safe ? "true" : "false");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(detectInitialLang());
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.getAttribute("data-set-lang")));
    });
  });

  // Apply immediately to avoid flash if RU was previously selected
  applyLang(detectInitialLang());
})();
