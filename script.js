// ============================================================
// MORDAZ — interacciones del sitio
// 1) Pestañas del menú  2) Menú móvil  3) Revelado al scroll
// ============================================================

// ---- 1) Pestañas del menú (Sánduches / Bebidas / Extras) ----
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".menu__panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");

    const objetivo = tab.dataset.tab;
    panels.forEach((p) => {
      p.classList.toggle("is-active", p.dataset.panel === objetivo);
    });
  });
});

// ---- 2) Menú móvil ----
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  const abierto = navLinks.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(abierto));
});

// Cerrar el menú móvil al elegir un enlace
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// ---- 3) Revelado suave al hacer scroll ----
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        observador.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll("[data-reveal]").forEach((el) => observador.observe(el));

// ---- Año dinámico en el footer ----
document.getElementById("year").textContent = new Date().getFullYear();
