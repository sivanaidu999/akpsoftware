
document.addEventListener('DOMContentLoaded', function() {
  const mainNav = document.getElementById('mainNav');
  const secondNav = document.getElementById('secondNav');
  const secondNavInner = document.getElementById('secondNavInner');
  const offsetMain = mainNav.offsetHeight || 64;
  const offsetSecond = secondNav.offsetHeight || 64;

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - offsetMain - offsetSecond - 12;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // highlight active link in second nav
  const sectionIds = ['about','images','contributions','contact'];
  function highlightSection() {
    const fromTop = window.scrollY + offsetMain + offsetSecond + 20;
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        if (el.offsetTop <= fromTop && el.offsetTop + el.offsetHeight > fromTop) {
          document.querySelectorAll('#secondNavInner .btn').forEach(a => a.classList.remove('active'));
          const link = document.querySelector('#secondNavInner a[href="#' + id + '"]');
          if (link) link.classList.add('active');
        }
      }
    });
  }
  highlightSection();
  window.addEventListener('scroll', highlightSection);

  // IntersectionObserver for reveal animations
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.animate').forEach(el => io.observe(el));

  // custom next button: trigger bootstrap carousel next
  const customNext = document.getElementById('customNext');
  if (customNext) {
    customNext.addEventListener('click', function() {
      const carouselEl = document.getElementById('heroCarousel');
      if (carouselEl) {
        const carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl);
        carousel.next();
      }
    });
  }

  // keyboard accessibility for secondary nav
  document.querySelectorAll('#secondNavInner .btn').forEach(btn => {
    btn.addEventListener('keydown', (e) => { if (e.key === 'Enter') btn.click(); });
  });
});
