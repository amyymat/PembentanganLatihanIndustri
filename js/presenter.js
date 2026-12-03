/* ==========================================================================
   KAWALAN PEMBENTANGAN LANGSUNG (MOD PROJEKTOR & NAVIGASI PANTAS)
   - Bar Kemajuan Skrol Emas (#scroll-progress)
   - HUD Status Seksyen Automatik (01 / 08 – 08 / 08)
   - Menu Navigasi Pantas (Quick-Jump Drawer)
   - Pintasan Papan Kekunci: PgDn/PgUp, Anak Panah Kiri/Kanan, Kekunci 1–8 & M
   ========================================================================== */

(function () {
  'use strict';

  window.LIApp = window.LIApp || {};

  document.addEventListener('DOMContentLoaded', () => {
    const sections = Array.from(document.querySelectorAll('main .section[data-index]'));
    const progressBar = document.getElementById('scroll-progress');
    const hudCurrent = document.getElementById('hud-current');
    const hudLabel = document.getElementById('hud-label');

    const drawer = document.getElementById('quick-nav-drawer');
    const btnOpenDrawer = document.getElementById('quick-nav-toggle');
    const btnCloseDrawer = document.getElementById('quick-nav-close');
    const navLinks = Array.from(document.querySelectorAll('.quick-nav-list a'));
    const btnBackTop = document.getElementById('btn-back-top');
    const logoHomeLink = document.getElementById('jheains-logo-anchor');
    const lightboxModal = document.getElementById('lightbox-modal');

    if (!sections.length) return;

    let activeSectionIndex = 0;

    // ----------------------------------------------------------------------
    // 1. UTILITI SKROL LICIN (MENYOKONG LENIS & FALLBACK PELAYAR ASAL)
    // ----------------------------------------------------------------------
    function smoothScrollTo(target) {
      const lenis = window.LIApp.lenis;

      if (lenis && typeof lenis.scrollTo === 'function') {
        lenis.scrollTo(target, {
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else if (target instanceof Element) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    // Dapatkan kedudukan Y tepat bagi seksyen (mengambil kira GSAP pin-spacer)
    function getSectionScrollY(sectionEl) {
      if (!sectionEl) return 0;

      if (typeof ScrollTrigger !== 'undefined') {
        const st = ScrollTrigger.getAll().find((t) => t.trigger === sectionEl && t.pin);
        if (st) return st.start;
      }

      const rect = sectionEl.getBoundingClientRect();
      return rect.top + window.scrollY;
    }

    function jumpToSection(idx) {
      const clamped = Math.max(0, Math.min(sections.length - 1, idx));
      const targetEl = sections[clamped];
      if (!targetEl) return;

      if (clamped === 0) {
        smoothScrollTo(0);
      } else {
        smoothScrollTo(getSectionScrollY(targetEl));
      }
    }

    // ----------------------------------------------------------------------
    // 2. KEMAS KINI HUD BAWAH-KANAN & MENU AKTIF
    // ----------------------------------------------------------------------
    function setActiveSection(idx) {
      if (idx < 0 || idx >= sections.length) return;
      activeSectionIndex = idx;

      const sec = sections[idx];
      const numText = sec.dataset.index || String(idx + 1).padStart(2, '0');
      const labelText = sec.dataset.label || '';

      if (hudCurrent) hudCurrent.textContent = numText;
      if (hudLabel) hudLabel.textContent = labelText;

      navLinks.forEach((link) => {
        const isMatch = link.dataset.section === numText;
        link.classList.toggle('is-current', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function initSectionTracking() {
      if (typeof ScrollTrigger !== 'undefined') {
        sections.forEach((sec, idx) => {
          ScrollTrigger.create({
            trigger: sec,
            start: 'top 52%',
            end: 'bottom 52%',
            onEnter: () => setActiveSection(idx),
            onEnterBack: () => setActiveSection(idx)
          });
        });
      } else if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const idx = sections.indexOf(entry.target);
                if (idx !== -1) setActiveSection(idx);
              }
            });
          },
          { threshold: 0.4 }
        );
        sections.forEach((sec) => observer.observe(sec));
      }

      setActiveSection(0);
    }

    // ----------------------------------------------------------------------
    // 3. BAR KEMAJUAN SKROL EMAS (#scroll-progress)
    // ----------------------------------------------------------------------
    let rafPending = false;

    function updateProgressBar() {
      rafPending = false;
      if (!progressBar) return;

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateProgressBar);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateProgressBar();

    // ----------------------------------------------------------------------
    // 4. MENU NAVIGASI PANTAS (QUICK-JUMP DRAWER)
    // ----------------------------------------------------------------------
    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (btnOpenDrawer) btnOpenDrawer.setAttribute('aria-expanded', 'true');
      if (window.LIApp.lenis) window.LIApp.lenis.stop();
    }

    function closeDrawer() {
      if (!drawer || !drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (btnOpenDrawer) btnOpenDrawer.setAttribute('aria-expanded', 'false');
      if (window.LIApp.lenis) window.LIApp.lenis.start();
    }

    function toggleDrawer() {
      if (!drawer) return;
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    }

    if (btnOpenDrawer) btnOpenDrawer.addEventListener('click', toggleDrawer);
    if (btnCloseDrawer) btnCloseDrawer.addEventListener('click', closeDrawer);

    // Tutup apabila klik kawasan gelap di luar panel drawer
    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) closeDrawer();
      });
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;

        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        e.preventDefault();
        closeDrawer();

        const targetIdx = sections.indexOf(targetEl);
        setTimeout(() => {
          if (targetIdx !== -1) jumpToSection(targetIdx);
          else smoothScrollTo(targetEl);
        }, 120);
      });
    });

    // Butang Kembali ke Atas & Logo JHEAINS di Header
    if (btnBackTop) {
      btnBackTop.addEventListener('click', () => smoothScrollTo(0));
    }

    if (logoHomeLink) {
      logoHomeLink.addEventListener('click', (e) => {
        e.preventDefault();
        smoothScrollTo(0);
      });
    }

    // ----------------------------------------------------------------------
    // 5. KAWALAN PAPAN KEKUNCI PEMBENTANG (PROJEKTOR & POINTER)
    // ----------------------------------------------------------------------
    document.addEventListener('keydown', (e) => {
      // Abaikan jika sedang menaip dalam ruangan input atau ada kekunci pengubah
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // Abaikan kawalan seksyen/slaid jika Lightbox Zum sedang terbuka
      if (lightboxModal && lightboxModal.classList.contains('is-open')) return;

      // Tutup Quick-Jump Drawer dengan ESC
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
        return;
      }

      // Kekunci 'M' untuk buka/tutup Menu Indeks dengan pantas
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleDrawer();
        return;
      }

      // Abaikan pintasan lain semasa drawer terbuka
      if (drawer && drawer.classList.contains('is-open')) return;

      const currentSec = sections[activeSectionIndex];
      const isAktivitiActive = currentSec && currentSec.id === 'aktiviti';

      // Kawal Slider Aktiviti Seksyen 06 dengan Anak Panah Kiri / Kanan
      if (isAktivitiActive && window.LIApp.slider) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          window.LIApp.slider.next();
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          window.LIApp.slider.prev();
          return;
        }
      }

      // Lompat Seksyen Pintar dengan PageDown / PageUp
      if (e.key === 'PageDown') {
        e.preventDefault();
        handleSmartNextSection();
        return;
      }

      if (e.key === 'PageUp') {
        e.preventDefault();
        jumpToSection(activeSectionIndex - 1);
        return;
      }

      // Pintasan Nombor 1–8 untuk terus lompat ke seksyen (sangat berguna semasa Q&A)
      if (/^[1-8]$/.test(e.key)) {
        e.preventDefault();
        jumpToSection(Number(e.key) - 1);
      }
    });

    // Sokongan 2-fasa pada Seksyen 02 (#lokasi) yang di-pin:
    // Tekan PageDown pertama -> paparkan Peta Sabah & Pin Tuaran;
    // Tekan PageDown kedua -> terus ke Seksyen 03 (Latar Belakang).
    function handleSmartNextSection() {
      const currentSec = sections[activeSectionIndex];

      if (currentSec && currentSec.id === 'lokasi' && typeof ScrollTrigger !== 'undefined') {
        const lokasiST = ScrollTrigger.getAll().find((t) => t.trigger === currentSec && t.pin);
        if (lokasiST && lokasiST.progress < 0.72) {
          const mapRevealY = lokasiST.start + (lokasiST.end - lokasiST.start) * 0.88;
          smoothScrollTo(mapRevealY);
          return;
        }
      }

      jumpToSection(activeSectionIndex + 1);
    }

    // Mulakan penjejakan seksyen selepas animations.js selesai mendaftar ScrollTrigger
    window.addEventListener('load', () => {
      initSectionTracking();
      updateProgressBar();
    });

    // Eksport utiliti ke ruang nama global
    window.LIApp.presenter = {
      jumpToSection,
      openDrawer,
      closeDrawer
    };
  });
})();
