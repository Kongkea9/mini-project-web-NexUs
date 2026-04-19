// Theme
const html = document.documentElement;
const savedTheme = localStorage.getItem("nexus-theme") || "dark";
html.setAttribute("data-theme", savedTheme);

function toggleTheme() {
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("nexus-theme", next);
  document
    .querySelectorAll(".theme-toggle")
    .forEach((t) => t.classList.toggle("on", next === "light"));
}

// Scroll reveal
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  els.forEach((el) => io.observe(el));
}

// Navbar scroll
function initNavbar() {
  const nav = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    nav.style.background =
      window.scrollY > 50
        ? html.getAttribute("data-theme") === "dark"
          ? "rgba(10,10,15,0.98)"
          : "rgba(250,250,255,0.98)"
        : "";
  });
}

// Mobile menu
function initMobileMenu() {
  const hamburger = document.querySelector(".nav-hamburger");
  const menu = document.querySelector(".mobile-menu");
  if (!hamburger || !menu) return;
  hamburger.addEventListener("click", () => {
    menu.classList.toggle("open");
    document.body.style.overflow = menu.classList.contains("open")
      ? "hidden"
      : "";
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      document.body.style.overflow = "";
    }),
  );
}

// Search overlay
function initSearch() {
  const overlay = document.querySelector(".search-overlay");
  const searchBtns = document.querySelectorAll(".search-btn");
  const closeBtn = overlay?.querySelector(".search-close");
  searchBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      overlay?.classList.add("open");
      overlay?.querySelector("input")?.focus();
    }),
  );
  closeBtn?.addEventListener("click", () => overlay.classList.remove("open"));
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") overlay?.classList.remove("open");
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      overlay?.classList.add("open");
    }
  });
}

// Toast
function showToast(msg, type = "success") {
  const icons = { success: "✓", error: "✕", info: "ℹ" };
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-text">${msg}</span><span class="toast-close" onclick="this.parentElement.remove()">✕</span>`;
  document.body.appendChild(t);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => t.classList.add("show"));
  });
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 400);
  }, 3000);
}

// Cart
let cart = JSON.parse(localStorage.getItem("nexus-cart") || "[]");
function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = total;
    el.style.display = total > 0 ? "flex" : "none";
  });
}
function addToCart(id, name, price, qty = 1) {
  const existing = cart.find((i) => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, name, price, qty });
  localStorage.setItem("nexus-cart", JSON.stringify(cart));
  updateCartBadge();
  showToast(`${name} added to cart!`);
}

// Accordion
function initAccordion() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const content = item.querySelector(".accordion-content");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".accordion-item").forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".accordion-content").style.maxHeight = "0";
      });
      if (!wasOpen) {
        item.classList.add("open");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

// Tabs
function initTabs() {
  document.querySelectorAll(".tabs").forEach((tabGroup) => {
    tabGroup.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabGroup
          .querySelectorAll(".tab-btn")
          .forEach((b) => b.classList.toggle("active", b === btn));
        document
          .querySelectorAll(".tab-panel")
          .forEach((p) => p.classList.toggle("active", p.id === target));
      });
    });
  });
}

// Wishlist
const wishlist = JSON.parse(localStorage.getItem("nexus-wishlist") || "[]");
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) wishlist.splice(idx, 1);
  else wishlist.push(id);
  localStorage.setItem("nexus-wishlist", JSON.stringify(wishlist));
  return wishlist.includes(id);
}

// Active nav link
function setActiveNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === current || (current === "" && href === "index.html"))
      a.classList.add("active");
  });
}

// Theme toggles sync
function syncThemeToggles() {
  const isDark = html.getAttribute("data-theme") === "dark";
  document
    .querySelectorAll(".theme-toggle")
    .forEach((t) => t.classList.toggle("on", !isDark));
}

// Init all
document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initNavbar();
  initMobileMenu();
  initSearch();
  initAccordion();
  initTabs();
  updateCartBadge();
  setActiveNav();
  syncThemeToggles();
});
