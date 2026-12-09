/* ============================================================
   Van Hoof & Co — main.js
   ============================================================ */

/* ---------- Translations ---------- */
/* Belangrijk: de Nederlandse teksten hier moeten gelijk zijn aan die in index.html,
   want applyLang() overschrijft de HTML-tekst met deze waarden. */
const translations = {
  nl: {
    /* Nav */
    'skip-link':       'Naar de inhoud',
    'nav-home':        'Home',
    'nav-services':    'Diensten',
    'nav-about':       'Over Ons',
    'nav-gallery':     'Realisaties',
    'nav-contact':     'Contact',

    /* Hero */
    'hero-title-1':    'Uw specialist in',
    'hero-title-2':    'verwarming,',
    'hero-title-5':    'sanitair',
    'hero-title-3':    '&',
    'hero-title-4':    'airconditioning',
    'hero-desc':       'Meer dan 40 jaar ervaring in installatie, onderhoud en herstelling van centrale verwarmingssystemen en airconditioning. Lokale service, professioneel uitgevoerd.',
    'hero-cta-contact':'Neem contact op',
    'hero-cta-call':   '014 31 71 29',

    /* Services */
    'services-tag':    'Onze diensten',
    'services-title':  'Wat doen wij voor u?',
    'services-sub':    'Van installatie tot onderhoud en spoedherstellingen, wij staan voor u klaar.',
    'srv1-title':      'CV-installatie',
    'srv1-desc':       'Plaatsing van nieuwe cv-ketels en complete verwarmingsinstallaties voor woningen en appartementen.',
    'srv2-title':      'Onderhoud',
    'srv2-desc':       'Jaarlijkse controle en onderhoud van uw verwarmingsinstallatie voor optimale werking en energiebesparing.',
    'srv3-title':      'CV-herstelling',
    'srv3-desc':       'Snelle diagnose en herstelling van storingen aan cv-ketels of verwarmingssystemen. Geen warmte? Wij lossen het op.',
    'srv4-title':      'Airconditioning',
    'srv4-desc':       'Levering en installatie van airconditioningsystemen voor een comfortabel binnenklimaat het hele jaar door.',
    'srv5-title':      'Sanitair',
    'srv5-desc':       'Installatie van sanitaire toestellen en badkamerrenovaties voor een moderne, functionele ruimte.',
    'srv6-title':      'Badkamerrenovatie',
    'srv6-desc':       'Installatie en renovatie van badkamers.',
    'srv7-title':      'Schouwvegen',
    'srv7-desc':       'Veiligheid voorop: professioneel schouwvegen van uw schoorsteen en rookkanalen.',

    /* About */
    'about-tag':       'Wie zijn wij',
    'about-title':     'Uw vertrouwde lokale partner',
    'about-p1':        'Van Hoof & Co is een familiebedrijf, opgericht in 1979 en gevestigd in Mol. Ons kleine, hechte team van vakbekwame technici werkt uitsluitend voor particuliere klanten in de regio.',
    'about-p2':        'Onze kracht: persoonlijk contact, kwaliteitswerk en eerlijke prijzen. Van de eerste offerte tot de laatste schroef, alles met zorg afgewerkt.',

    /* Gallery */
    'gallery-tag':     'Ons werk',
    'gallery-title':   'Recente realisaties',
    'gallery-sub':     'Een greep uit ons werk.',
    'gallery1-cap':    'Moderne airco-installatie',
    'gallery2-cap':    'Comfortabele badkamer',
    'gallery3-cap':    'Efficiënte cv-ketel',
    'gallery4-cap':    'Boiler en ketel',
    'gallery5-cap':    'Buffertank',
    'gallery6-cap':    'Airconditioning muurunit',

    /* Contact */
    'contact-tag':     'Contact',
    'contact-title':   'Neem contact op',
    'contact-sub':     'Vragen over een offerte, herstelling of onderhoud? Wij helpen u graag.',
    'lbl-address':     'Adres',
    'route-link':      'Routebeschrijving',
    'lbl-phone':       'Telefoon',
    'lbl-email':       'E-mail',
    'lbl-hours':       'Openingsuren',
    'hours-mon-fri':   'Maandag – vrijdag',
    'hours-sat-sun':   'Zaterdag – zondag',
    'hours-closed':    'Telefonisch',
    'cta-call-btn':    'Bel 014 31 71 29',

    /* Footer */
    'footer-privacy':  'Privacy',
    'footer-top':      'Naar boven',

    /* Lightbox + knoppen (aria-labels) */
    'lb-close':        'Sluiten',
    'lb-prev':         'Vorige foto',
    'lb-next':         'Volgende foto',
    'lb-open':         'Foto vergroten',
    'menu-open':       'Menu openen',
    'menu-close':      'Menu sluiten',
  },

  en: {
    /* Nav */
    'skip-link':       'Skip to content',
    'nav-home':        'Home',
    'nav-services':    'Services',
    'nav-about':       'About',
    'nav-gallery':     'Projects',
    'nav-contact':     'Contact',

    /* Hero */
    'hero-title-1':    'Your specialist in',
    'hero-title-2':    'heating,',
    'hero-title-5':    'plumbing',
    'hero-title-3':    '&',
    'hero-title-4':    'air conditioning',
    'hero-desc':       'Over 40 years of experience in the installation, maintenance, and repair of central heating systems and air conditioning. Local service, expertly delivered.',
    'hero-cta-contact':'Get in touch',
    'hero-cta-call':   '014 31 71 29',

    /* Services */
    'services-tag':    'Our services',
    'services-title':  'What can we do for you?',
    'services-sub':    'From installation to maintenance and emergency repairs, we are here for you.',
    'srv1-title':      'Boiler installation',
    'srv1-desc':       'Installation of new boilers and complete central heating systems for your home or apartment.',
    'srv2-title':      'Heating maintenance',
    'srv2-desc':       'Annual inspection and service of your heating system for optimal performance and energy savings.',
    'srv3-title':      'Heating repair',
    'srv3-desc':       'Fast diagnosis and repair of faults in your boiler or heating system. No heat? We fix it.',
    'srv4-title':      'Air conditioning',
    'srv4-desc':       'Supply and installation of air conditioning systems for a comfortable indoor climate year-round.',
    'srv5-title':      'Sanitary installations',
    'srv5-desc':       'Installation of sanitary fixtures and bathroom renovations for a modern, functional space.',
    'srv6-title':      'Bathroom renovation',
    'srv6-desc':       'Installation and renovation of bathrooms.',
    'srv7-title':      'Chimney sweeping',
    'srv7-desc':       'Safety first: professional chimney sweeping of your flue and ducts.',

    /* About */
    'about-tag':       'Who we are',
    'about-title':     'Your trusted local partner',
    'about-p1':        'Van Hoof & Co is a family business, founded in 1979 and based in Mol. Our small, close-knit team of skilled technicians works exclusively for residential customers in the region.',
    'about-p2':        'Our strength: personal contact, quality workmanship and honest pricing. From the first quote to the last screw, everything is finished with care.',

    /* Gallery */
    'gallery-tag':     'Our work',
    'gallery-title':   'Recent projects',
    'gallery-sub':     'A selection of our work.',
    'gallery1-cap':    'Modern air conditioning installation',
    'gallery2-cap':    'Comfortable bathroom',
    'gallery3-cap':    'Efficient boiler',
    'gallery4-cap':    'Boiler and heating system',
    'gallery5-cap':    'Buffer tank',
    'gallery6-cap':    'Air conditioning wall unit',

    /* Contact */
    'contact-tag':     'Contact',
    'contact-title':   'Get in touch',
    'contact-sub':     'Questions about a quote, a repair, or maintenance? We are happy to help.',
    'lbl-address':     'Address',
    'route-link':      'Get directions',
    'lbl-phone':       'Phone',
    'lbl-email':       'Email',
    'lbl-hours':       'Opening hours',
    'hours-mon-fri':   'Monday – Friday',
    'hours-sat-sun':   'Saturday – Sunday',
    'hours-closed':    'By phone',
    'cta-call-btn':    'Call 014 31 71 29',

    /* Footer */
    'footer-privacy':  'Privacy',
    'footer-top':      'Back to top',

    /* Lightbox + buttons (aria-labels) */
    'lb-close':        'Close',
    'lb-prev':         'Previous photo',
    'lb-next':         'Next photo',
    'lb-open':         'Enlarge photo',
    'menu-open':       'Open menu',
    'menu-close':      'Close menu',
  }
};

