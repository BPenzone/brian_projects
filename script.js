const headingStyle = document.createElement('style');
headingStyle.textContent = `
  h1, h2, h3,
  .brand-copy,
  .hero-panel strong,
  .timeline-item strong,
  .principles strong {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif !important;
    font-weight: 700 !important;
  }
`;
document.head.appendChild(headingStyle);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

document.querySelectorAll('.project-toggle').forEach((button, index) => {
  const card = button.closest('.project-card');
  const detail = card.querySelector('.project-detail');
  if (!detail) return;
  detail.id = detail.id || 'project-detail-' + index;
  button.setAttribute('aria-controls', detail.id);
  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'project-toggle project-collapse';
  closeButton.textContent = 'Collapse project details';
  closeButton.setAttribute('aria-controls', detail.id);
  detail.appendChild(closeButton);

  const setOpen = (isOpen) => {
    card.classList.toggle('open', isOpen);
    button.setAttribute('aria-expanded', String(isOpen));
    detail.inert = !isOpen;
    button.innerHTML = (isOpen ? 'Hide project details' : 'View project details') + ' <span>+</span>';
  };
  setOpen(card.classList.contains('open'));
  button.addEventListener('click', () => setOpen(!card.classList.contains('open')));
  closeButton.addEventListener('click', () => {
    setOpen(false);
    button.focus({preventScroll: true});
    button.scrollIntoView({block: 'center', behavior: 'smooth'});
  });
});

const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

const animateMetric = (el) => {
  const target = Number(el.dataset.count || 0);
  const duration = 1200;
  const start = performance.now();
  const isMoney = el.classList.contains('metric-money');
  const showPlus = el.dataset.plus === 'true' || (!isMoney && target >= 1000);

  const frame = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(target * eased);
    el.textContent = `${isMoney ? '$' : ''}${formatNumber(current)}${progress === 1 && showPlus ? '+' : ''}`;

    if (progress < 1) requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
};

const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateMetric(entry.target);
      metricObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.metric-value').forEach((el) => metricObserver.observe(el));
