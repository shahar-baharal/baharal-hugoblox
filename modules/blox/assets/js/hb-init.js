// Hugo Blox JS Global Init (CSP-friendly)
export const THEME_KEY = "wc-color-theme";

// The visitor's choice, or the site's default: "system", "light" or "dark".
export function themeChoice() {
  const modes = ["system", "light", "dark"];
  const stored = localStorage.getItem(THEME_KEY);
  if (modes.includes(stored)) return stored;
  const fallback = document.documentElement.dataset.wcThemeDefault;
  return modes.includes(fallback) ? fallback : "system";
}

export function applyTheme() {
  const root = document.documentElement;
  const choice = themeChoice();
  const dark = choice === "dark" || (choice === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  // CSS picks the menu button's icon from this, before first paint.
  root.dataset.themeChoice = choice;
}

export function applyHugoStyleFixes() {
  document.addEventListener("DOMContentLoaded", () => {
    const checkboxes = document.querySelectorAll("li input[type='checkbox'][disabled]");
    checkboxes.forEach((e) => {
      const parent = e.parentElement?.parentElement;
      if (parent) parent.classList.add("task-list");
    });

    const liNodes = document.querySelectorAll(".task-list li");
    liNodes.forEach((nodes) => {
      const textNodes = Array.from(nodes.childNodes).filter((node) => node.nodeType === 3 && node.textContent && node.textContent.trim().length > 1);
      if (textNodes.length > 0) {
        const span = document.createElement("label");
        textNodes[0].after(span);
        const input = nodes.querySelector("input[type='checkbox']");
        if (input) span.appendChild(input);
        span.appendChild(textNodes[0]);
      }
    });
  });
}