const LANG_KEY = 'vhc-lang';
let currentLang = 'nl';

/* Geeft de vertaling in de huidige taal, met Nederlands als vangnet */
function t(key) {
  const dict = translations[currentLang] || translations.nl;
  return dict[key] !== undefined ? dict[key] : translations.nl[key];
}

/* ---------- Language ---------- */
/* localStorage kan geblokkeerd zijn (privémodus, strenge instellingen), vandaar try/catch */
function readSavedLang() {
  try {
    return localStorage.getItem(LANG_KEY);
  } catch (err) {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (err) {
    /* Niet erg: dan geldt de keuze alleen voor dit bezoek */
  }
}

/* Een eigen keuze van de bezoeker gaat voor op de taal van de browser */
function detectLang() {
  const saved = readSavedLang();
  if (saved === 'nl' || saved === 'en') return saved;

  const lang = (navigator.language || navigator.userLanguage || 'nl').toLowerCase();
  return lang.startsWith('en') ? 'en' : 'nl';
}

function applyLang(lang) {
  currentLang = translations[lang] ? lang : 'nl';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const text = t(el.dataset.i18n);
    if (text !== undefined) el.textContent = text;
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
  });

  document.documentElement.lang = currentLang;
}

function initLangSwitch() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLang(btn.dataset.lang);
      saveLang(currentLang);
    });
  });
}

