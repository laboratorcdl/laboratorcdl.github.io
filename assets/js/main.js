(() => {
  'use strict';

  const GA_ID = 'G-LFZ07J97HY';

  const PAGE_LANG = (document.documentElement.lang || 'ro').slice(0, 2);
  const UI = {
    ro: {
      consentAccepted:'acceptata', consentDenied:'respinsa', consentUnset:'nealeasa',
      cookieTitle:'Cookie-uri de analiza', cookieDescription:'Accepți folosirea cookie-urilor de analiza pentru statistici de utilizare?', cookieDetails:'Detalii', reject:'Refuză', accept:'Acceptă',
      mailSubject:name => `Solicitare colaborare - ${name}`,
      mailBody:v => `Buna ziua,\n\nDoresc sa discut o posibila colaborare cu Laborator Dentar CDL.\n\nNume medic / clinica: ${v.name}\nTelefon: ${v.phone}\nEmail: ${v.email}\nFlux preferat: ${v.flow}\nMesaj: ${v.message}\n\nNu am inclus date identificabile ale pacientului.\n\nMultumesc.`,
      lightboxLabel:'Vizualizare fotografie portofoliu', closePhoto:'Închide fotografia', previousPhoto:'Fotografia precedentă', nextPhoto:'Fotografia următoare'
    },
    en: {
      consentAccepted:'accepted', consentDenied:'rejected', consentUnset:'not selected',
      cookieTitle:'Analytics cookies', cookieDescription:'Do you accept the use of analytics cookies for usage statistics?', cookieDetails:'Details', reject:'Reject', accept:'Accept',
      mailSubject:name => `Partnership enquiry - ${name}`,
      mailBody:v => `Hello,\n\nI would like to discuss a possible partnership with Laborator Dentar CDL.\n\nDentist / clinic name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nPreferred workflow: ${v.flow}\nMessage: ${v.message}\n\nI have not included identifiable patient data.\n\nThank you.`,
      lightboxLabel:'Portfolio photograph viewer', closePhoto:'Close photograph', previousPhoto:'Previous photograph', nextPhoto:'Next photograph'
    },
    fr: {
      consentAccepted:'accepté', consentDenied:'refusé', consentUnset:'non sélectionné',
      cookieTitle:'Cookies de mesure d’audience', cookieDescription:'Acceptez-vous l’utilisation de cookies de mesure d’audience pour les statistiques d’utilisation ?', cookieDetails:'Détails', reject:'Refuser', accept:'Accepter',
      mailSubject:name => `Demande de collaboration - ${name}`,
      mailBody:v => `Bonjour,\n\nJe souhaite discuter d’une éventuelle collaboration avec Laborator Dentar CDL.\n\nNom du chirurgien-dentiste / de la clinique : ${v.name}\nTéléphone : ${v.phone}\nE-mail : ${v.email}\nFlux préféré : ${v.flow}\nMessage : ${v.message}\n\nJe n’ai inclus aucune donnée permettant d’identifier un patient.\n\nMerci.`,
      lightboxLabel:'Visionneuse de photographies du portfolio', closePhoto:'Fermer la photographie', previousPhoto:'Photographie précédente', nextPhoto:'Photographie suivante'
    },
    es: {
      consentAccepted:'aceptado', consentDenied:'rechazado', consentUnset:'sin seleccionar',
      cookieTitle:'Cookies de analítica', cookieDescription:'¿Acepta el uso de cookies de analítica para obtener estadísticas de uso?', cookieDetails:'Detalles', reject:'Rechazar', accept:'Aceptar',
      mailSubject:name => `Solicitud de colaboración - ${name}`,
      mailBody:v => `Hola,\n\nMe gustaría comentar una posible colaboración con Laborator Dentar CDL.\n\nNombre del dentista / clínica: ${v.name}\nTeléfono: ${v.phone}\nCorreo electrónico: ${v.email}\nFlujo preferido: ${v.flow}\nMensaje: ${v.message}\n\nNo he incluido datos identificativos del paciente.\n\nGracias.`,
      lightboxLabel:'Visor de fotografías del portafolio', closePhoto:'Cerrar fotografía', previousPhoto:'Fotografía anterior', nextPhoto:'Fotografía siguiente'
    },
    it: {
      consentAccepted:'accettato', consentDenied:'rifiutato', consentUnset:'non selezionato',
      cookieTitle:'Cookie di analisi', cookieDescription:'Accetti l’utilizzo di cookie di analisi per le statistiche di utilizzo?', cookieDetails:'Dettagli', reject:'Rifiuta', accept:'Accetta',
      mailSubject:name => `Richiesta di collaborazione - ${name}`,
      mailBody:v => `Buongiorno,\n\nVorrei discutere una possibile collaborazione con Laborator Dentar CDL.\n\nNome del dentista / della clinica: ${v.name}\nTelefono: ${v.phone}\nEmail: ${v.email}\nFlusso preferito: ${v.flow}\nMessaggio: ${v.message}\n\nNon ho incluso dati identificativi del paziente.\n\nGrazie.`,
      lightboxLabel:'Visualizzatore fotografie del portfolio', closePhoto:'Chiudi fotografia', previousPhoto:'Fotografia precedente', nextPhoto:'Fotografia successiva'
    }
  };
  const ui = UI[PAGE_LANG] || UI.ro;

  const CONSENT_KEY = 'cdl_analytics_consent_v1';
  const CONSENT_VERSION = '1';
  const CONSENT_GRANTED = 'granted';
  const CONSENT_DENIED = 'denied';
  let analyticsLoaded = false;

  const safeStorage = {
    get(key) { try { return window.localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; } }
  };

  const readConsent = () => {
    const raw = safeStorage.get(CONSENT_KEY);
    if (!raw) return null;
    try {
      const value = JSON.parse(raw);
      return value && value.version === CONSENT_VERSION ? value.choice : null;
    } catch (_) {
      return raw === CONSENT_GRANTED || raw === CONSENT_DENIED ? raw : null;
    }
  };

  const writeConsent = (choice) => safeStorage.set(CONSENT_KEY, JSON.stringify({
    choice,
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString()
  }));

  const defineGtag = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag(){ window.dataLayer.push(arguments); };
  };

  const loadAnalytics = () => {
    if (analyticsLoaded || readConsent() !== CONSENT_GRANTED) return;
    analyticsLoaded = true;
    defineGtag();

    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
      wait_for_update: 500
    });
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_update: true,
      transport_type: 'beacon'
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    script.dataset.cdlAnalytics = 'true';
    document.head.appendChild(script);
  };

  const deleteCookie = (name) => {
    const host = window.location.hostname;
    const domains = ['', host, `.${host}`];
    domains.forEach((domain) => {
      const domainPart = domain ? `; Domain=${domain}` : '';
      document.cookie = `${name}=; Max-Age=0; Path=/${domainPart}; SameSite=Lax`;
    });
  };

  const disableAnalytics = () => {
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
    deleteCookie('_ga');
    deleteCookie(`_ga_${GA_ID.replace(/^G-/, '')}`);
  };

  const trackEvent = (name, params = {}) => {
    if (readConsent() !== CONSENT_GRANTED) return;
    loadAnalytics();
    if (!window.gtag) return;
    window.gtag('event', name, {
      page_path: window.location.pathname,
      ...params
    });
  };
  window.cdlTrackEvent = trackEvent;

  const consentLabel = (choice) => {
    if (choice === CONSENT_GRANTED) return ui.consentAccepted;
    if (choice === CONSENT_DENIED) return ui.consentDenied;
    return ui.consentUnset;
  };

  const updateConsentStatus = () => {
    const text = consentLabel(readConsent());
    document.querySelectorAll('[data-consent-status]').forEach((element) => {
      element.textContent = text;
    });
  };

  const createConsentBanner = () => {
    const banner = document.createElement('section');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'true');
    banner.setAttribute('aria-labelledby', 'cookie-consent-title');
    banner.setAttribute('aria-describedby', 'cookie-consent-description');
    banner.hidden = true;
    banner.innerHTML = `
      <div class="cookie-banner__inner" role="document" tabindex="-1">
        <div class="cookie-banner__text">
          <strong id="cookie-consent-title">${ui.cookieTitle}</strong>
          <p id="cookie-consent-description">${ui.cookieDescription}</p>
          <a href="confidentialitate.html">${ui.cookieDetails}</a>
        </div>
        <div class="cookie-banner__actions">
          <button class="cookie-consent-button cookie-consent-button--reject" data-consent-reject type="button">${ui.reject}</button>
          <button class="cookie-consent-button cookie-consent-button--accept" data-consent-accept type="button">${ui.accept}</button>
        </div>
      </div>`;
    document.body.appendChild(banner);

    const panel = banner.querySelector('.cookie-banner__inner');
    const rejectButton = banner.querySelector('[data-consent-reject]');
    const acceptButton = banner.querySelector('[data-consent-accept]');
    const detailsLink = banner.querySelector('a[href]');
    let lastFocused = null;

    const getFocusable = () => [detailsLink, rejectButton, acceptButton].filter(Boolean);

    const show = () => {
      lastFocused = document.activeElement;
      banner.hidden = false;
      document.body.classList.add('cookie-consent-open');
      requestAnimationFrame(() => {
        banner.classList.add('is-open');
        rejectButton.focus({ preventScroll: true });
      });
    };

    const hide = () => {
      banner.classList.remove('is-open');
      document.body.classList.remove('cookie-consent-open');
      window.setTimeout(() => {
        banner.hidden = true;
        if (lastFocused && typeof lastFocused.focus === 'function') {
          lastFocused.focus({ preventScroll: true });
        }
      }, 180);
    };

    banner.addEventListener('keydown', (event) => {
      if (banner.hidden || event.key !== 'Tab') return;
      const focusable = getFocusable();
      if (!focusable.length) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    acceptButton.addEventListener('click', () => {
      writeConsent(CONSENT_GRANTED);
      updateConsentStatus();
      hide();
      loadAnalytics();
      trackEvent('consent_granted', { consent_version: CONSENT_VERSION });
    });

    rejectButton.addEventListener('click', () => {
      const wasGranted = readConsent() === CONSENT_GRANTED;
      writeConsent(CONSENT_DENIED);
      disableAnalytics();
      updateConsentStatus();
      hide();
      if (wasGranted) window.location.reload();
    });

    document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
      button.addEventListener('click', show);
    });

    if (!readConsent()) show();
    return { show, hide };
  };


  // Language selector
  document.querySelectorAll('.language-switcher').forEach((switcher) => {
    const button = switcher.querySelector('.language-switcher__button');
    const menu = switcher.querySelector('.language-switcher__menu');
    if (!button || !menu) return;
    const close = () => { switcher.classList.remove('is-open'); button.setAttribute('aria-expanded','false'); };
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const opening = !switcher.classList.contains('is-open');
      document.querySelectorAll('.language-switcher.is-open').forEach((other) => other.classList.remove('is-open'));
      switcher.classList.toggle('is-open', opening);
      button.setAttribute('aria-expanded', String(opening));
      if (opening) menu.querySelector('a')?.focus({preventScroll:true});
    });
    switcher.addEventListener('keydown', (event) => { if (event.key === 'Escape') { close(); button.focus(); } });
    document.addEventListener('click', (event) => { if (!switcher.contains(event.target)) close(); });
  });

  // Navigation menu
  const toggle = document.querySelector('.menu-button');
  const menu = document.querySelector('.menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('open');
    });
    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !event.target.closest('.menu-item--has-submenu.submenu-open')) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Dynamic year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Reveal animation with fallback
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    reveals.forEach((element) => observer.observe(element));
  } else {
    reveals.forEach((element) => element.classList.add('visible'));
  }

  // Contact form: no data is stored by the website.
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = (id) => document.getElementById(id).value.trim();
      const formValues = { name:value('name'), phone:value('phone'), email:value('email'), flow:value('flow'), message:value('message') };
      const subject = encodeURIComponent(ui.mailSubject(formValues.name));
      const body = encodeURIComponent(ui.mailBody(formValues));
      const mailto = `mailto:laborator.cdl@gmail.com?subject=${subject}&body=${body}`;
      let opened = false;
      const openMail = () => {
        if (opened) return;
        opened = true;
        window.location.href = mailto;
      };

      if (readConsent() === CONSENT_GRANTED) {
        loadAnalytics();
        window.gtag('event', 'generate_lead', {
          method: 'email_form',
          flow_preference: value('flow'),
          page_path: window.location.pathname,
          transport_type: 'beacon',
          event_callback: openMail
        });
        window.setTimeout(openMail, 500);
      } else {
        openMail();
      }
    });
  }

  // Track only anonymous interaction metadata; never form field values.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const absolute = link.href || href;
    const label = (link.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 100);

    if (href.startsWith('tel:')) {
      trackEvent('contact_click', { method: 'phone', link_text: label });
    } else if (href.startsWith('mailto:')) {
      trackEvent('contact_click', { method: 'email', link_text: label });
    } else if (/facebook\.com/i.test(absolute)) {
      trackEvent('social_click', { network: 'facebook', link_url: absolute });
    } else if (/contact\.html(?:$|[?#])/.test(href) && !/contact\.html$/.test(window.location.pathname)) {
      trackEvent('contact_page_click', { link_text: label });
    }
  });

  // Accessible portfolio lightbox
  (() => {
    const allLinks = Array.from(document.querySelectorAll('.portfolio-page .portfolio-open'));
    if (!allLinks.length) return;
    let links = allLinks;

    const lightbox = document.createElement('div');
    lightbox.className = 'portfolio-lightbox';
    lightbox.hidden = true;
    lightbox.innerHTML = `
      <div class="portfolio-lightbox__backdrop" data-lightbox-close></div>
      <div class="portfolio-lightbox__dialog" role="dialog" aria-modal="true" aria-label="${ui.lightboxLabel}">
        <div class="portfolio-lightbox__counter" aria-live="polite"></div>
        <button class="portfolio-lightbox__close" type="button" aria-label="${ui.closePhoto}" data-lightbox-close>&times;</button>
        <button class="portfolio-lightbox__nav portfolio-lightbox__prev" type="button" aria-label="${ui.previousPhoto}">&#8249;</button>
        <figure class="portfolio-lightbox__figure"><img class="portfolio-lightbox__image" alt="" /></figure>
        <button class="portfolio-lightbox__nav portfolio-lightbox__next" type="button" aria-label="${ui.nextPhoto}">&#8250;</button>
        <figcaption class="portfolio-lightbox__caption"><strong></strong><span></span></figcaption>
      </div>`;
    document.body.appendChild(lightbox);

    const image = lightbox.querySelector('.portfolio-lightbox__image');
    const title = lightbox.querySelector('.portfolio-lightbox__caption strong');
    const detail = lightbox.querySelector('.portfolio-lightbox__caption span');
    const counter = lightbox.querySelector('.portfolio-lightbox__counter');
    const closeButton = lightbox.querySelector('.portfolio-lightbox__close');
    const prevButton = lightbox.querySelector('.portfolio-lightbox__prev');
    const nextButton = lightbox.querySelector('.portfolio-lightbox__next');
    const dialog = lightbox.querySelector('.portfolio-lightbox__dialog');
    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = 0;
    let touchStartY = 0;
    const normaliseIndex = (index) => (index + links.length) % links.length;

    const render = (index) => {
      currentIndex = normaliseIndex(index);
      const link = links[currentIndex];
      const thumbnail = link.querySelector('img');
      const figure = link.closest('.portfolio-item');
      const captionTitle = figure ? figure.querySelector('figcaption strong') : null;
      const captionDetail = figure ? figure.querySelector('figcaption span') : null;
      image.src = link.href;
      image.alt = thumbnail ? thumbnail.alt : '';
      title.textContent = captionTitle ? captionTitle.textContent.trim() : image.alt;
      detail.textContent = captionDetail ? captionDetail.textContent.trim() : '';
      detail.hidden = !detail.textContent;
      counter.textContent = `${currentIndex + 1} / ${links.length}`;
    };

    const openLightbox = (index, source) => {
      lastFocused = source || document.activeElement;
      render(index);
      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      requestAnimationFrame(() => {
        lightbox.classList.add('is-open');
        closeButton.focus({ preventScroll: true });
      });
      const figure = links[index].closest('.portfolio-item');
      const caption = figure ? figure.querySelector('figcaption strong') : null;
      trackEvent('portfolio_image_open', {
        image_index: index + 1,
        image_title: caption ? caption.textContent.trim() : ''
      });
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.classList.remove('lightbox-open');
      window.setTimeout(() => {
        lightbox.hidden = true;
        image.removeAttribute('src');
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus({ preventScroll: true });
      }, 220);
    };

    allLinks.forEach(link => link.addEventListener('click', (event) => {
      event.preventDefault();
      links = allLinks.filter(item => !item.closest('.portfolio-item')?.hidden);
      const index = links.indexOf(link);
      if (index >= 0) openLightbox(index, link);
    }));
    prevButton.addEventListener('click', () => render(currentIndex - 1));
    nextButton.addEventListener('click', () => render(currentIndex + 1));
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((element) => element.addEventListener('click', closeLightbox));

    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') render(currentIndex - 1);
      if (event.key === 'ArrowRight') render(currentIndex + 1);
      if (event.key === 'Tab') {
        const focusable = [closeButton, prevButton, nextButton];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });

    dialog.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    }, { passive: true });
    dialog.addEventListener('touchend', (event) => {
      if (event.changedTouches.length !== 1) return;
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      const deltaY = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
        render(deltaX > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    }, { passive: true });
  })();

  createConsentBanner();
  updateConsentStatus();
  if (readConsent() === CONSENT_GRANTED) loadAnalytics();

  window.addEventListener('storage', (event) => {
    if (event.key !== CONSENT_KEY) return;
    updateConsentStatus();
    if (readConsent() === CONSENT_GRANTED) loadAnalytics();
    else window.location.reload();
  });
})();

