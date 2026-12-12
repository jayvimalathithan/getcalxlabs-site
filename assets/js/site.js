/**
 * CALX LABS — Global Site Script & Single-Source Logo Injector
 * Edit ONLY `buildCalxLogoSVG` below to update the logo across all pages.
 */
(function () {
  let uidCounter = 0;

  function buildCalxLogoSVG(variant) {
    uidCounter += 1;
    const gradId = "calxFibGrad_" + uidCounter;
    const arrowGradId = "calxArrowGrad_" + uidCounter;
    const isBadge = variant === "badge";
    const size = isBadge ? 42 : 176;

    return `
      <svg class="${isBadge ? "brand-logo" : "hero-emblem"}" viewBox="0 0 140 140" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Calx Labs Fibonacci Spiral and Arrow Logo">
        <defs>
          <linearGradient id="${gradId}" x1="20" y1="120" x2="120" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#D97706" />
            <stop offset="50%" stop-color="#F59E0B" />
            <stop offset="100%" stop-color="#FDE047" />
          </linearGradient>
          <linearGradient id="${arrowGradId}" x1="116" y1="96" x2="116" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F59E0B" />
            <stop offset="100%" stop-color="#FEF08A" />
          </linearGradient>
        </defs>

        ${isBadge ? `<rect x="4" y="4" width="132" height="132" rx="34" fill="#181512" stroke="url(#${gradId})" stroke-width="4" />` : ""}

        <g stroke="rgba(253, 224, 71, 0.16)" stroke-width="1.2">
          <rect x="32" y="36" width="84" height="84" rx="4" />
          <line x1="64" y1="36" x2="64" y2="120" />
          <line x1="32" y1="68" x2="64" y2="68" />
          <line x1="44" y1="68" x2="44" y2="88" />
          <line x1="44" y1="80" x2="64" y2="80" />
        </g>

        <path
          class="fibo-path"
          d="M 52 76
             A 4 4 0 0 1 56 72
             A 4 4 0 0 1 60 76
             A 8 8 0 0 1 52 84
             A 12 12 0 0 1 40 72
             A 20 20 0 0 1 60 52
             A 32 32 0 0 1 92 84
             A 52 52 0 0 0 116 68"
          stroke="url(#${gradId})"
          stroke-width="${isBadge ? "6.5" : "5.5"}"
          stroke-linecap="round"
        />

        <g class="arrow-path">
          <line
            x1="116" y1="98"
            x2="116" y2="18"
            stroke="url(#${arrowGradId})"
            stroke-width="${isBadge ? "6" : "5"}"
            stroke-linecap="round"
          />
          <path
            d="M 103 31 L 116 15 L 129 31"
            stroke="#FEF08A"
            stroke-width="${isBadge ? "6" : "5"}"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M 108 104 L 116 95 L 124 104 M 108 94 L 116 85 L 124 94"
            stroke="#F59E0B"
            stroke-width="${isBadge ? "4.5" : "3.8"}"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>
      </svg>
    `;
  }

  function dismissLoader() {
    try {
      const loader = document.getElementById("calx-loader");
      if (loader) {
        loader.classList.add("is-hidden");
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
        loader.style.pointerEvents = "none";
      }
    } catch (_) {}
  }

  function initLogos() {
    try {
      document.querySelectorAll("[data-calx-logo]").forEach((slot) => {
        const variant = slot.getAttribute("data-calx-logo") || "badge";
        slot.innerHTML = buildCalxLogoSVG(variant);
      });
    } catch (_) {}
  }

  function initNavigation() {
    try {
      const navToggle = document.querySelector(".nav-toggle");
      const siteNav = document.getElementById("siteNav");
      if (navToggle && siteNav) {
        navToggle.addEventListener("click", () => {
          const expanded = navToggle.getAttribute("aria-expanded") === "true";
          navToggle.setAttribute("aria-expanded", String(!expanded));
          siteNav.classList.toggle("open");
        });
      }

      document.querySelectorAll(".nav-dropdown").forEach((drop) => {
        const btn = drop.querySelector(".nav-drop-btn");
        if (btn) {
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            drop.classList.toggle("open");
          });
        }
      });

      document.addEventListener("click", () => {
        document.querySelectorAll(".nav-dropdown.open").forEach((d) => d.classList.remove("open"));
      });
    } catch (_) {}
  }

  function initReveals() {
    try {
      const revealEls = document.querySelectorAll("[data-reveal]");
      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08 }
        );
        revealEls.forEach((el) => obs.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add("revealed"));
      }
    } catch (_) {}
  }

  function initGallery() {
    try {
      const gallery = document.querySelector("[data-gallery]");
      const lightbox = document.getElementById("lightbox");
      const lightboxImg = document.getElementById("lightboxImg");
      const lightboxClose = document.getElementById("lightboxClose");

      if (gallery) {
        const folder = gallery.getAttribute("data-gallery");
        const count = parseInt(gallery.getAttribute("data-count") || "0", 10);
        for (let i = 1; i <= count; i += 1) {
          const card = document.createElement("div");
          card.className = "shot-card";

          const img = document.createElement("img");
          img.src = `/assets/screenshots/${folder}/${i}.jpeg`;
          img.alt = `${folder.replace("_", " ")} screenshot ${i}`;
          img.loading = "lazy";

          card.addEventListener("click", () => {
            if (lightbox && lightboxImg) {
              lightboxImg.src = img.src;
              lightbox.classList.add("open");
              lightbox.setAttribute("aria-hidden", "false");
            }
          });

          card.appendChild(img);
          gallery.appendChild(card);
        }
      }

      if (lightbox && lightboxClose) {
        const closeBox = () => {
          lightbox.classList.remove("open");
          lightbox.setAttribute("aria-hidden", "true");
        };
        lightboxClose.addEventListener("click", closeBox);
        lightbox.addEventListener("click", (e) => {
          if (e.target === lightbox) closeBox();
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") closeBox();
        });
      }
    } catch (_) {}
  }

  function initContactForm() {
    try {
      const contactForm = document.getElementById("contactForm");
      const formStatus = document.getElementById("formStatus");
      if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const data = new FormData(contactForm);
          const product = data.get("product") || "General";
          const name = data.get("name") || "";
          const email = data.get("email") || "";
          const message = data.get("message") || "";
          const subject = encodeURIComponent(`[Calx Labs - ${product}] Message from ${name}`);
          const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nProduct: ${product}\n\n${message}`
          );
          window.location.href = `mailto:getcalxlabs@gmail.com?subject=${subject}&body=${body}`;
          if (formStatus) {
            formStatus.textContent =
              "Opening your email app to send your message to getcalxlabs@gmail.com...";
          }
        });
      }
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLogos();
    initNavigation();
    initReveals();
    initGallery();
    initContactForm();
    setTimeout(dismissLoader, 500);
  });

  window.addEventListener("load", () => {
    setTimeout(dismissLoader, 150);
  });

  setTimeout(dismissLoader, 1500);
})();