/* ---------- Header: scroll shadow + naar-boven knop ---------- */
function initHeader() {
  const header = document.getElementById('site-header');
  const toTop = document.getElementById('back-to-top');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    if (!toTop) return;

    /* Helemaal onderaan staat al een "Naar boven" link in de footer,
       daar verbergen we de knop zodat die er niet bovenop komt te staan */
    const distanceToBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    toTop.classList.toggle('show', window.scrollY > 600 && distanceToBottom > 140);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Active nav link on scroll ---------- */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a, .mobile-nav a');
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ---------- Mobile hamburger ---------- */
function initHamburger() {
  const btn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const overlay = document.getElementById('mobile-nav-overlay');
  if (!btn || !mobileNav || !overlay) return;

  function toggle(open) {
    btn.classList.toggle('open', open);
    mobileNav.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', t(open ? 'menu-close' : 'menu-open'));
  }

  const isOpen = () => btn.classList.contains('open');

  btn.addEventListener('click', () => toggle(!isOpen()));
  overlay.addEventListener('click', () => toggle(false));

  // Close on nav link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggle(false));
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) toggle(false);
  });

  /* Draai je een tablet of maak je het venster breder, dan mag het menu niet open blijven hangen */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 767 && isOpen()) toggle(false);
  });
}

/* ---------- Scroll-reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  /* Oude browsers zonder IntersectionObserver: toon alles meteen in plaats van niets */
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

/* ---------- Service cards: gloed die de muis volgt ---------- */
function initCardGlow() {
  /* Op touchscreens is er geen muis, dus daar doen we niets */
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - box.left) + 'px');
      card.style.setProperty('--my', (e.clientY - box.top) + 'px');
    });
  });
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  if (!items.length) return;

  const arrowLeft  = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
  const arrowRight = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  const cross      = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML =
    '<button type="button" class="lightbox-btn lightbox-close">' + cross + '</button>' +
    '<button type="button" class="lightbox-btn lightbox-prev">' + arrowLeft + '</button>' +
    '<img class="lightbox-img" src="" alt="" />' +
    '<p class="lightbox-caption"><span class="lightbox-text"></span><span class="lightbox-counter"></span></p>' +
    '<button type="button" class="lightbox-btn lightbox-next">' + arrowRight + '</button>';
  document.body.appendChild(lb);

  const lbImg    = lb.querySelector('.lightbox-img');
  const lbText   = lb.querySelector('.lightbox-text');
  const lbCount  = lb.querySelector('.lightbox-counter');
  const closeBtn = lb.querySelector('.lightbox-close');
  const prevBtn  = lb.querySelector('.lightbox-prev');
  const nextBtn  = lb.querySelector('.lightbox-next');

  let index = 0;
  let lastFocus = null;
  let touchStartX = null;

  const isOpen = () => lb.classList.contains('open');

  function show(newIndex) {
    /* Modulo zodat je na de laatste foto weer bij de eerste uitkomt (en omgekeerd) */
    index = (newIndex + items.length) % items.length;

    const item = items[index];
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption');

    lbImg.classList.add('switching');
    lbImg.onload = () => lbImg.classList.remove('switching');
    lbImg.onerror = () => lbImg.classList.remove('switching');

    /* data-full is de grote versie; ontbreekt die, dan tonen we de kleine */
    lbImg.src = item.dataset.full || img.src;
    lbImg.alt = img.alt;
    lbText.textContent = caption ? caption.textContent : '';
    lbCount.textContent = (index + 1) + ' / ' + items.length;
  }

  function open(startIndex) {
    lastFocus = document.activeElement;
    closeBtn.setAttribute('aria-label', t('lb-close'));
    prevBtn.setAttribute('aria-label', t('lb-prev'));
    nextBtn.setAttribute('aria-label', t('lb-next'));

    show(startIndex);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    /* Focus terug naar de foto waar je vandaan kwam, handig voor toetsenbordgebruikers */
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  items.forEach((item, i) => {
    /* Een figure is van zichzelf niet klikbaar met het toetsenbord, dus maken we er een knop van */
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    item.addEventListener('click', () => open(i));
    item.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      open(i);
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => show(index - 1));
  nextBtn.addEventListener('click', () => show(index + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });

  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'Tab') keepFocusInside(e);
  });

  /* Tab mag niet achter de lightbox verder lopen: we laten de focus rondgaan over de 3 knoppen */
  function keepFocusInside(e) {
    const buttons = [closeBtn, prevBtn, nextBtn];
    const pos = buttons.indexOf(document.activeElement);
    const step = e.shiftKey ? -1 : 1;
    e.preventDefault();
    buttons[(pos + step + buttons.length) % buttons.length].focus();
  }

  /* Vegen op een touchscreen: meer dan 50px naar links of rechts wisselt van foto */
  lb.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lb.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(diff) < 50) return;
    show(diff < 0 ? index + 1 : index - 1);
  }, { passive: true });
}

/* ---------- Footer: jaartal ---------- */
function initYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  applyLang(detectLang());
  initLangSwitch();
  initHeader();
  initActiveNav();
  initHamburger();
  initReveal();
  initCardGlow();
  initLightbox();
  initYear();
});
