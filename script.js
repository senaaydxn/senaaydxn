document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });

  const dialog = document.querySelector('.image-dialog');
  const dialogImage = dialog?.querySelector('img');
  const dialogCaption = dialog?.querySelector('p');
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      if (!dialog || !dialogImage) return;
      dialogImage.src = card.dataset.image;
      dialogImage.alt = card.dataset.title || 'Proje görseli';
      dialogCaption.textContent = card.dataset.title || '';
      if (typeof dialog.showModal === 'function') dialog.showModal();
    });
  });
  dialog?.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog?.open) dialog.close(); });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealTargets = document.querySelectorAll('.skill-card, .experience-item, .project-card, .education-list article');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    revealTargets.forEach(target => { target.classList.add('reveal'); observer.observe(target); });
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const productElements = document.querySelectorAll(
    ".product-step, .decision-card, .foundation-card, .case-block"
  );

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const productObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  productElements.forEach((element) => {
    element.classList.add("product-reveal");
    productObserver.observe(element);
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const caseSection = document.querySelector("#discovery-case");

  if (!caseSection) return;

  const elements = caseSection.querySelectorAll(
    ".discovery-card, .persona-card, .solution-item, " +
    ".technical-grid article, .metrics-grid article, " +
    ".test-row, .priority-column"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  elements.forEach((element) => {
    element.classList.add("discovery-reveal");
  });

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elements.forEach((element) => observer.observe(element));
});