/* ==========================================================
   CDL WEB NX1 - HERO SHOWCASE
   Autoplay, pause, keyboard, dots, swipe, reduced-motion
   ========================================================== */
(() => {
  'use strict';

  const root = document.querySelector('[data-hero-showcase]');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('[data-hero-slide]'));
  const dots = Array.from(root.querySelectorAll('[data-hero-dot]'));
  const previous = root.querySelector('.hero-showcase__prev');
  const next = root.querySelector('.hero-showcase__next');
  const viewport = root.querySelector('.hero-showcase__viewport');
  const play = root.querySelector('.hero-showcase__play');
  let userPlaying = false;
  if (slides.length < 2 || !previous || !next || !viewport) return;

  const DURATION = 5400;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer = 0;
  let paused = false;
  let touchStartX = 0;
  let touchStartY = 0;

  root.style.setProperty('--nx-hero-duration', `${DURATION}ms`);

  const normalise = (index) => (index + slides.length) % slides.length;

  const render = (index) => {
    current = normalise(index);
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', String(active));
      dot.tabIndex = active ? 0 : -1;
    });
  };

  const restartProgress = () => {
    root.classList.remove('is-running');
    void root.offsetWidth;
    if (userPlaying && !paused && !reduceMotion.matches && !document.hidden) {
      root.classList.add('is-running');
    }
  };

  const stopTimer = () => {
    if (timer) window.clearTimeout(timer);
    timer = 0;
  };

  const schedule = () => {
    stopTimer();
    restartProgress();
    if (!userPlaying || paused || document.hidden || reduceMotion.matches || document.body.classList.contains('motion-off')) return;
    timer = window.setTimeout(() => {
      render(current + 1);
      schedule();
    }, DURATION);
  };

  const go = (index) => {
    render(index);
    schedule();
  };

  const setPaused = (value) => {
    paused = value;
    root.classList.toggle('is-paused', paused);
    if (paused) {
      stopTimer();
      root.classList.remove('is-running');
    } else {
      schedule();
    }
  };

  play?.addEventListener('click', () => {
    userPlaying = !userPlaying;
    play.setAttribute('aria-pressed', String(userPlaying));
    play.setAttribute('aria-label', userPlaying ? play.dataset.pauseLabel : play.dataset.playLabel);
    play.textContent = userPlaying ? '❚❚' : '▶';
    paused = false;
    schedule();
  });
  previous.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => go(index)));

  root.addEventListener('mouseenter', () => setPaused(true));
  root.addEventListener('mouseleave', () => setPaused(false));
  root.addEventListener('focusin', () => setPaused(true));
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget)) setPaused(false);
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(current - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(current + 1);
    }
  });

  viewport.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  viewport.addEventListener('touchend', (event) => {
    if (event.changedTouches.length !== 1) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      go(deltaX > 0 ? current - 1 : current + 1);
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', schedule);
  const syncMotion = () => {
    const off = reduceMotion.matches || document.body.classList.contains('motion-off');
    if (play) {
      play.disabled = off;
      if (off) { userPlaying = false; play.setAttribute('aria-pressed','false'); play.setAttribute('aria-label',play.dataset.playLabel); play.textContent = '▶'; }
    }
    schedule();
  };
  reduceMotion.addEventListener?.('change', syncMotion);
  document.addEventListener('cdl-motion-change', syncMotion);
  syncMotion();

  render(0);
  schedule();
})();

