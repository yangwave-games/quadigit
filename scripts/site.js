(function () {
  const root = document.documentElement;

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

  setLanguage(root.dataset.lang || "en");
})();
