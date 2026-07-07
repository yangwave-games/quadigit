(function () {
  const root = document.documentElement;

  function languageFromQuery() {
    const lang = new URLSearchParams(window.location.search).get("lang");
    return lang === "vi" || lang === "en" ? lang : "en";
  }

  function setLanguage(lang) {
    root.dataset.lang = lang === "vi" ? "vi" : "en";
    root.lang = root.dataset.lang;
    document.querySelectorAll("[data-set-lang]").forEach((button) => {
      const active = button.dataset.setLang === root.dataset.lang;
      button.setAttribute("aria-pressed", String(active));
    });
  }

  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.setLang));
  });

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => event.preventDefault());
  });

  setLanguage(languageFromQuery());
})();
