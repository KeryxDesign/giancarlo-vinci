(function () {
  'use strict';

  /* --- Bilingual IT / EN dictionary --- */
  var TRANSLATIONS = {
    it: {
      page_title: 'Giancarlo Vinci | Automazione Industriale, Motori e Drives (BS · BG · MN)',
      meta_desc: 'Giancarlo Vinci, Perito Elettrotecnico e Agente ENASARCO. Motori elettrici AC/DC, drives e automazione a pacchetto per OEM, quadristi, impiantisti ed End Users tra Brescia, Bergamo e Mantova, dal 1987.',
      skip: 'Vai al contenuto principale',
      nav_services: 'Cosa seguo',
      nav_experience: 'Esperienza',
      nav_contact: 'Contatti',
      nav_call: 'Chiama',
      menu_open_aria: 'Apri menu di navigazione',
      menu_close_aria: 'Chiudi menu di navigazione',
      hero_eyebrow_1: 'Automazione Industriale',
      hero_eyebrow_2: 'Motori',
      hero_eyebrow_3: 'Drives',
      hero_title: 'Motori, drives e automazione a pacchetto. Un solo referente sul campo, dal 1987',
      hero_subtitle: "Seguo costruttori di macchine (OEM), quadristi, impiantisti ed End Users tra Brescia, Bergamo e Mantova, con esperienza verticale nella siderurgia e nell'industria produttiva.",
      cta_call_now: 'Chiama ora',
      cta_save_contact: 'Salva contatto (.vcf)',
      cta_save_addressbook: 'Salva in rubrica (.vcf)',
      portrait_role: 'Perito Elettrotecnico, Agente ENASARCO',
      metric_1_val: 'Dal 1987',
      metric_1_lbl: "Quasi 40 anni sul campo nell'automazione industriale",
      metric_2_val: 'OEM · Quadristi',
      metric_2_lbl: 'Costruttori di macchine, impiantisti e siderurgia',
      metric_3_lbl: 'Presidio diretto sul territorio, trasferte in Italia',
      sec_services_title: 'Cosa seguo',
      sec_services_sub: 'Forniture a pacchetto e affiancamento diretto per chi progetta, cabla e fa girare gli impianti.',
      srv_1_title: 'Drives AC/DC e sistemi di azionamento',
      srv_1_desc: 'Selezione e fornitura di inverter e azionamenti AC/DC per macchine, linee produttive e applicazioni siderurgiche.',
      srv_2_title: 'Motori elettrici industriali AC/DC',
      srv_2_desc: 'Motori elettrici industriali in corrente alternata e continua, abbinati agli azionamenti per rispondere alle condizioni reali di impianto.',
      srv_3_title: 'PLC, Elettromeccanica e vendita a pacchetto',
      srv_3_desc: "Componentistica elettromeccanica, bassa tensione e PLC coordinati in un'unica fornitura, dal singolo quadro agli impianti industriali completi e alle commesse strutturate.",
      srv_4_title: 'Supporto tecnico-commerciale e post-vendita',
      srv_4_desc: 'Visite tecnico-commerciali in azienda, preventivazione su misura e coordinamento diretto con i tecnici applicativi dei produttori, fino al post-vendita.',
      sec_exp_title: 'Esperienza e Mandati',
      exp_current_label: 'Mandati attuali',
      exp_prev_label: 'Percorso precedente',
      exp_1_date: '2023 - oggi',
      exp_1_desc: 'Referente commerciale di area per la BU Automazione: vendita di materiale elettrico, motori e drives con marchi Siemens, Schneider e Danfoss.',
      exp_2_date: '2021 - oggi',
      exp_2_title: 'Motori industriali WEG - WAT (BS, BG, MN)',
      exp_2_desc: 'Promozione e vendita a pacchetto di motori elettrici AC industriali e sistemi di azionamento, con focus su siderurgia e stabilimenti produttivi.',
      exp_3_title: 'Tecnoelle, Agenzia ABB SpA (BS, MN)',
      exp_3_desc: '35 anni sul portafoglio ABB (Media e Bassa Tensione, Elettromeccanica, Drives e Motori) per OEM, quadristi, installatori ed End Users, in collaborazione con FOR.EL (ABB Value Provider).',
      sec_contact_title: 'Contatti diretti',
      sec_contact_sub: 'Per richieste tecniche, preventivi a pacchetto o un incontro in azienda.',
      contact_phone_lbl: 'Telefono',
      contact_base_lbl: 'Base operativa',
      contact_base_val: 'Brescia (BS)',
      contact_area_lbl: 'Zona operativa',
      contact_area_val: 'Brescia, Bergamo, Mantova e trasferte nazionali',
      btn_copy: 'Copia',
      btn_copied: 'Copiato',
      footer_role: 'Agente di Commercio iscritto ENASARCO',
      footer_city: 'Brescia (BS)',
      footer_disclaimer: 'I marchi citati sono di proprietà dei rispettivi titolari e sono riportati per indicare i mandati attuali e il percorso professionale.'
    },
    en: {
      page_title: 'Giancarlo Vinci | Industrial Automation, Motors & Drives (Northern Italy)',
      meta_desc: 'Giancarlo Vinci, Electrical Engineering Diploma and ENASARCO Commercial Agent. Industrial AC/DC motors, drives and turnkey automation packages for OEMs, panel builders and plants across Brescia, Bergamo and Mantua, since 1987.',
      skip: 'Skip to main content',
      nav_services: 'What I cover',
      nav_experience: 'Experience',
      nav_contact: 'Contact',
      nav_call: 'Call',
      menu_open_aria: 'Open navigation menu',
      menu_close_aria: 'Close navigation menu',
      hero_eyebrow_1: 'Industrial Automation',
      hero_eyebrow_2: 'Motors',
      hero_eyebrow_3: 'Drives',
      hero_title: 'Motors, drives and turnkey automation packages. One point of contact in the field, since 1987',
      hero_subtitle: 'Supporting machine builders (OEMs), panel builders, system integrators and End Users across Brescia, Bergamo and Mantua, with deep hands-on experience in steel and heavy manufacturing.',
      cta_call_now: 'Call now',
      cta_save_contact: 'Save contact (.vcf)',
      cta_save_addressbook: 'Save to contacts (.vcf)',
      portrait_role: 'Electrical Engineering Diploma, ENASARCO Agent',
      metric_1_val: 'Since 1987',
      metric_1_lbl: 'Nearly 40 years in the field in industrial automation',
      metric_2_val: 'OEMs · Panels',
      metric_2_lbl: 'Machine builders, system integrators and steel industry',
      metric_3_lbl: 'Direct local coverage in Lombardy, nationwide travel',
      sec_services_title: 'What I cover',
      sec_services_sub: 'Turnkey supply packages and direct technical-commercial support for teams designing, wiring and running industrial plants.',
      srv_1_title: 'AC/DC Drives & Motion Systems',
      srv_1_desc: 'Selection and supply of AC/DC inverters and drive systems for machinery, production lines and steel-industry applications.',
      srv_2_title: 'Industrial AC/DC Electric Motors',
      srv_2_desc: 'Industrial AC and DC electric motors matched with drives to meet real plant operating conditions.',
      srv_3_title: 'PLCs, Electromechanics & Package Supply',
      srv_3_desc: 'Electromechanical components, low-voltage gear and PLCs coordinated in a single supply package, from individual control panels to complete industrial plants and structured projects.',
      srv_4_title: 'Technical-Commercial & After-Sales Support',
      srv_4_desc: "On-site technical-commercial visits, tailored quotations and direct coordination with manufacturers' application engineers, through to after-sales support.",
      sec_exp_title: 'Experience & Mandates',
      exp_current_label: 'Current mandates',
      exp_prev_label: 'Previous experience',
      exp_1_date: '2023 - present',
      exp_1_desc: 'Area sales point of contact for the Automation Business Unit: supply of electrical equipment, motors and drives across Siemens, Schneider and Danfoss.',
      exp_2_date: '2021 - present',
      exp_2_title: 'WEG - WAT Industrial Motors (BS, BG, MN)',
      exp_2_desc: 'Promotion and package sales of industrial AC electric motors and drive systems, focused on steelworks and manufacturing plants.',
      exp_3_title: 'Tecnoelle, ABB SpA Agency (BS, MN)',
      exp_3_desc: '35 years covering the ABB portfolio (Medium & Low Voltage, Electromechanics, Drives and Motors) for OEMs, panel builders, installers and End Users, working alongside FOR.EL (ABB Value Provider).',
      sec_contact_title: 'Direct contact',
      sec_contact_sub: 'For technical inquiries, package quotations or an on-site visit.',
      contact_phone_lbl: 'Phone',
      contact_base_lbl: 'Base',
      contact_base_val: 'Brescia (BS), Italy',
      contact_area_lbl: 'Coverage area',
      contact_area_val: 'Brescia, Bergamo, Mantua and nationwide travel',
      btn_copy: 'Copy',
      btn_copied: 'Copied',
      footer_role: 'ENASARCO Commercial Agent',
      footer_city: 'Brescia (BS), Italy',
      footer_disclaimer: 'All trademarks mentioned are the property of their respective owners and are cited solely to describe current mandates and professional background.'
    }
  };

  var currentLang = 'it';
  var langButtons = document.querySelectorAll('[data-lang-set]');
  var i18nNodes = document.querySelectorAll('[data-i18n]');
  var metaDescEl = document.querySelector('meta[name="description"]');

  function applyLanguage(lang, persist) {
    if (!TRANSLATIONS[lang]) lang = 'it';
    currentLang = lang;
    var dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = dict.page_title;
    if (metaDescEl) metaDescEl.setAttribute('content', dict.meta_desc);

    i18nNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute('data-lang-set') === lang;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (toggleBtn) {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-label', isOpen ? dict.menu_close_aria : dict.menu_open_aria);
    }

    if (persist) {
      try {
        window.localStorage.setItem('gv_lang', lang);
      } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (lang === 'en') {
          url.searchParams.set('lang', 'en');
        } else {
          url.searchParams.delete('lang');
        }
        window.history.replaceState({}, '', url.toString());
      } catch (e) {}
    }
  }

  /* --- Mobile Navigation --- */
  var toggleBtn = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(isOpen) {
    if (!toggleBtn || !mobileNav) return;
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? dict.menu_close_aria : dict.menu_open_aria);
    mobileNav.hidden = !isOpen;
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener('click', function () {
      var currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 768 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  /* --- Init Language (URL ?lang=en > localStorage > default it) --- */
  (function initLanguage() {
    var initial = 'it';
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'it') {
        initial = qLang;
      } else {
        var stored = window.localStorage.getItem('gv_lang');
        if (stored === 'en' || stored === 'it') initial = stored;
      }
    } catch (e) {}
    applyLanguage(initial, false);
  })();

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nextLang = btn.getAttribute('data-lang-set');
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang, true);
      }
    });
  });

  /* --- Subtle engineered scroll reveal --- */
  (function initScrollReveal() {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    var targets = document.querySelectorAll(
      '.section-header, .service-card, .timeline-card, .qualifications-card, .bento-contact-card, .metric-card'
    );
    if (!targets.length) return;

    document.documentElement.classList.add('js-reveal-init');

    var groups = [
      document.querySelectorAll('.bento-metrics .metric-card'),
      document.querySelectorAll('.bento-grid-2x2 .service-card'),
      document.querySelectorAll('.timeline-stack .timeline-card')
    ];

    groups.forEach(function (nodeList) {
      nodeList.forEach(function (el, idx) {
        el.style.setProperty('--reveal-delay', String(idx * 70) + 'ms');
      });
    });

    targets.forEach(function (el) {
      el.setAttribute('data-reveal', '');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  })();

  /* --- Copy to Clipboard utility --- */
  var copyButtons = document.querySelectorAll('[data-copy]');

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function showCopiedFeedback(button) {
    var statusEl = button.querySelector('.copy-label');
    if (!statusEl) return;
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
    statusEl.textContent = dict.btn_copied;
    button.classList.add('is-copied');

    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(function () {
      var activeDict = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
      statusEl.textContent = activeDict.btn_copy;
      button.classList.remove('is-copied');
    }, 1800);
  }

  copyButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-copy');
      if (!value) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(value).then(
          function () {
            showCopiedFeedback(button);
          },
          function () {
            if (fallbackCopy(value)) {
              showCopiedFeedback(button);
            }
          }
        );
      } else if (fallbackCopy(value)) {
        showCopiedFeedback(button);
      }
    });
  });
})();
