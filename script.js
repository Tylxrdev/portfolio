/* ==========================================================
   Portfolio interactivity
   1. Dark mode toggle (remembers your choice)
   2. Collapsible menu on small screens
   3. Highlight the section you're reading
   4. Back-to-top button
   ========================================================== */

const root = document.documentElement;

// Tell the CSS that JavaScript is running (see ".js .nav-collapsed" in style.css)
root.classList.add("js");


/* ---------- 1. Dark mode ---------- */

const themeButton = document.querySelector(".theme-toggle");

// localStorage can fail in some browsers, so we wrap it in try/catch.
function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    // Not saved, but the toggle still works for this visit.
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.setAttribute("data-theme", theme);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(isDark));
}

// Use the saved choice. If there isn't one, follow the device's setting.
const deviceIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(getSavedTheme() || (deviceIsDark ? "dark" : "light"));

themeButton.addEventListener("click", function () {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
});


/* ---------- 2. Collapsible menu (small screens) ---------- */

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");

// Start collapsed. The CSS only hides it on small screens.
nav.classList.add("nav-collapsed");

function setMenu(open) {
  nav.classList.toggle("nav-collapsed", !open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", function () {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

// Close the menu after choosing a section
nav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    setMenu(false);
  }
});

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});


/* ---------- 3. Highlight the section you're reading ---------- */

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-list a");

function highlightLink(id) {
  navLinks.forEach(function (link) {
    const isCurrent = link.getAttribute("href") === "#" + id;
    if (isCurrent) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// IntersectionObserver tells us when a section enters the middle band of the screen.
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        highlightLink(entry.target.id);
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach(function (section) {
  observer.observe(section);
});


/* ---------- 4. Back-to-top button ---------- */

const topButton = document.querySelector(".to-top");

window.addEventListener("scroll", function () {
  // Show the button after scrolling down 600px
  topButton.hidden = window.scrollY < 600;
});

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});