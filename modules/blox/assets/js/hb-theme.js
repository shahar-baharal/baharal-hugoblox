// Hugo Blox Kit color mode menu: system (follows the device), light, dark.
import {applyTheme, THEME_KEY, themeChoice} from "./hb-init.js";

document.addEventListener("DOMContentLoaded", () => {
  const choosers = [...document.querySelectorAll(".theme-chooser")];

  const refresh = () => {
    applyTheme();
    const choice = themeChoice();
    document.querySelectorAll("[data-theme-choice]").forEach((item) => {
      item.setAttribute("aria-checked", String(item.dataset.themeChoice === choice));
    });
    // Dispatch `hbThemeChange` event to support themeable user plugins.
    document.dispatchEvent(
      new CustomEvent("hbThemeChange", {
        detail: {isDarkTheme: () => document.documentElement.classList.contains("dark")},
      }),
    );
  };

  choosers.forEach((chooser) => {
    const button = chooser.querySelector(".theme-toggle");
    const menu = chooser.querySelector(".theme-menu");
    const items = [...menu.querySelectorAll("[data-theme-choice]")];

    const close = (refocus) => {
      if (menu.hidden) return;
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (refocus) button.focus();
    };
    const open = () => {
      menu.hidden = false;
      button.setAttribute("aria-expanded", "true");
      (items.find((i) => i.getAttribute("aria-checked") === "true") || items[0]).focus();
    };

    button.addEventListener("click", () => (menu.hidden ? open() : close(true)));
    items.forEach((item) => {
      item.addEventListener("click", () => {
        const choice = item.dataset.themeChoice;
        // Nothing stored = the site's default mode.
        if (choice === window.hbb.defaultTheme) localStorage.removeItem(THEME_KEY);
        else localStorage.setItem(THEME_KEY, choice);
        refresh();
        close(true);
      });
    });
    chooser.addEventListener("keydown", (e) => {
      if (menu.hidden) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          open();
        }
        return;
      }
      const i = items.indexOf(document.activeElement);
      const target = {
        ArrowDown: items[(i + 1) % items.length],
        ArrowUp: items[(i - 1 + items.length) % items.length],
        Home: items[0],
        End: items[items.length - 1],
      }[e.key];
      if (target) {
        e.preventDefault();
        target.focus();
      } else if (e.key === "Escape") {
        close(true);
      } else if (e.key === "Tab") {
        close(false);
      }
    });
    document.addEventListener("click", (e) => {
      if (!chooser.contains(e.target)) close(false);
    });
  });

  refresh();
  // The device switched modes, or another tab changed the choice.
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refresh);
  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY || e.key === null) refresh();
  });
});
