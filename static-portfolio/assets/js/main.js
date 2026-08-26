(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const menuToggle = document.querySelector(".navbar-toggler");
  const navigation = document.querySelector(".navbar-collapse");
  const storedTheme = localStorage.getItem("portfolio-theme");

  if (storedTheme === "light" || storedTheme === "dark") {
    root.dataset.theme = storedTheme;
  }

  const syncThemeButton = () => {
    const isDark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    themeToggle.querySelector("span").textContent = isDark ? "☼" : "◐";
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      isDark ? "#071311" : "#f4f5ed"
    );
  };

  syncThemeButton();
  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    syncThemeButton();
  });

  menuToggle.addEventListener("click", () => {
    const open = !navigation.classList.contains("show");
    navigation.classList.toggle("show", open);
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("show");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".project-row[data-category]").forEach((project) => {
        project.hidden = selected !== "all" && project.dataset.category !== selected;
      });
    });
  });

  const copyButton = document.querySelector("[data-copy-email]");
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("proofficebro@gmail.com");
      copyButton.textContent = "Email copied";
      window.setTimeout(() => { copyButton.textContent = "Copy email address"; }, 1800);
    } catch {
      window.location.href = "mailto:proofficebro@gmail.com";
    }
  });

  document.querySelector("[data-year]").textContent = new Date().getFullYear();
})();
