/* ==========================================================================
   ENJIN SHOWCASE INTERAKTIF COVERFLOW (SEKSYEN 06: AKTIVITI & TUGASAN)
   - Sokongan 3-Kad (Pratonton Kiri, Fokus Tengah, Pratonton Kanan)
   - Perubahan Label Kategori Automatik apabila melangkah melepasi kategori
   - Pra-muat imej (Preloading), Sokongan Sentuhan (Swipe) & Lightbox Zum
   ========================================================================== */

(function () {
  'use strict';

  window.LIApp = window.LIApp || {};

  document.addEventListener('DOMContentLoaded', () => {
    const categories = window.LI_ACTIVITIES;
    if (!Array.isArray(categories) || !categories.length) {
      console.warn('Data window.LI_ACTIVITIES tidak ditemui. Pastikan js/data.js dimuatkan sebelum js/slider.js.');
      return;
    }

    // Rujukan Elemen DOM
    const elCounter = document.getElementById('cat-counter');
    const elCatTitle = document.getElementById('cat-title');
    const elPillsWrap = document.getElementById('cat-pills');
    const elStage = document.getElementById('slider-stage');
    const elPrevCard = document.getElementById('slide-prev-card');
    const elActiveCard = document.getElementById('slide-active-card');
    const elNextCard = document.getElementById('slide-next-card');
    const elActiveImg = document.getElementById('slide-active-img');
    const elPrevImg = elPrevCard ? elPrevCard.querySelector('img') : null;
    const elNextImg = elNextCard ? elNextCard.querySelector('img') : null;

    const elTaskBadge = document.getElementById('task-badge');
    const elTaskIndex = document.getElementById('task-index');
    const elTaskTitle = document.getElementById('task-title');
    const elTaskDesc = document.getElementById('task-desc');
    const elTaskDots = document.getElementById('task-dots');

    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    if (!elActiveCard || !elActiveImg) return;

    // ----------------------------------------------------------------------
    // 1. BINA SENARAI LINEAR (FLATTENED SLIDES) MERENTASI SEMUA 6 KATEGORI
    // ----------------------------------------------------------------------
    const flatSlides = [];
    const categoryStartIndices = [];

    categories.forEach((cat, catIdx) => {
      categoryStartIndices[catIdx] = flatSlides.length;
      cat.items.forEach((item, itemIdx) => {
        flatSlides.push({
          globalIndex: flatSlides.length,
          catIndex: catIdx,
          catNumber: cat.number,
          catTitle: cat.title,
          itemIndex: itemIdx,
          catTotal: cat.items.length,
          title: item.title,
          desc: item.desc,
          image: item.image
        });
      });
    });

    const totalSlides = flatSlides.length;
    const totalCategories = categories.length;
    let currentIndex = 0;
    let isAnimating = false;

    // ----------------------------------------------------------------------
    // 2. PENJANA SVG SANDARAN (JIKA GAMBAR .WEBP BELUM DIMUAT NAIK)
    // ----------------------------------------------------------------------
    const fallbackCache = new Map();

    function createFallbackSVG(slide) {
      if (fallbackCache.has(slide.globalIndex)) {
        return fallbackCache.get(slide.globalIndex);
      }

      const safeCat = escapeXml(slide.catTitle);
      const safeTitle = escapeXml(slide.title);
      const safePath = escapeXml(slide.image);

      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
          <defs>
            <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#0B191E"/>
              <stop offset="55%" stop-color="#0D2A28"/>
              <stop offset="100%" stop-color="#090A0F"/>
            </linearGradient>
          </defs>
          <rect width="1200" height="750" fill="url(#bg)"/>
          <rect x="36" y="36" width="1128" height="678" rx="24" fill="none" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="10 8"/>
          <text x="600" y="255" text-anchor="middle" fill="#D4AF37" font-family="sans-serif" font-size="24" font-weight="700" letter-spacing="4">${slide.catNumber} / 0${totalCategories} &bull; ${safeCat.toUpperCase()}</text>
          <text x="600" y="345" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="36" font-weight="700">${safeTitle.slice(0, 48)}</text>
          <text x="600" y="425" text-anchor="middle" fill="#6EE7B7" font-family="monospace" font-size="22">Letakkan gambar di: ${safePath}</text>
          <text x="600" y="485" text-anchor="middle" fill="#94A3B8" font-family="sans-serif" font-size="18">Paparan sandaran automatik &mdash; diganti automatik apabila fail gambar wujud</text>
        </svg>
      `.trim();

      const uri = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
      fallbackCache.set(slide.globalIndex, uri);
      return uri;
    }

    function escapeXml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
    }

    function setImageWithFallback(imgEl, slide) {
      if (!imgEl || !slide) return;
      imgEl.dataset.expectedSrc = slide.image;
      imgEl.onerror = function () {
        this.onerror = null;
        this.src = createFallbackSVG(slide);
      };
      imgEl.src = slide.image;
      imgEl.alt = `${slide.catTitle} — ${slide.title}`;
    }

    // Pra-muat gambar sebelum dan selepas bagi mengelakkan kelipan
    function preloadNeighbors(idx) {
      const indices = [
        (idx + 1) % totalSlides,
        (idx + 2) % totalSlides,
        (idx - 1 + totalSlides) % totalSlides
      ];
      indices.forEach((i) => {
        const pre = new Image();
        pre.src = flatSlides[i].image;
      });
    }

    // ----------------------------------------------------------------------
    // 3. JANA 6 PIL KATEGORI SECARA DINAMIK
    // ----------------------------------------------------------------------
    function buildCategoryPills() {
      if (!elPillsWrap) return;
      elPillsWrap.innerHTML = '';

      categories.forEach((cat, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cat-pill' + (idx === 0 ? ' is-active' : '');
        btn.dataset.cat = String(idx);
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        btn.textContent = cat.shortTitle;

        btn.addEventListener('click', () => {
          goToCategory(idx);
        });

        elPillsWrap.appendChild(btn);
      });
    }

    function updateCategoryPills(activeCatIdx) {
      if (!elPillsWrap) return;
      const pills = elPillsWrap.querySelectorAll('.cat-pill');
      pills.forEach((pill, idx) => {
        const active = idx === activeCatIdx;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    // ----------------------------------------------------------------------
    // 4. JANA PENUNJUK TITIK (DOTS) BAGI TUGASAN DALAM KATEGORI SEMASA
    // ----------------------------------------------------------------------
    function renderTaskDots(slide) {
      if (!elTaskDots) return;
      elTaskDots.innerHTML = '';

      const catStart = categoryStartIndices[slide.catIndex];
      for (let i = 0; i < slide.catTotal; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'task-dot' + (i === slide.itemIndex ? ' is-active' : '');
        dot.setAttribute('aria-label', `Tugasan ${i + 1}`);
        dot.addEventListener('click', () => {
          const targetGlobal = catStart + i;
          if (targetGlobal !== currentIndex) {
            goToSlide(targetGlobal, targetGlobal > currentIndex ? 1 : -1);
          }
        });
        elTaskDots.appendChild(dot);
      }
    }

    // ----------------------------------------------------------------------
    // 5. PAPAR KANDUNGAN SLIDE & ANIMASI GSAP
    // ----------------------------------------------------------------------
    function applySlideContent(idx) {
      const slide = flatSlides[idx];
      const prevSlide = flatSlides[(idx - 1 + totalSlides) % totalSlides];
      const nextSlide = flatSlides[(idx + 1) % totalSlides];

      setImageWithFallback(elActiveImg, slide);
      setImageWithFallback(elPrevImg, prevSlide);
      setImageWithFallback(elNextImg, nextSlide);

      if (elCounter) elCounter.textContent = `${slide.catNumber} / 0${totalCategories}`;
      if (elCatTitle) elCatTitle.textContent = slide.catTitle;
      if (elTaskBadge) elTaskBadge.textContent = slide.catTitle;
      if (elTaskIndex) elTaskIndex.textContent = `Tugasan ${slide.itemIndex + 1} daripada ${slide.catTotal}`;
      if (elTaskTitle) elTaskTitle.textContent = slide.title;
      if (elTaskDesc) elTaskDesc.textContent = slide.desc;

      updateCategoryPills(slide.catIndex);
      renderTaskDots(slide);
      preloadNeighbors(idx);
    }

    function goToSlide(targetIdx, direction = 1) {
      const normalizedIdx = ((targetIdx % totalSlides) + totalSlides) % totalSlides;
      if (normalizedIdx === currentIndex || isAnimating) return;

      const prevSlideObj = flatSlides[currentIndex];
      const nextSlideObj = flatSlides[normalizedIdx];
      const categoryChanged = prevSlideObj.catIndex !== nextSlideObj.catIndex;

      // Fallback segera jika GSAP tidak dimuatkan atau Reduced Motion aktif
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (typeof gsap === 'undefined' || reduceMotion) {
        currentIndex = normalizedIdx;
        applySlideContent(currentIndex);
        return;
      }

      isAnimating = true;

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating = false;
        }
      });

      // Fasa Keluar (Kad tengah + teks tugas + label kategori jika bertukar)
      tl.to(elActiveCard, {
        x: direction * -55,
        rotationY: direction * -8,
        scale: 0.92,
        opacity: 0,
        duration: 0.24,
        ease: 'power2.in'
      }, 0);

      tl.to([elPrevCard, elNextCard], {
        opacity: 0.15,
        scale: 0.86,
        duration: 0.2,
        ease: 'power2.in'
      }, 0);

      tl.to([elTaskTitle, elTaskDesc], {
        y: direction * -10,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in'
      }, 0);

      if (categoryChanged && elCatTitle && elCounter) {
        tl.to([elCatTitle, elCounter], {
          yPercent: direction > 0 ? -110 : 110,
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in'
        }, 0);
      }

      // Kemas kini DOM di pertengahan peralihan
      tl.add(() => {
        currentIndex = normalizedIdx;
        applySlideContent(currentIndex);

        gsap.set(elActiveCard, {
          x: direction * 65,
          rotationY: direction * 8,
          scale: 0.92,
          opacity: 0
        });

        gsap.set([elTaskTitle, elTaskDesc], {
          y: direction * 12,
          opacity: 0
        });

        if (categoryChanged && elCatTitle && elCounter) {
          gsap.set([elCatTitle, elCounter], {
            yPercent: direction > 0 ? 110 : -110,
            opacity: 0
          });
        }
      });

      // Fasa Masuk (Sinematik & Fokus)
      tl.to(elActiveCard, {
        x: 0,
        rotationY: 0,
        scale: 1,
        opacity: 1,
        duration: 0.42,
        ease: 'power3.out',
        clearProps: 'transform'
      });

      tl.to([elPrevCard, elNextCard], {
        opacity: 0.42,
        scale: 0.92,
        duration: 0.38,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      }, '<0.05');

      tl.to([elTaskTitle, elTaskDesc], {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 0.34,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      }, '<0.04');

      if (categoryChanged && elCatTitle && elCounter) {
        tl.to([elCatTitle, elCounter], {
          yPercent: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }, '<');
      }
    }

    function next() {
      goToSlide(currentIndex + 1, 1);
    }

    function prev() {
      goToSlide(currentIndex - 1, -1);
    }

    function goToCategory(catIdx) {
      if (catIdx < 0 || catIdx >= totalCategories) return;
      const targetGlobal = categoryStartIndices[catIdx];
      const dir = targetGlobal >= currentIndex ? 1 : -1;
      goToSlide(targetGlobal, dir);
    }

    // ----------------------------------------------------------------------
    // 6. PENDAFTARAN PERISTIWA (KLIK, ZUM LIGHTBOX & SWIPE SENTUHAN)
    // ----------------------------------------------------------------------
    if (btnNext) btnNext.addEventListener('click', next);
    if (btnPrev) btnPrev.addEventListener('click', prev);
    if (elNextCard) elNextCard.addEventListener('click', next);
    if (elPrevCard) elPrevCard.addEventListener('click', prev);

    // Klik kad utama tengah untuk membuka Lightbox skrin penuh
    const openCurrentLightbox = () => {
      const slide = flatSlides[currentIndex];
      if (window.LIApp.openLightbox && slide) {
        const caption = `${slide.catNumber}. ${slide.catTitle} — ${slide.title}`;
        window.LIApp.openLightbox(elActiveImg.src, caption);
      }
    };

    elActiveCard.addEventListener('click', openCurrentLightbox);
    elActiveCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCurrentLightbox();
      }
    });

    // Sokongan gerak jari (Swipe kiri/kanan pada peranti sentuh)
    if (elStage) {
      let touchStartX = 0;
      elStage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      elStage.addEventListener('touchend', (e) => {
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 48) {
          if (deltaX < 0) next();
          else prev();
        }
      }, { passive: true });
    }

    // ----------------------------------------------------------------------
    // 7. INISIALISASI AWAL & EKSPORT API KE presenter.js
    // ----------------------------------------------------------------------
    buildCategoryPills();
    applySlideContent(0);

    window.LIApp.slider = {
      next,
      prev,
      goToCategory,
      goToSlide,
      getCurrent: () => flatSlides[currentIndex]
    };
  });
})();
