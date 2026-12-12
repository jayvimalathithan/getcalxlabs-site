document.addEventListener('DOMContentLoaded', () => {
  // 1. Dismiss animated Fibonacci loader smoothly
  const loader = document.getElementById('calx-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('is-hidden');
    }, 650);
  }

  // 2. Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('open');
    });
  }

  // 3. Scroll reveal animations
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('revealed'));
  }

  // 4. Auto-populate product screenshot galleries from Archive.zip folder structure
  const gallery = document.querySelector('[data-gallery]');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (gallery) {
    const folder = gallery.getAttribute('data-gallery');
    const count = parseInt(gallery.getAttribute('data-count') || '0', 10);

    for (let i = 1; i <= count; i++) {
      const card = document.createElement('div');
      card.className = 'shot-card';

      const img = document.createElement('img');
      img.src = `../assets/screenshots/${folder}/${i}.jpeg`;
      img.alt = `${folder.replace('_', ' ')} screen ${i}`;
      img.loading = 'lazy';

      card.addEventListener('click', () => {
        if (lightbox && lightboxImg) {
          lightboxImg.src = img.src;
          lightbox.classList.add('open');
          lightbox.setAttribute('aria-hidden', 'false');
        }
      });

      card.appendChild(img);
      gallery.appendChild(card);
    }
  }

  if (lightbox && lightboxClose) {
    const closeBox = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    };
    lightboxClose.addEventListener('click', closeBox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeBox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeBox();
    });
  }

  // 5. Mailto fallback for static contact form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const name = data.get('name');
      const email = data.get('email');
      const product = data.get('product');
      const message = data.get('message');

      const subject = encodeURIComponent(`[Calx Labs - ${product}] Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProduct: ${product}\n\n${message}`);
      window.location.href = `mailto:support@getcalxlabs.com?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = 'Opening your email client to send message to support@getcalxlabs.com...';
      }
    });
  }
});