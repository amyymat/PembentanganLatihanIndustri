
/* ==========================================================================
   ENJIN ANIMASI SCROLLYTELLING, LENIS & LIGHTBOX ZUM
   Projek: Laporan Akhir Latihan Industri — JHEAINS Daerah Tuaran
   ========================================================================== */

(function () {
  'use strict';

  // Ruang nama global supaya boleh dicapai oleh slider.js & presenter.js
  window.LIApp = window.LIApp || {};

  document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ----------------------------------------------------------------------
    // 1. INISIALISASI GLOBAL LIGHTBOX (CARTA ORGANISASI & GAMBAR AKTIVITI)
    // ----------------------------------------------------------------------
    const lightbox = initLightbox();
    window.LIApp.openLightbox = lightbox.open;
    window.LIApp.closeLightbox = lightbox.close;

    // Sambungkan klik Carta Organisasi (#organisasi) ke Lightbox
    const cartaTrigger = document.getElementById('carta-trigger');
    const cartaImg = document.getElementById('carta-img');
    if (cartaTrigger && cartaImg) {
      const openCarta = () => {
        lightbox.open(
          cartaImg.getAttribute('src'),
          'Carta Struktur Organisasi — JHEAINS Daerah Tuaran'
        );
      };
      cartaTrigger.addEventListener('click', openCarta);
      cartaTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCarta();
        }
      });
    }

    // Hentikan animasi skrol jika pustaka GSAP gagal dimuatkan
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('GSAP atau ScrollTrigger tidak ditemui. Laman dipaparkan dalam mod statik.');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    if (typeof Flip !== 'undefined') {
      gsap.registerPlugin(Flip);
    }

    // ----------------------------------------------------------------------
    // 2. LENIS SMOOTH SCROLL (DISEGERAKKAN DENGAN GSAP TICKER)
    // ----------------------------------------------------------------------
    let lenis = null;
    if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5
      });

      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    window.LIApp.lenis = lenis;

    // Jika pengguna aktifkan Reduced Motion, kekalkan paparan bersih tanpa animasi berat
    if (prefersReducedMotion) {
      initThemeSwitcher();
      return;
    }

    // ----------------------------------------------------------------------
    // 3. SEKSYEN 01: MUKA UTAMA (#hero)
    // ----------------------------------------------------------------------
    initHeroAnimation();

    // ----------------------------------------------------------------------
    // 4. SEKSYEN 02: MORPH LOGO ATAS-KIRI -> TENGAH -> PETA SVG SABAH
    // ----------------------------------------------------------------------
    initLokasiChoreography();

    // ----------------------------------------------------------------------
    // 5. SEKSYEN 03: LOGO BERALIH KE KIRI & GARIS MASA JHEAINS
    // ----------------------------------------------------------------------
    initLatarBelakangAnimation();

    // ----------------------------------------------------------------------
    // 6. PERALIHAN TEMA GELAP <-> CERAH (SEKSYEN 04 & 05)
    // ----------------------------------------------------------------------
    initThemeSwitcher();

    // ----------------------------------------------------------------------
    // 7. SEKSYEN 04 & 05: CARTA ORGANISASI & VISI MISI
    // ----------------------------------------------------------------------
    initOrganisasiAndVisiMisi();

    // ----------------------------------------------------------------------
    // 8. SEKSYEN 07 & 08: CABARAN SOLUSI & PENUTUP
    // ----------------------------------------------------------------------
    initCabaranAndPenutup();

    // Segarkan posisi ScrollTrigger selepas semua imej & fon selesai dimuatkan
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  });

  /* ========================================================================
     FUNGSI 1: ANIMASI MUKA UTAMA (#hero)
     ======================================================================== */
  function initHeroAnimation() {
    const heroItems = gsap.utils.toArray('#hero .hero-stagger');
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 34,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility'
      });
    }

    // Denyutan cahaya halus pada pinggir skrin
    const ambientFrame = document.querySelector('.ambient-frame');
    if (ambientFrame) {
      gsap.to(ambientFrame, {
        opacity: 0.65,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
  }

  /* ========================================================================
     FUNGSI 2: SEKSYEN 02 (#lokasi) — LOGO MEMBESAR KE TENGAH -> PETA SABAH
     ======================================================================== */
  function initLokasiChoreography() {
    const lokasiSection = document.getElementById('lokasi');
    const anchorLogo = document.getElementById('jheains-logo-anchor');
    const morphLogo = document.getElementById('morph-logo-element');
    const centerSlot = document.getElementById('lokasi-logo-slot');
    const mapWrap = document.getElementById('sabah-map-wrap');
    const sabahOutline = document.getElementById('sabah-outline');
    const tuaranConnector = document.getElementById('tuaran-connector');
    const tuaranPin = document.getElementById('tuaran-pin');
    const infoCard = document.getElementById('lokasi-info-card');
    const rings = gsap.utils.toArray('#lokasi .concentric-ring');
    const logoCaption = document.querySelector('.lokasi-logo-caption');
    const mapCities = document.querySelector('.map-cities');

    if (!lokasiSection || !morphLogo || !anchorLogo || !centerSlot || !mapWrap) return;

    // Sediakan panjang garisan vektor SVG untuk kesan lukisan garisan
    const outlineLen = sabahOutline ? sabahOutline.getTotalLength() : 0;
    const connectorLen = tuaranConnector ? tuaranConnector.getTotalLength() : 0;

    if (sabahOutline && outlineLen) {
      gsap.set(sabahOutline, {
        strokeDasharray: outlineLen,
        strokeDashoffset: outlineLen,
        fillOpacity: 0
      });
    }
    if (tuaranConnector && connectorLen) {
      gsap.set(tuaranConnector, {
        strokeDasharray: connectorLen,
        strokeDashoffset: connectorLen
      });
    }

    // Utiliti pengiraan posisi dinamik (selamat untuk skrin projektor 1280x720 & 1366x768)
    const getAnchorBox = () => {
      const r = anchorLogo.getBoundingClientRect();
      return {
        x: r.left,
        y: r.top,
        size: r.width || 36
      };
    };

    const getCenterTarget = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targetSize = Math.min(200, Math.max(135, vh * 0.24));
      const baseSize = 36;
      const scale = targetSize / baseSize;
      // Pusat tepat bagi elemen 36x36 apabila di-scale dari center
      return {
        x: vw / 2 - baseSize / 2,
        y: vh * 0.54 - baseSize / 2,
        scale
      };
    };

    const mm = gsap.matchMedia();

    // Mod Desktop & Projektor (>= 900px): Pinned Scrollytelling penuh
    mm.add('(min-width: 900px)', () => {
      // Tetapan awal elemen Peta Sabah (tersembunyi sementara logo di tengah)
      gsap.set(mapWrap, { autoAlpha: 0, y: 32, scale: 0.94 });
      if (tuaranPin) gsap.set(tuaranPin, { scale: 0, transformOrigin: 'center center' });
      if (infoCard) gsap.set(infoCard, { autoAlpha: 0, x: 40 });
      if (mapCities) gsap.set(mapCities, { autoAlpha: 0 });
      gsap.set(rings, { scale: 0.4, autoAlpha: 0 });
      if (logoCaption) gsap.set(logoCaption, { autoAlpha: 0, y: 16 });

      gsap.set(morphLogo, {
        top: 0,
        left: 0,
        x: () => getAnchorBox().x,
        y: () => getAnchorBox().y,
        scale: 1,
        autoAlpha: 0,
        transformOrigin: 'center center'
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: lokasiSection,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeave: () => {
            gsap.set(morphLogo, { autoAlpha: 0 });
            gsap.set(anchorLogo, { opacity: 1 });
          },
          onLeaveBack: () => {
            gsap.set(morphLogo, { autoAlpha: 0 });
            gsap.set(anchorLogo, { opacity: 1 });
          }
        }
      });

      // Fasa 1: Logo JHEAINS terpisah halus dari atas-kiri dan membesar ke tengah
      tl.to(anchorLogo, { opacity: 0.25, duration: 0.08 }, 0)
        .fromTo(
          morphLogo,
          {
            autoAlpha: 0,
            x: () => getAnchorBox().x,
            y: () => getAnchorBox().y,
            scale: 1
          },
          {
            autoAlpha: 1,
            x: () => getCenterTarget().x,
            y: () => getCenterTarget().y,
            scale: () => getCenterTarget().scale,
            duration: 0.34,
            ease: 'power2.inOut'
          },
          0.02
        )
        // Gelang emas berpusat mengembang di belakang logo
        .to(
          rings,
          {
            scale: 1,
            autoAlpha: 1,
            stagger: 0.05,
            duration: 0.24,
            ease: 'power2.out'
          },
          0.18
        )
        .to(
          logoCaption,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.18,
            ease: 'power2.out'
          },
          0.26
        )

        // Fasa 2: Logo & gelang berundur kemas, logo atas-kiri kembali penuh
        .to(
          [rings, logoCaption],
          {
            scale: 1.18,
            autoAlpha: 0,
            duration: 0.18,
            ease: 'power2.in'
          },
          0.52
        )
        .to(
          morphLogo,
          {
            scale: 0.85,
            y: () => getCenterTarget().y - 60,
            autoAlpha: 0,
            duration: 0.22,
            ease: 'power2.inOut'
          },
          0.54
        )
        .to(anchorLogo, { opacity: 1, duration: 0.16 }, 0.62)

        // Fasa 3: Peta SVG Sabah muncul & melukis sempadan negeri + Pin Tuaran
        .to(
          mapWrap,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.24,
            ease: 'power3.out'
          },
          0.62
        );

      if (sabahOutline && outlineLen) {
        tl.to(
          sabahOutline,
          {
            strokeDashoffset: 0,
            duration: 0.3,
            ease: 'power2.inOut'
          },
          0.66
        ).to(
          sabahOutline,
          {
            fillOpacity: 1,
            duration: 0.2
          },
          0.82
        );
      }

      if (mapCities) {
        tl.to(mapCities, { autoAlpha: 1, duration: 0.16 }, 0.82);
      }

      if (tuaranPin) {
        tl.to(
          tuaranPin,
          {
            scale: 1,
            duration: 0.2,
            ease: 'back.out(2)'
          },
          0.84
        );
      }

      if (tuaranConnector && connectorLen) {
        tl.to(
          tuaranConnector,
          {
            strokeDashoffset: 0,
            duration: 0.18,
            ease: 'power2.out'
          },
          0.88
        );
      }

      if (infoCard) {
        tl.to(
          infoCard,
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.22,
            ease: 'power3.out'
          },
          0.86
        );
      }

      // Sedikit ruang pegun di akhir supaya pembentang sempat menerangkan Peta Sabah
      tl.to({}, { duration: 0.14 });

      return () => {
        gsap.set(morphLogo, { autoAlpha: 0 });
        gsap.set(anchorLogo, { opacity: 1 });
      };
    });

    // Mod Skrin Kecil (< 900px): Kemunculan terus tanpa pinning berat
    mm.add('(max-width: 899px)', () => {
      gsap.set(morphLogo, { autoAlpha: 0 });
      gsap.set(centerSlot, { display: 'none' });
      if (sabahOutline && outlineLen) {
        gsap.set(sabahOutline, { strokeDashoffset: 0, fillOpacity: 1 });
      }
      if (tuaranConnector && connectorLen) {
        gsap.set(tuaranConnector, { strokeDashoffset: 0 });
      }

      gsap.from(mapWrap, {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: lokasiSection,
          start: 'top 75%'
        }
      });
    });
  }

  /* ========================================================================
     FUNGSI 3: SEKSYEN 03 (#latar-belakang) — LOGO BERALIH KE KIRI + TEKS
     ======================================================================== */
  function initLatarBelakangAnimation() {
    const section = document.getElementById('latar-belakang');
    const leftPanel = section ? section.querySelector('.latar-left') : null;
    const staticLogo = section ? section.querySelector('.latar-static-logo') : null;
    const halo = section ? section.querySelector('.emblem-halo') : null;
    const reveals = gsap.utils.toArray('#latar-belakang .latar-reveal');
    const timelineCards = gsap.utils.toArray('#latar-belakang .timeline-card');

    if (!section) return;

    // Logo JHEAINS meluncur dari tengah skrin ke kolum kiri
    if (leftPanel && staticLogo) {
      gsap.from(staticLogo, {
        x: () => (window.innerWidth >= 1024 ? window.innerWidth * 0.24 : 0),
        scale: 1.28,
        autoAlpha: 0.15,
        duration: 1.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          end: 'top 25%',
          scrub: 0.7,
          invalidateOnRefresh: true
        }
      });
    }

    // Putaran perlahan berterusan pada halo emas di belakang logo
    if (halo) {
      gsap.to(halo, {
        rotation: 360,
        duration: 36,
        repeat: -1,
        ease: 'none'
      });
    }

    // Kemunculan blok teks pengenalan di sebelah kanan
    if (reveals.length) {
      gsap.from(reveals, {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    // Kemunculan 3 kad garis masa (1996 -> 2018 -> 2022–Kini)
    if (timelineCards.length) {
      gsap.from(timelineCards, {
        x: 34,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-list',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  }

  /* ========================================================================
     FUNGSI 4: PERALIHAN TEMA GELAP <-> CERAH (SEKSYEN 04 & 05)
     ======================================================================== */
  function initThemeSwitcher() {
    const orgSection = document.getElementById('organisasi');
    const vmSection = document.getElementById('visi-misi');
    if (!orgSection || !vmSection) return;

    const enableLight = () => {
      document.body.classList.remove('theme-dark');
      document.body.classList.add('theme-light');
    };

    const enableDark = () => {
      document.body.classList.remove('theme-light');
      document.body.classList.add('theme-dark');
    };

    ScrollTrigger.create({
      trigger: orgSection,
      endTrigger: vmSection,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: enableLight,
      onEnterBack: enableLight,
      onLeave: enableDark,
      onLeaveBack: enableDark
    });
  }

  /* ========================================================================
     FUNGSI 5: SEKSYEN 04 (CARTA ORGANISASI) & SEKSYEN 05 (VISI MISI)
     ======================================================================== */
  function initOrganisasiAndVisiMisi() {
    const orgWrap = document.querySelector('.org-frame-wrap');
    if (orgWrap) {
      gsap.from(orgWrap, {
        y: 44,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#organisasi',
          start: 'top 72%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    // Tipografi gergasi kinetik Seksyen 05
    const vmTitle = document.querySelector('.vm-giant-title');
    if (vmTitle) {
      gsap.fromTo(
        vmTitle,
        { scale: 1.2, y: 26, autoAlpha: 0.35 },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#visi-misi',
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.6
          }
        }
      );
    }

    // 4 Kad Bento Visi, Misi, Objektif & Matlamat
    const vmCards = gsap.utils.toArray('#visi-misi .vm-card');
    if (vmCards.length) {
      gsap.from(vmCards, {
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.vm-bento-grid',
          start: 'top 78%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  }

  /* ========================================================================
     FUNGSI 6: SEKSYEN 07 (CABARAN & SOLUSI) & SEKSYEN 08 (PENUTUP)
     ======================================================================== */
  function initCabaranAndPenutup() {
    const csRows = gsap.utils.toArray('#cabaran .cs-row');
    if (csRows.length) {
      gsap.from(csRows, {
        y: 34,
        autoAlpha: 0,
        duration: 0.78,
        stagger: 0.13,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cs-matrix',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    const penutupTitle = document.querySelector('.penutup-giant-title');
    if (penutupTitle) {
      gsap.from(penutupTitle, {
        y: 42,
        autoAlpha: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#penutup',
          start: 'top 78%',
          toggleActions: 'play none none reverse'
        }
      });
    }

    const penutupCards = gsap.utils.toArray('#penutup .penutup-card');
    if (penutupCards.length) {
      gsap.from(penutupCards, {
        y: 36,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.penutup-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }
  }

  /* ========================================================================
     MODUL LIGHTBOX ZUM GLOBAL (CARTA ORGANISASI & SLIDER AKTIVITI)
     ======================================================================== */
  function initLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const btnIn = document.getElementById('lightbox-zoom-in');
    const btnOut = document.getElementById('lightbox-zoom-out');
    const btnReset = document.getElementById('lightbox-reset');
    const btnClose = document.getElementById('lightbox-close');
    const stage = document.getElementById('lightbox-stage');
    const closeTriggers = document.querySelectorAll('[data-close-lightbox]');

    let zoomLevel = 1;
    const MIN_ZOOM = 0.75;
    const MAX_ZOOM = 3;

    const applyZoom = () => {
      if (!img) return;
      img.style.transform = `scale(${zoomLevel})`;
      if (btnReset) btnReset.textContent = `${Math.round(zoomLevel * 100)}%`;
    };

    const open = (src, captionText = 'Paparan Terperinci') => {
      if (!modal || !img || !src) return;
      zoomLevel = 1;
      img.src = src;
      img.alt = captionText;
      if (captionEl) captionEl.textContent = captionText;
      applyZoom();

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (window.LIApp.lenis) window.LIApp.lenis.stop();
    };

    const close = () => {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      if (window.LIApp.lenis) window.LIApp.lenis.start();
    };

    if (btnIn) {
      btnIn.addEventListener('click', () => {
        zoomLevel = Math.min(MAX_ZOOM, +(zoomLevel + 0.25).toFixed(2));
        applyZoom();
      });
    }

    if (btnOut) {
      btnOut.addEventListener('click', () => {
        zoomLevel = Math.max(MIN_ZOOM, +(zoomLevel - 0.25).toFixed(2));
        applyZoom();
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        zoomLevel = 1;
        applyZoom();
      });
    }

    if (btnClose) btnClose.addEventListener('click', close);
    closeTriggers.forEach((el) => el.addEventListener('click', close));

    // Sokongan roda tetikus untuk zum ketika modal dibuka
    if (stage) {
      stage.addEventListener(
        'wheel',
        (e) => {
          if (!modal.classList.contains('is-open')) return;
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.15 : -0.15;
          zoomLevel = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(zoomLevel + delta).toFixed(2)));
          applyZoom();
        },
        { passive: false }
      );
    }

    // Tutup dengan kekunci ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        close();
      }
    });

    return { open, close };
  }
})();
