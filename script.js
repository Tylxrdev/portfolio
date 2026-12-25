/* Portfolio v2 script: loading screen, menu tray, active link,
   certificate pop-up and contact form. */

/* ---------- 1. Loading screen ---------- */
const loader = document.querySelector("#loader");
const fill = document.querySelector("#loader-fill");
const startTime = Date.now();
let progress = 0;

// Fake progress creeps up to 90%, then jumps to 100% when the page has loaded
const ticker = setInterval(function () {
  progress = Math.min(progress + 6, 90);
  fill.style.width = progress + "%";
}, 100);

function hideLoader() {
  clearInterval(ticker);
  fill.style.width = "100%";
  const wait = Math.max(0, 1100 - (Date.now() - startTime));  // show at least 1.1 seconds
  setTimeout(function () {
    loader.classList.add("done");
    document.body.style.overflow = "";
  }, wait);
}

document.body.style.overflow = "hidden";
window.addEventListener("load", hideLoader);
setTimeout(hideLoader, 5000);   // safety: never stay stuck


/* ---------- 2. Menu tray ---------- */
const burger = document.querySelector("#burger");
const tray = document.querySelector("#tray");

function setTray(open) {
  document.body.classList.toggle("tray-open", open);
  burger.setAttribute("aria-expanded", String(open));
  tray.setAttribute("aria-hidden", String(!open));
  if (open) {
    document.querySelector("#tray-close").focus();
  } else {
    burger.focus();
  }
}

burger.addEventListener("click", function () { setTray(true); });
document.querySelector("#tray-close").addEventListener("click", function () { setTray(false); });
document.querySelector("#scrim").addEventListener("click", function () { setTray(false); });
tray.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () { document.body.classList.remove("tray-open"); });
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && document.body.classList.contains("tray-open")) {
    setTray(false);
  }
});


/* ---------- 3. Highlight the nav link for the section you're reading ---------- */
const navLinks = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(function (s) { observer.observe(s); });


/* ---------- 4. Certificate pop-up ---------- */
const cert = document.querySelector("#cert");
const certDialog = document.querySelector("#cert-dialog");

// If the image file is missing, show the "add your certificate" note
document.querySelector("#cert-img").addEventListener("error", function () {
  cert.classList.add("missing");
});

document.querySelector("#cert-open").addEventListener("click", function () {
  if (!cert.classList.contains("missing")) { certDialog.showModal(); }
});
document.querySelector("#cert-close").addEventListener("click", function () { certDialog.close(); });
certDialog.addEventListener("click", function (event) {
  if (event.target === certDialog) { certDialog.close(); }   // click outside to close
});


/* ---------- 5. Contact form ----------
   Sending needs a form service. Make a free form at formspree.io (or web3forms.com),
   then paste its URL below. Until then, the form opens your email app instead. */
const FORM_ENDPOINT = "https://formspree.io/f/mrpkreob";   // example: "https://formspree.io/f/xxxxxxxx"
const MY_EMAIL = "tyleraigbekaen@gmail.com";

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const data = new FormData(form);
  if (data.get("website")) { return; }   // hidden field: only bots fill it

  // Check the three fields
  let ok = true;
  ["name", "email", "message"].forEach(function (field) {
    const el = form.elements[field];
    const bad = el.value.trim() === "" || (field === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
    el.classList.toggle("invalid", bad);
    if (bad) { ok = false; }
  });
  if (!ok) { formStatus.textContent = "Please fill in your name, a valid email and a message."; return; }

  if (!FORM_ENDPOINT) {
    const body = data.get("message") + "\n\nFrom: " + data.get("name") + " (" + data.get("email") + ")";
    window.location.href = "mailto:" + MY_EMAIL + "?subject=" + encodeURIComponent("Portfolio message from " + data.get("name")) + "&body=" + encodeURIComponent(body);
    formStatus.textContent = "Opening your email app...";
    return;
  }

  formStatus.textContent = "Sending...";
  try {
    const response = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (response.ok) {
      form.reset();
      formStatus.textContent = "Message sent. Thank you, I'll reply soon.";
    } else {
      formStatus.textContent = "Message not sent. Please email me directly at " + MY_EMAIL + ".";
    }
  } catch (error) {
    formStatus.textContent = "No connection. Please try again or email " + MY_EMAIL + ".";
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();