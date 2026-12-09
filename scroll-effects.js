/* Scroll progress, accessible navigation, booking shortcut and restrained house-tour motion. */
document.addEventListener('DOMContentLoaded', () => {
  const progress = document.getElementById('scrollProgress');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let framePending = false;

  // Turn the existing navigation into a compact, keyboard-friendly mobile menu.
  const header = document.querySelector('.topbar');
  const nav = header?.querySelector('.nav');
  if (header && nav) {
    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'mobile-menu-toggle';
    menuButton.setAttribute('aria-controls', 'primary-navigation');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    menuButton.innerHTML = '<span></span><span></span><span></span>';
    nav.id = nav.id || 'primary-navigation';
    header.insertBefore(menuButton, nav);

    const closeMenu = () => {
      header.classList.remove('menu-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      header.classList.toggle('menu-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (!header.contains(event.target)) closeMenu();
    });
  }

  // Mobile guests can reach rooms or launch the existing booking flow from any section.
  const bookingShortcut = document.createElement('a');
  bookingShortcut.className = 'mobile-booking-shortcut';
  bookingShortcut.href = '#rooms';
  bookingShortcut.innerHTML = '<span>Plan your stay</span><strong>Check availability <span aria-hidden="true">↗</span></strong>';
  bookingShortcut.setAttribute('aria-label', 'Go to rooms and check availability');
  document.body.appendChild(bookingShortcut);

  const hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(([entry]) => {
      bookingShortcut.classList.toggle('is-visible', !entry.isIntersecting);
    }, { threshold: 0.05 });
    heroObserver.observe(hero);
  } else {
    bookingShortcut.classList.add('is-visible');
  }

  // Inject only the small responsive interaction styles; the main visual system stays in CSS.
  const interactionStyles = document.createElement('style');
  interactionStyles.textContent = `
    .mobile-menu-toggle,.mobile-booking-shortcut{display:none}
    @media(max-width:900px){
      .topbar .mobile-menu-toggle{display:flex;order:2;margin-left:auto;width:44px;height:44px;padding:12px;border:1px solid rgba(23,38,31,.14);border-radius:4px;background:transparent;flex-direction:column;justify-content:center;gap:5px;color:var(--ink,#17261f);cursor:pointer}
      .mobile-menu-toggle span{display:block;width:18px;height:2px;background:currentColor;transition:transform .2s,opacity .2s}
      .menu-open .mobile-menu-toggle span:first-child{transform:translateY(7px) rotate(45deg)}
      .menu-open .mobile-menu-toggle span:nth-child(2){opacity:0}
      .menu-open .mobile-menu-toggle span:last-child{transform:translateY(-7px) rotate(-45deg)}
      .topbar .nav{display:none;order:4;flex-basis:100%;width:100%;padding:8px 0 12px;overflow:visible;flex-direction:column;align-items:stretch;gap:0}
      .topbar.menu-open .nav{display:flex}
      .topbar .nav a{display:block;padding:13px 10px;border-top:1px solid rgba(23,38,31,.08);font-size:14px}
      .mobile-booking-shortcut{position:fixed;z-index:20;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 15px;border:1px solid rgba(255,255,255,.16);border-radius:6px;background:#17261f;color:#fff;text-decoration:none;box-shadow:0 12px 35px rgba(10,20,15,.24);opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .2s,transform .2s,visibility .2s}
      .mobile-booking-shortcut.is-visible{opacity:1;visibility:visible;transform:translateY(0)}
      .mobile-booking-shortcut>span{font-size:12px;color:rgba(255,255,255,.72)}
      .mobile-booking-shortcut strong{font-size:13px;color:#fff}
      .mobile-booking-shortcut strong span{margin-left:7px;color:#e3c18f}
      body:has(.mobile-booking-shortcut.is-visible) .whatsapp{bottom:82px}
    }
    @media(max-width:600px){.topbar .nav a{font-size:13px}.mobile-booking-shortcut{min-height:54px}}
    @media(prefers-reduced-motion:reduce){.mobile-menu-toggle span,.mobile-booking-shortcut{transition:none}}
  `;
  document.head.appendChild(interactionStyles);

  const updateScrollEffects = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
    if (!reduceMotion) {
      document.querySelectorAll('.split-image,.gallery-item').forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const center = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const depth = Math.max(-12, Math.min(12, -center * 18));
        element.style.setProperty('--tour-y', `${depth}px`);
        if (element.classList.contains('split-image')) {
          element.style.setProperty('--tour-rotate', `${Math.max(-1.5, Math.min(1.5, center * 2.5))}deg`);
        }
        if (element.classList.contains('gallery-item')) {
          element.style.setProperty('--tour-tilt', `${Math.max(-1.2, Math.min(1.2, -center * 2))}deg`);
        }
      });
    }
    framePending = false;
  };
  const onScroll = () => {
    if (!framePending) {
      requestAnimationFrame(updateScrollEffects);
      framePending = true;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollEffects();

  const targets = document.querySelectorAll('main section,.room-card,.faq-list details');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    targets.forEach(element => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  targets.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    if (element.classList.contains('room-card')) element.style.setProperty('--reveal-delay', `${(index % 3) * 90}ms`);
    observer.observe(element);
  });
});
