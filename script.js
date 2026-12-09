// Mobile menu
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});

// Close the menu after tapping a link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  });
});

// Moving facts strip: add a second copy of the group for a seamless loop
// (done before translating, so the copy gets translated too)
const factsTrack = document.querySelector(".facts__track");
if (factsTrack) {
  const copy = factsTrack.firstElementChild.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  factsTrack.appendChild(copy);
}

// Language switcher: the flag cycles English → Čeština → Українська → English
const langButton = document.querySelector(".lang-switch");
const langFlag = langButton.querySelector(".flag");

function applyLanguage(code) {
  const texts = TRANSLATIONS[code];
  const lang = LANGUAGES.find((l) => l.code === code);

  document.documentElement.lang = code;
  document.title = texts["meta.title"];
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", texts["meta.description"]);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = texts[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = texts[el.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", texts[el.dataset.i18nAria]);
  });

  langFlag.src = lang.flag;
  langFlag.alt = lang.name;

  try {
    localStorage.setItem("lang", code);
  } catch (e) {}
}

function startLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (e) {}
  if (saved && TRANSLATIONS[saved]) return saved;
  // First visit: pick the visitor's browser language if we have it
  const browser = (navigator.language || "en").slice(0, 2);
  return TRANSLATIONS[browser] ? browser : "en";
}

let currentLang = startLanguage();
if (currentLang !== "en") applyLanguage(currentLang);

langButton.addEventListener("click", () => {
  const i = LANGUAGES.findIndex((l) => l.code === currentLang);
  currentLang = LANGUAGES[(i + 1) % LANGUAGES.length].code;
  applyLanguage(currentLang);
});

// Smooth scrolling (Lenis library, loaded in index.html)
if (
  window.Lenis &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const header = document.querySelector(".header");
  const lenis = new Lenis({
    duration: 1.2, // seconds; bigger = smoother and slower
    autoRaf: true,
    // Menu links scroll smoothly too and stop just below the sticky header
    anchors: { offset: -(header ? header.offsetHeight : 68) },
  });
}

// Gentle fade-in of blocks while scrolling
const revealItems = document.querySelectorAll(
  ".section-title, .levels__text, .level, .message, .step, .about__photos img, .about__text p, .contact-item"
);

revealItems.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((el) => observer.observe(el));
