import { initSearch, openSearch } from "./search-overlay.js";
import { fullDate } from "../lib/hijri.js";

function markActiveNav() {
  const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const normalised = file === "" ? "index.html" : file;
  document.querySelectorAll(".nav a, .drawer a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const target = href.split("?")[0].split("/").pop().toLowerCase();
    if (target && target === normalised) link.setAttribute("aria-current", "page");
  });
}

function initDrawer() {
  const drawer = document.querySelector("[data-drawer]");
  const toggle = document.querySelector("[data-drawer-toggle]");
  const close = document.querySelector("[data-drawer-close]");
  if (!drawer || !toggle) return;

  const openDrawer = () => {
    drawer.dataset.open = "true";
    toggle.setAttribute("aria-expanded", "true");
    document.documentElement.style.overflow = "hidden";
    if (close) close.focus();
  };

  const closeDrawer = () => {
    drawer.dataset.open = "false";
    toggle.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    toggle.focus();
  };

  toggle.addEventListener("click", openDrawer);
  if (close) close.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.dataset.open === "true") closeDrawer();
  });
}

function initReveal() {
  const elements = [...document.querySelectorAll("[data-reveal]")];
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
  );

  elements.forEach((el, index) => {
    el.style.setProperty("--delay", `${(index % 6) * 55}ms`);
    observer.observe(el);
  });
}

function initDates() {
  document.querySelectorAll("[data-hijri]").forEach((node) => {
    node.textContent = fullDate();
  });
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
}

export function initChrome() {
  markActiveNav();
  initDrawer();
  initReveal();
  initSearch();
  initDates();

  document.querySelectorAll("[data-search-open]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openSearch();
    });
  });
}
