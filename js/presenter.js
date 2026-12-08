/* ==========================================================================
   KAWALAN PEMBENTANGAN LANGSUNG (FULLSCREEN KALIS GAGAL, ARROW NAV & HUD)
   ========================================================================== */

(function () {
  'use strict';

  window.LIApp = window.LIApp || {};

  document.addEventListener('DOMContentLoaded', () => {
    const sections = Array.from(document.querySelectorAll('main .section[data-index]'));
    const progressBar = document.getElementById('scroll-progress');
    const hud = document.getElementById('presenter-hud');
    const hudCurrent = document.getElementById('hud-current');
    const hudLabel = document.getElementById('hud-label');

    const btnHudUp = document.getElementById('hud-up');
    const btnHudDown = document.getElementById('hud-down');
    const btnHudLeft = document.getElementById('hud-left');
    const btnHudRight = document.getElementById('hud-right');

    const drawer = document.getElementById('quick-nav-drawer');
    const btnOpenDrawer = document.getElementById('quick-nav-toggle');
    const btnCloseDrawer = document.getElementById('quick-nav-close');
    const navLinks = Array.from(document.querySelectorAll('.quick-nav-list a'));
    const btnBackTop = document.getElementById('btn-back-top');
    const logoHomeLink = document.getElementById('jheains-logo-anchor');
    const lightboxModal = document.getElementById('lightbox-modal');

    if (!sections.length) return;

    let activeSectionIndex = 0;
    let lastStopIndex = 0;
    let lastNavTimestamp = 0;

    // ----------------------------------------------------------------------
    // 0. NOTIFIKASI TOAST RINGKAS (MAKLUM BALAS MOD SKRIN PENUH)
    // ----------------------------------------------------------------------
    let toastEl = document.getElementById('fs-toast');
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'fs-toast';
      toastEl.className = 'fs-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }

    let toastTimer = null;
    function showToast(message) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.classList.remove('is-visible');
      }, 3600);
    }

    // ----------------------------------------------------------------------
    // 1. FUNGSI SKRIN PENUH KESELURUHAN WEB (AUTO-INJECT + SEMUA PELAYAR)
    // ----------------------------------------------------------------------
    let btnFullscreen = document.getElementById('btn-fullscreen');

    // Jika butang belum wujud dalam index.html, jana secara automatik di bar atas-kanan
    if (!btnFullscreen) {
      const headerActions = document.querySelector('.header-actions');
      if (headerActions) {
        btnFullscreen = document.createElement('button');
        btnFullscreen.id = 'btn-fullscreen';
        btnFullscreen.type = 'button';
        btnFullscreen.className = 'nav-toggle-btn fullscreen-btn';
        btnFullscreen.setAttribute('aria-label', 'Mod Skrin Penuh');
        btnFullscreen.setAttribute('title', 'Skrin Penuh (Kekunci F)');
        btnFullscreen.innerHTML = `
          <svg id="fs-icon-enter" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <polyline points="15 3 21 3 21 9"></polyline>
            <polyline points="9 21 3 21 3 15"></polyline>
            <line x1="21" y1="3" x2="14" y2="10"></line>
            <line x1="3" y1="21" x2="10" y2="14"></line>
          </svg>
          <svg id="fs-icon-exit" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="display:none;" aria-hidden="true">
            <polyline points="4 14 10 14 10 20"></polyline>
            <polyline points="20 10 14 10 14 4"></polyline>
            <line x1="14" y1="10" x2="21" y2="3"></line>
            <line x1="3" y1="21" x2="10" y2="14"></line>
          </svg>
          <span id="fs-label">SKRIN PENUH</span>
        `;
        if (btnOpenDrawer && btnOpenDrawer.parentNode === headerActions) {
          headerActions.insertBefore(btnFullscreen, btnOpenDrawer);
        } else {
          headerActions.appendChild(btnFullscreen);
        }
      }
    }

    const fsIconEnter = document.getElementById('fs-icon-enter');
    const fsIconExit = document.getElementById('fs-icon-exit');
    const fsLabel = document.getElementById('fs-label');

    function getFullscreenElement() {
      return (
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement ||
        null
      );
    }

    function isF11Fullscreen() {
      return (
        !getFullscreenElement() &&
        Math.abs(window.innerHeight - window.screen.height) <= 4 &&
        Math.abs(window.innerWidth - window.screen.width) <= 4
      );
    }

    function isAnyFullscreen() {
      return Boolean(getFullscreenElement()) || isF11Fullscreen();
    }

    function updateFullscreenUI() {
      const active = isAnyFullscreen();
      document.documentElement.classList.toggle('is-fullscreen-mode', active);
      if (fsIconEnter) fsIconEnter.style.display = active ? 'none' : 'inline-block';
      if (fsIconExit) fsIconExit.style.display = active ? 'inline-block' : 'none';
      if (fsLabel) fsLabel.textContent = active ? 'KELUAR' : 'SKRIN PENUH';

      // Selaraskan semula saiz Lenis dan kedudukan ScrollTrigger selepas bertukar skrin penuh
      setTimeout(() => {
        if (window.LIApp.lenis && typeof window.LIApp.lenis.resize === 'function') {
          window.LIApp.lenis.resize();
        }
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }, 280);
    }

    function requestElementFullscreen(el) {
      if (!el) return null;
      if (typeof el.requestFullscreen === 'function') return el.requestFullscreen();
      if (typeof el.webkitRequestFullscreen === 'function') return el.webkitRequestFullscreen();
      if (typeof el.mozRequestFullScreen === 'function') return el.mozRequestFullScreen();
      if (typeof el.msRequestFullscreen === 'function') return el.msRequestFullscreen();
      return null;
    }

    function exitAnyFullscreen() {
      if (typeof document.exitFullscreen === 'function') return document.exitFullscreen();
      if (typeof document.webkitExitFullscreen === 'function') return document.webkitExitFullscreen();
      if (typeof document.mozCancelFullScreen === 'function') return document.mozCancelFullScreen();
      if (typeof document.msExitFullscreen === 'function') return document.msExitFullscreen();
      return null;
    }

    function toggleFullscreen(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      // Kes 1: Sedang dalam skrin penuh melalui API -> Keluar
      if (getFullscreenElement()) {
        try {
          const exitRes = exitAnyFullscreen();
          if (exitRes && typeof exitRes.catch === 'function') {
            exitRes.catch(() => {
              showToast('Tekan kekunci ESC atau F11 untuk keluar dari mod skrin penuh.');
            });
          }
        } catch (err) {
          showToast('Tekan kekunci ESC atau F11 untuk keluar dari mod skrin penuh.');
        }
        return;
      }

      // Kes 2: Pengguna sudah masuk skrin penuh melalui kekunci F11 pelayar
      if (isF11Fullscreen()) {
        showToast('Mod F11 aktif — tekan kekunci F11 pada papan kekunci untuk keluar.');
        return;
      }

      // Kes 3: Masuk ke mod skrin penuh (cuba documentElement dahulu, kemudian body)
      const rootEl = document.documentElement;
      const bodyEl = document.body;

      try {
        const result = requestElementFullscreen(rootEl);

        if (result && typeof result.then === 'function') {
          result.catch(() => {
            try {
              const fallbackRes = requestElementFullscreen(bodyEl);
              if (fallbackRes && typeof fallbackRes.catch === 'function') {
                fallbackRes.catch(() => {
                  showToast('Pelayar menyekat skrin penuh automatik. Tekan F11 atau buka pautan GitHub di tab baharu.');
                });
              }
            } catch (fallbackErr) {
              showToast('Pelayar menyekat skrin penuh automatik. Tekan F11 pada papan kekunci.');
            }
          });
        } else if (result === null) {
          // Pelayar tidak menyokong Fullscreen API (contoh: iPhone Safari)
          showToast('Peranti ini tidak menyokong skrin penuh automatik. Gunakan pelayar Chrome/Edge atau tekan F11.');
        }
      } catch (err) {
        showToast('Gagal mengaktifkan skrin penuh. Sila tekan F11 pada papan kekunci.');
      }
    }

    if (btnFullscreen) {
      btnFullscreen.addEventListener('click', toggleFullscreen);
    }

    ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange'].forEach((evt) => {
      document.addEventListener(evt, updateFullscreenUI);
    });
    window.addEventListener('resize', updateFullscreenUI, { passive: true });
    updateFullscreenUI();

    // ----------------------------------------------------------------------
    // 2. AUTO-HIDE HUD APABILA LAMAN STATIK (2.5 SAAT)
    // ----------------------------------------------------------------------
    let idleTimer = null;
    let isHoveringHud = false;
    const IDLE_DELAY_MS = 2500;

    function showHudAndResetTimer() {
      if (!hud) return;
      hud.classList.remove('is-idle');
      clearTimeout(idleTimer);

      if (!isHoveringHud) {
        idleTimer = setTimeout(() => {
          hud.classList.add('is-idle');
        }, IDLE_DELAY_MS);
      }
    }

    if (hud) {
      hud.addEventListener('mouseenter', () => {
        isHoveringHud = true;
        hud.classList.remove('is-idle');
        clearTimeout(idleTimer);
      });

      hud.addEventListener('mouseleave', () => {
        isHoveringHud = false;
        showHudAndResetTimer();
      });

      ['mousemove', 'scroll', 'wheel', 'keydown', 'touchstart'].forEach((evt) => {
        window.addEventListener(evt, showHudAndResetTimer, { passive: true });
      });

      showHudAndResetTimer();
    }

    // ----------------------------------------------------------------------
    // 3. ENJIN SKROL & HENTIAN PINTAR (SEMUA 8 SEKSYEN + 2 FASA LOKASI)
    // ----------------------------------------------------------------------
    function smoothScrollTo(targetY) {
      const safeY = Math.max(0, Math.round(targetY));
      const lenis = window.LIApp.lenis;

      if (lenis && typeof lenis.scrollTo === 'function') {
        lenis.scrollTo(safeY, {
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
        return;
      }

      window.scrollTo({ top: safeY, behavior: 'smooth' });
    }

    function getSectionStartY(sectionEl) {
      if (!sectionEl) return 0;
      if (sectionEl.id === 'hero') return 0;

      if (typeof ScrollTrigger !== 'undefined') {
        const pinnedST = ScrollTrigger.getAll().find((t) => t.trigger === sectionEl && t.pin);
        if (pinnedST) return pinnedST.start;
      }

      return sectionEl.getBoundingClientRect().top + window.scrollY;
    }

    function getNavStops() {
      const stops = [];

      sections.forEach((sec, idx) => {
        if (sec.id === 'lokasi' && typeof ScrollTrigger !== 'undefined') {
          const lokasiST = ScrollTrigger.getAll().find((t) => t.trigger === sec && t.pin);
          if (lokasiST) {
            const span = lokasiST.end - lokasiST.start;
            stops.push({ y: Math.round(lokasiST.start + span * 0.34), sectionIdx: idx });
            stops.push({ y: Math.round(lokasiST.start + span * 0.88), sectionIdx: idx });
            return;
          }
        }
        stops.push({ y: Math.round(getSectionStartY(sec)), sectionIdx: idx });
      });

      return stops.sort((a, b) => a.y - b.y);
    }

    function navigateByStep(direction) {
      const stops = getNavStops();
      if (!stops.length) return;

      const now = Date.now();
      const currentY = window.scrollY;
      const tolerance = 45;
      let targetStopIdx;

      if (now - lastNavTimestamp < 650) {
        targetStopIdx = Math.max(0, Math.min(stops.length - 1, lastStopIndex + direction));
      } else if (direction > 0) {
        targetStopIdx = stops.findIndex((s) => s.y > currentY + tolerance);
        if (targetStopIdx === -1) targetStopIdx = stops.length - 1;
      } else {
        targetStopIdx = -1;
        for (let i = stops.length - 1; i >= 0; i--) {
          if (stops[i].y < currentY - tolerance) {
            targetStopIdx = i;
            break;
          }
        }
        if (targetStopIdx === -1) targetStopIdx = 0;
      }

      lastStopIndex = targetStopIdx;
      lastNavTimestamp = now;
      smoothScrollTo(stops[targetStopIdx].y);
    }

    function jumpToSection(idx) {
      const clamped = Math.max(0, Math.min(sections.length - 1, idx));
      const targetEl = sections[clamped];
      if (!targetEl) return;

      smoothScrollTo(getSectionStartY(targetEl));
    }

    // ----------------------------------------------------------------------
    // 4. KEMAS KINI HUD & BAR KEMAJUAN EMAS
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
        if (isMatch) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function syncActiveSectionByScroll() {
      const scrollMid = window.scrollY + window.innerHeight * 0.42;
      let foundIdx = 0;

      for (let i = 0; i < sections.length; i++) {
        const startY = getSectionStartY(sections[i]);
        if (scrollMid >= startY) {
          foundIdx = i;
        }
      }

      if (foundIdx !== activeSectionIndex) {
        setActiveSection(foundIdx);
      }
    }

    let rafPending = false;
    function updateOnScroll() {
      rafPending = false;

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      syncActiveSectionByScroll();
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    setActiveSection(0);
    updateOnScroll();

    // ----------------------------------------------------------------------
    // 5. MENU NAVIGASI PANTAS (QUICK-JUMP DRAWER) & BUTANG HUD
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
        }, 120);
      });
    });

    if (btnBackTop) btnBackTop.addEventListener('click', () => smoothScrollTo(0));
    if (logoHomeLink) {
      logoHomeLink.addEventListener('click', (e) => {
        e.preventDefault();
        smoothScrollTo(0);
      });
    }

    if (btnHudUp) btnHudUp.addEventListener('click', () => navigateByStep(-1));
    if (btnHudDown) btnHudDown.addEventListener('click', () => navigateByStep(1));
    if (btnHudLeft) btnHudLeft.addEventListener('click', () => window.LIApp.slider && window.LIApp.slider.prev());
    if (btnHudRight) btnHudRight.addEventListener('click', () => window.LIApp.slider && window.LIApp.slider.next());

    // ----------------------------------------------------------------------
    // 6. KAWALAN PAPAN KEKUNCI PEMBENTANG (↑ ↓ ← →, PgUp/PgDn, 1–8, F, M)
    // ----------------------------------------------------------------------
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (lightboxModal && lightboxModal.classList.contains('is-open')) return;

      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleDrawer();
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen(e);
        return;
      }

      if (drawer && drawer.classList.contains('is-open')) return;

      const currentSec = sections[activeSectionIndex];
      const isAktivitiActive = currentSec && currentSec.id === 'aktiviti';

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

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        navigateByStep(1);
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        navigateByStep(-1);
        return;
      }

      if (/^[1-8]$/.test(e.key)) {
        e.preventDefault();
        jumpToSection(Number(e.key) - 1);
      }
    });

    window.LIApp.presenter = {
      jumpToSection,
      navigateByStep,
      toggleFullscreen,
      openDrawer,
      closeDrawer
    };
  });
})();
