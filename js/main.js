// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn?.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

mobileMenu?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => mobileMenu.classList.add("hidden"));
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("reveal--visible");
    io.unobserve(entry.target);
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// Copy email button (simple, no backend)
const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");
const email = "hello@yourdomain.com";

copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    toast?.classList.remove("hidden");
    setTimeout(() => toast?.classList.add("hidden"), 1600);
  } catch (e) {
    alert("Gagal copy. Kamu bisa copy manual: " + email);
  }
});
