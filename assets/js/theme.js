(() => {
  const root = document.documentElement;
  const storageKey = "portfolio-theme";
  const localPreview = window.location.protocol === "file:";

  function readTheme() {
    let theme;
    if (localPreview) {
      theme = new URLSearchParams(window.location.search).get("theme");
    } else {
      try {
        theme = window.localStorage.getItem(storageKey);
      } catch {
        return null;
      }
    }
    return theme === "dark" || theme === "light" ? theme : null;
  }

  root.dataset.theme = readTheme() ?? "light";

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");

    function applyTheme(theme) {
      root.dataset.theme = theme;
      button.textContent = theme === "dark" ? "Light mode" : "Night mode";
    }

    applyTheme(root.dataset.theme);
    button.hidden = false;

    if (localPreview) {
      // Files can have separate storage, so pass the theme between local previews.
      for (const link of document.querySelectorAll('a[href]:not([href^="#"])')) {
        const url = new URL(link.href);
        if (url.protocol === "file:") {
          url.searchParams.set("theme", root.dataset.theme);
          link.href = url.href;
        }
      }
    }

    button.addEventListener("click", () => {
      const theme = root.dataset.theme === "dark" ? "light" : "dark";
      if (localPreview) {
        const url = new URL(window.location.href);
        url.searchParams.set("theme", theme);
        window.location.replace(url.href);
        return;
      }

      applyTheme(theme);
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch {
        // The current page can still change themes with storage disabled.
      }
    });

    window.addEventListener("pageshow", (event) => {
      if (event.persisted) {
        applyTheme(readTheme() ?? root.dataset.theme);
      }
    });
  });
})();
