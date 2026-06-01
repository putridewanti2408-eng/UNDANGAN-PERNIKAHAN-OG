/* ============================================================
   WEDDING INVITATION — script.js
   ============================================================ */

// ── Falling petals on hero ──────────────────────────────────
(function spawnPetals() {
  const container = document.getElementById('petals');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left              = Math.random() * 100 + 'vw';
    p.style.width             = (8  + Math.random() * 8)  + 'px';
    p.style.height            = (10 + Math.random() * 10) + 'px';
    p.style.animationDuration = (6  + Math.random() * 10) + 's';
    p.style.animationDelay    = (Math.random() * 10)      + 's';
    p.style.opacity           = 0.4 + Math.random() * 0.5;
    container.appendChild(p);
  }
})();

// ── Music widget minimise / expand toggle ───────────────────
(function initMusicWidget() {
  const widget = document.getElementById('musicWidget');
  const btn    = document.getElementById('musicWidgetToggle');
  if (!widget || !btn) return;

  btn.addEventListener('click', function () {
    widget.classList.toggle('minimised');
    btn.title = widget.classList.contains('minimised') ? 'Expand' : 'Minimise';
  });
})();

// ── Scroll-reveal ───────────────────────────────────────────
(function initReveal() {
  const targets = document.querySelectorAll(
    '.gallery-item, .timeline-item, .event-card, .gallery-quote'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
})();

// ── Gallery lightbox ────────────────────────────────────────
(function initLightbox() {
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbClose   = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img     = item.querySelector('img');
      const caption = item.dataset.caption || '';
      lbImg.src     = img.src;
      lbImg.alt     = img.alt;
      lbCaption.textContent = caption;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
})();

// ── RSVP form ───────────────────────────────────────────────
(function initRSVP() {
  const form    = document.getElementById('rsvpForm');
  const success = document.getElementById('rsvpSuccess');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    success.classList.add('show');
  });
})();

// ── Smooth scroll ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
