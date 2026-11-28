(() => {
  const groups = [
    ['.hero-copy', 0, 0],
    ['.profile', 140, 0],
    ['.proof-item', 40, 80],
    ['.section-heading', 0, 0],
    ['.skill-card', 40, 65],
    ['.project-card', 35, 80],
    ['.job', 35, 75],
    ['.about-grid > div', 40, 90],
    ['.education-box', 80, 0],
    ['.contact-panel', 0, 0]
  ];
  const targets = new Set();

  groups.forEach(([selector, startDelay, stagger]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (targets.has(element)) return;
      targets.add(element);
      element.classList.add('reveal');
      element.style.setProperty('--reveal-delay', `${startDelay + index * stagger}ms`);
    });
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window) || targets.size === 0) return;

  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  targets.forEach(element => observer.observe(element));
})();
