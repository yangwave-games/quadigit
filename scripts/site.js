(function () {
  const root = document.documentElement;
  const storageKey = "quadigit-lang";

  function storedLanguage() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(storageKey, lang);
    } catch (error) {
      // Ignore storage failures; query parameters still carry the language.
    }
  }

  function languageFromQuery() {
    const lang = new URLSearchParams(window.location.search).get("lang");
    if (lang === "vi" || lang === "en") {
      return lang;
    }

    const storedLang = storedLanguage();
    return storedLang === "vi" || storedLang === "en" ? storedLang : "en";
  }

  function localizedHref(href, lang) {
    if (!href || href === "#" || href.startsWith("mailto:")) {
      return href;
    }

    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) {
      return href;
    }

    url.searchParams.set("lang", lang);
    return `${url.pathname}${url.search}${url.hash}`;
  }

  function syncInternalLinks(lang) {
    document.querySelectorAll("a[href]").forEach((link) => {
      link.setAttribute("href", localizedHref(link.getAttribute("href"), lang));
    });
  }

  function syncCurrentUrl(lang) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }

  function setLanguage(lang) {
    root.dataset.lang = lang === "vi" ? "vi" : "en";
    root.lang = root.dataset.lang;
    saveLanguage(root.dataset.lang);
    document.querySelectorAll("[data-set-lang]").forEach((button) => {
      const active = button.dataset.setLang === root.dataset.lang;
      button.setAttribute("aria-pressed", String(active));
    });
    syncInternalLinks(root.dataset.lang);
    syncCurrentUrl(root.dataset.lang);
  }

  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.setLang));
  });

  document.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (href === "#") {
        event.preventDefault();
        return;
      }

      const localized = localizedHref(href, root.dataset.lang);
      if (localized && localized !== href) {
        link.setAttribute("href", localized);
      }
    });
  });

  setLanguage(languageFromQuery());
})();