// ============================================================
// CDL SEO COMMERCIAL CLUSTER R1 - accessible service submenus
// ============================================================
(() => {
  'use strict';

  const submenuItems = Array.from(document.querySelectorAll('.menu-item--has-submenu'));
  if (!submenuItems.length) return;

  const closeItem = (item) => {
    item.classList.remove('submenu-open');
    item.querySelector('.submenu-toggle')?.setAttribute('aria-expanded', 'false');
  };

  const closeAll = (except = null) => {
    submenuItems.forEach((item) => {
      if (item !== except) closeItem(item);
    });
  };

  submenuItems.forEach((item) => {
    const toggle = item.querySelector('.submenu-toggle');
    const submenu = item.querySelector('.submenu');
    if (!toggle || !submenu) return;

    toggle.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const opening = !item.classList.contains('submenu-open');
      closeAll(item);
      item.classList.toggle('submenu-open', opening);
      toggle.setAttribute('aria-expanded', String(opening));
      if (opening && window.matchMedia('(max-width: 1260px)').matches) {
        submenu.querySelector('a')?.focus({preventScroll:true});
      }
    });

    item.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        closeItem(item);
        toggle.focus();
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!submenuItems.some((item) => item.contains(event.target))) closeAll();
  });

  const mainToggle = document.querySelector('.menu-button');
  if (mainToggle) {
    mainToggle.addEventListener('click', () => {
      if (mainToggle.getAttribute('aria-expanded') === 'false') closeAll();
    });
  }
})();
