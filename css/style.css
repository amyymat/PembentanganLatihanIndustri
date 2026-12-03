/* ==========================================================================
   SISTEM REKA BENTUK: LAPORAN AKHIR LATIHAN INDUSTRI (JHEAINS TUARAN)
   Tema Utama: Deep Obsidian + Royal Emerald + Warm Gold + Light Editorial
   ========================================================================== */

:root {
  /* Warna Utama (Mod Gelap Default) */
  --bg-page: #090A0F;
  --bg-surface: rgba(18, 22, 31, 0.72);
  --bg-surface-strong: rgba(20, 26, 36, 0.92);
  --text-primary: #F4F5F7;
  --text-secondary: #A6B0C2;
  --border-subtle: rgba(255, 255, 255, 0.10);

  /* Warna Aksen Institusi */
  --emerald-deep: #0F766E;
  --emerald-bright: #10B981;
  --gold-main: #D4AF37;
  --gold-soft: #F3D98B;

  /* Warna Mod Cerah (Seksyen 4 & 5) */
  --light-bg: #F6F7F5;
  --light-surface: #FFFFFF;
  --light-text: #111827;
  --light-muted: #4B5563;
  --light-border: rgba(15, 23, 42, 0.12);

  /* Tipografi & Ruang */
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-serif: 'Playfair Display', Georgia, serif;
  --container-max: 1320px;
  --header-height: 76px;
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --transition-fast: 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  --transition-smooth: 0.6s cubic-bezier(0.22, 1, 0.36, 1);

  /* Lapisan Z-Index */
  --z-ambient: 5;
  --z-morph-logo: 40;
  --z-header: 60;
  --z-hud: 65;
  --z-progress: 70;
  --z-drawer: 80;
  --z-lightbox: 100;
}

/* Reset Asas */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  scroll-behavior: auto; /* Dikawal oleh Lenis */
  background-color: var(--bg-page);
}

body {
  font-family: var(--font-sans);
  background-color: var(--bg-page);
  color: var(--text-primary);
  line-height: 1.65;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  transition: background-color 0.6s ease, color 0.6s ease;
}

/* Tema Cerah (Diaktifkan oleh GSAP ScrollTrigger pada Seksyen 4 & 5) */
body.theme-light {
  --bg-page: var(--light-bg);
  --bg-surface: var(--light-surface);
  --text-primary: var(--light-text);
  --text-secondary: var(--light-muted);
  --border-subtle: var(--light-border);
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
  color: inherit;
}

/* Utiliti Kontena & Tipografi */
.container {
  width: min(92%, var(--container-max));
  margin-inline: auto;
}

.section {
  position: relative;
  min-height: 100vh;
  padding-block: calc(var(--header-height) + 3.2rem) 5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.eyebrow {
  display: inline-block;
  font-size: clamp(0.72rem, 0.9vw, 0.85rem);
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--gold-main);
  margin-bottom: 0.75rem;
}

.section-title {
  font-size: clamp(2rem, 4.2vw, 3.6rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.section-subtitle {
  margin-top: 1rem;
  max-width: 66ch;
  font-size: clamp(0.95rem, 1.15vw, 1.08rem);
  color: var(--text-secondary);
}

.section-head-center {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 3rem;
}

.serif-italic {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 500;
}

.text-gradient-gold {
  background: linear-gradient(120deg, var(--gold-soft) 0%, var(--gold-main) 55%, #B88B1D 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Kad Glassmorphism */
.glass-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.pill-gold,
.pill-emerald {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.pill-gold {
  background: rgba(212, 175, 55, 0.14);
  color: var(--gold-soft);
  border: 1px solid rgba(212, 175, 55, 0.35);
}

.pill-emerald {
  background: rgba(16, 185, 129, 0.14);
  color: #6EE7B7;
  border: 1px solid rgba(16, 185, 129, 0.35);
}

/* ==========================================================================
   AMBIENT GLOW & BAR KEMAJUAN SKROL
   ========================================================================== */
.ambient-frame {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: var(--z-ambient);
  box-shadow: inset 0 0 90px rgba(15, 118, 110, 0.18), inset 0 0 2px rgba(212, 175, 55, 0.28);
  transition: opacity 0.6s ease;
}

body.theme-light .ambient-frame {
  opacity: 0.2;
}

.scroll-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: rgba(255, 255, 255, 0.06);
  z-index: var(--z-progress);
}

.scroll-progress-bar {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, var(--emerald-bright), var(--gold-main), var(--gold-soft));
  box-shadow: 0 0 12px rgba(212, 175, 55, 0.7);
}

/* ==========================================================================
   HEADER TETAP ATAS-KIRI (LOGO JHEAINS + UMS + JATA SABAH)
   ========================================================================== */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--header-height);
  padding-inline: clamp(1rem, 3vw, 2.5rem);
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: var(--z-header);
  background: linear-gradient(180deg, rgba(9, 10, 15, 0.85) 0%, rgba(9, 10, 15, 0) 100%);
  transition: background 0.4s ease;
}

body.theme-light .site-header {
  background: linear-gradient(180deg, rgba(246, 247, 245, 0.92) 0%, rgba(246, 247, 245, 0) 100%);
}

.brand-logos {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  background: rgba(15, 19, 28, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

body.theme-light .brand-logos {
  background: rgba(255, 255, 255, 0.85);
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
}

.logo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-width: 36px;
}

.logo-badge img {
  height: 100%;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35));
}

.logo-divider {
  width: 1px;
  height: 22px;
  background: rgba(212, 175, 55, 0.4);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-tag {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--text-secondary);
  display: none;
}

@media (min-width: 900px) {
  .header-tag {
    display: inline-block;
  }
}

.nav-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: rgba(15, 19, 28, 0.72);
  border: 1px solid rgba(212, 175, 55, 0.35);
  color: var(--text-primary);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  backdrop-filter: blur(12px);
  transition: var(--transition-fast);
}

body.theme-light .nav-toggle-btn {
  background: rgba(255, 255, 255, 0.9);
  color: var(--light-text);
}

.nav-toggle-btn:hover {
  border-color: var(--gold-main);
  transform: translateY(-1px);
}

.nav-toggle-icon {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 16px;
}

.nav-toggle-icon span {
  display: block;
  height: 1.5px;
  width: 100%;
  background: var(--gold-main);
}

/* ==========================================================================
   QUICK-JUMP PRESENTER DRAWER
   ========================================================================== */
.quick-nav-drawer {
  position: fixed;
  inset: 0;
  background: rgba(5, 7, 11, 0.72);
  backdrop-filter: blur(12px);
  z-index: var(--z-drawer);
  display: flex;
  justify-content: flex-end;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
}

.quick-nav-drawer.is-open {
  opacity: 1;
  pointer-events: auto;
}

.quick-nav-inner {
  width: min(100%, 420px);
  height: 100%;
  background: #0D1119;
  color: #F4F5F7;
  border-left: 1px solid rgba(212, 175, 55, 0.25);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform: translateX(100%);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.quick-nav-drawer.is-open .quick-nav-inner {
  transform: translateX(0);
}

.quick-nav-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding-bottom: 1rem;
}

.icon-close-btn {
  font-size: 1.8rem;
  line-height: 1;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
  color: #F4F5F7;
  transition: var(--transition-fast);
}

.icon-close-btn:hover {
  background: var(--gold-main);
  color: #090A0F;
}

.quick-nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  margin-block: 1.5rem;
}

.quick-nav-list a {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.78rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 0.96rem;
  font-weight: 500;
  color: #CBD5E1;
  border: 1px solid transparent;
  transition: var(--transition-fast);
}

.quick-nav-list a:hover,
.quick-nav-list a.is-current {
  background: rgba(16, 185, 129, 0.14);
  border-color: rgba(16, 185, 129, 0.35);
  color: #FFFFFF;
}

.qn-num {
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--gold-main);
  font-variant-numeric: tabular-nums;
}

.quick-nav-hint {
  font-size: 0.78rem;
  color: #94A3B8;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 1rem;
}

kbd {
  display: inline-block;
  padding: 0.1rem 0.4rem;
  border-radius: 5px;
  font-size: 0.72rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: var(--gold-soft);
}

/* ==========================================================================
   LAPISAN MORPH LOGO JHEAINS (DIKAWAL GSAP FLIP / SCROLLTRIGGER)
   ========================================================================== */
.morph-logo-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: var(--z-morph-logo);
}

.morph-logo-element {
  position: absolute;
  top: 20px;
  left: 38px;
  width: 36px;
  height: 36px;
  opacity: 0;
  will-change: transform, opacity;
  filter: drop-shadow(0 0 28px rgba(212, 175, 55, 0.42));
}

.morph-logo-element img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* ==========================================================================
   SEKSYEN 01: MUKA UTAMA (#hero)
   ========================================================================== */
.section-hero {
  background:
    radial-gradient(circle at 18% 22%, rgba(15, 118, 110, 0.22) 0%, transparent 45%),
    radial-gradient(circle at 82% 72%, rgba(212, 175, 55, 0.12) 0%, transparent 42%);
}

.hero-container {
  display: flex;
  flex-direction: column;
  gap: clamp(1.25rem, 2.2vh, 2rem);
}

.hero-intro {
  max-width: 920px;
}

.hero-title {
  font-size: clamp(2rem, 4vw, 3.55rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

.hero-split-grid {
  display: grid;
  grid-template-columns: minmax(260px, 0.82fr) 1.55fr;
  gap: clamp(1rem, 2vw, 1.75rem);
  align-items: stretch;
}

.hero-media-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: linear-gradient(145deg, #101926 0%, #0A1318 100%);
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.45);
}

.media-frame {
  position: relative;
  width: 100%;
  height: clamp(270px, 42vh, 430px);
  overflow: hidden;
}

.media-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.hero-media-card:hover .media-frame img {
  transform: scale(1.03);
}

.media-overlay-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(9, 10, 15, 0.05) 45%, rgba(9, 10, 15, 0.85) 100%);
  pointer-events: none;
}

.media-badge {
  position: absolute;
  left: 1.15rem;
  bottom: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.42rem 0.9rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #F8FAFC;
  background: rgba(9, 10, 15, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--emerald-bright);
  box-shadow: 0 0 10px var(--emerald-bright);
}

.hero-meta-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.meta-card {
  padding: 1.05rem 1.25rem;
  border-radius: var(--radius-sm);
  transition: border-color var(--transition-fast), transform var(--transition-fast);
}

.meta-card:hover {
  border-color: rgba(212, 175, 55, 0.45);
  transform: translateY(-2px);
}

.meta-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold-main);
  margin-bottom: 0.35rem;
}

.meta-value {
  font-size: clamp(0.9rem, 1.05vw, 1.02rem);
  font-weight: 600;
  color: #FFFFFF;
  line-height: 1.35;
}

.meta-mono {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.06em;
  color: #6EE7B7;
}

.scroll-cue {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.scroll-line {
  width: 64px;
  height: 1px;
  background: linear-gradient(90deg, var(--gold-main), transparent);
}

/* ==========================================================================
   SEKSYEN 02: LOKASI & PETA SABAH (#lokasi)
   ========================================================================== */
.section-lokasi {
  padding-block: 0;
  min-height: 100vh;
  overflow: hidden;
  background: radial-gradient(circle at 50% 50%, rgba(15, 118, 110, 0.16) 0%, transparent 62%);
}

.lokasi-stage {
  position: relative;
  width: 100%;
  min-height: 100vh;
  padding-top: calc(var(--header-height) + 1.5rem);
  padding-bottom: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.lokasi-header {
  text-align: center;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 4;
}

.lokasi-logo-slot {
  position: absolute;
  top: 54%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 240px;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 3;
}

.concentric-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(212, 175, 55, 0.28);
  opacity: 0;
}

.ring-1 { width: 210px; height: 210px; }
.ring-2 { width: 310px; height: 310px; border-style: dashed; border-color: rgba(16, 185, 129, 0.28); }
.ring-3 { width: 420px; height: 420px; border-color: rgba(212, 175, 55, 0.14); }

.lokasi-logo-caption {
  position: absolute;
  bottom: -48px;
  white-space: nowrap;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--gold-soft);
  opacity: 0;
}

.sabah-map-wrap {
  width: min(92%, var(--container-max));
  margin-inline: auto;
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 2rem;
  align-items: center;
  position: relative;
  z-index: 5;
}

.map-canvas {
  position: relative;
  padding: 1.25rem;
  border-radius: var(--radius-lg);
  background: rgba(12, 17, 26, 0.65);
  border: 1px solid rgba(16, 185, 129, 0.22);
  backdrop-filter: blur(12px);
}

#sabah-svg {
  width: 100%;
  height: auto;
  max-height: 58vh;
  display: block;
}

.map-city-label {
  fill: #94A3B8;
  font-size: 11px;
  font-weight: 500;
  font-family: var(--font-sans);
}

.map-tuaran-label {
  fill: var(--gold-soft);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.14em;
  font-family: var(--font-sans);
}

.radar-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: radarPulse 2.4s ease-out infinite;
}

.pulse-inner {
  animation-delay: 0.5s;
}

@keyframes radarPulse {
  0% { transform: scale(0.75); opacity: 0.95; }
  100% { transform: scale(1.65); opacity: 0; }
}

.lokasi-info-card {
  padding: 2rem;
}

.lokasi-info-card h3 {
  font-size: clamp(1.45rem, 2.2vw, 1.9rem);
  margin-top: 0.9rem;
  margin-bottom: 0.75rem;
}

.lokasi-desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
}

.lokasi-specs {
  display: grid;
  gap: 0.9rem;
  border-top: 1px solid var(--border-subtle);
  padding-top: 1.25rem;
}

.lokasi-specs dt {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--gold-main);
  font-weight: 700;
}

.lokasi-specs dd {
  font-size: 0.98rem;
  font-weight: 600;
  color: #FFFFFF;
}

/* ==========================================================================
   SEKSYEN 03: LATAR BELAKANG JHEAINS (#latar-belakang)
   ========================================================================== */
.section-latar {
  background: radial-gradient(circle at 20% 50%, rgba(15, 118, 110, 0.16) 0%, transparent 50%);
}

.latar-split {
  display: grid;
  grid-template-columns: 0.78fr 1.22fr;
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: start;
}

.latar-left {
  position: sticky;
  top: calc(var(--header-height) + 3rem);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 2.5rem 2rem;
  border-radius: var(--radius-lg);
  background: rgba(15, 22, 32, 0.55);
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.latar-logo-slot {
  position: relative;
  width: 210px;
  height: 210px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.emblem-halo {
  position: absolute;
  inset: -12px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, transparent 68%);
  border: 1px dashed rgba(212, 175, 55, 0.3);
}

.latar-static-logo {
  width: 170px;
  height: 170px;
  object-fit: contain;
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 12px 30px rgba(0, 0, 0, 0.45));
}

.latar-left-caption h3 {
  font-size: 1.45rem;
  margin-bottom: 0.5rem;
}

.latar-left-caption p {
  font-size: 0.92rem;
  color: var(--text-secondary);
}

.latar-lead-card {
  margin-top: 1.5rem;
  padding: 1.75rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-size: 1rem;
  color: #E2E8F0;
}

.timeline-block {
  margin-top: 2.25rem;
}

.timeline-heading {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 1.1rem;
  color: var(--gold-soft);
}

.timeline-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.timeline-card {
  display: grid;
  grid-template-columns: 125px 1fr;
  gap: 1.25rem;
  align-items: center;
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-sm);
}

.timeline-card.timeline-active {
  border-color: rgba(16, 185, 129, 0.48);
  background: rgba(15, 118, 110, 0.16);
}

.timeline-year {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--gold-main);
  letter-spacing: 0.04em;
}

.timeline-content h4 {
  font-size: 1.05rem;
  margin-bottom: 0.25rem;
}

.timeline-content p {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* ==========================================================================
   SEKSYEN 04: STRUKTUR ORGANISASI (TEMA CERAH)
   ========================================================================== */
.section-organisasi {
  color: var(--light-text);
}

.section-organisasi .eyebrow {
  color: var(--emerald-deep);
}

.section-organisasi .section-title {
  color: var(--light-text);
}

.section-organisasi .section-subtitle {
  color: var(--light-muted);
}

.org-frame-wrap {
  max-width: 1060px;
  margin-inline: auto;
}

.org-image-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid rgba(15, 23, 42, 0.12);
  padding: clamp(0.75rem, 2vw, 1.5rem);
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.10);
  cursor: zoom-in;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.org-image-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 34px 80px rgba(15, 118, 110, 0.16);
}

.org-image-card img {
  width: 100%;
  max-height: 64vh;
  object-fit: contain;
  margin-inline: auto;
  border-radius: var(--radius-sm);
  background: #F8FAFC;
}

.org-zoom-overlay {
  position: absolute;
  right: 1.5rem;
  bottom: 1.5rem;
}

.zoom-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.1rem;
  border-radius: 999px;
  background: #0F172A;
  color: #FFFFFF;
  font-size: 0.82rem;
  font-weight: 600;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
}

.org-caption {
  text-align: center;
  margin-top: 1rem;
  font-size: 0.88rem;
  color: var(--light-muted);
}

/* ==========================================================================
   SEKSYEN 05: VISI, MISI, OBJEKTIF & MATLAMAT (TEMA CERAH)
   ========================================================================== */
.section-visi-misi {
  color: var(--light-text);
}

.section-visi-misi .eyebrow {
  color: var(--emerald-deep);
}

.vm-header {
  text-align: center;
  margin-bottom: 3rem;
}

.vm-giant-title {
  font-size: clamp(2.8rem, 7.5vw, 6.2rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.04em;
  color: var(--light-text);
}

.vm-bento-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.vm-card {
  background: #FFFFFF;
  border: 1px solid rgba(15, 23, 42, 0.10);
  border-radius: var(--radius-lg);
  padding: clamp(1.75rem, 3vw, 2.5rem);
  box-shadow: 0 18px 44px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  transition: transform var(--transition-fast), border-color var(--transition-fast);
}

.vm-card:hover {
  transform: translateY(-4px);
  border-color: var(--emerald-deep);
}

.vm-card-visi {
  background: linear-gradient(135deg, #0B3B36 0%, #0F766E 100%);
  color: #FFFFFF;
  border-color: transparent;
}

.vm-card-visi p {
  color: #E2F7F4;
}

.vm-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.vm-num {
  font-size: 0.85rem;
  font-weight: 800;
  color: var(--gold-main);
}

.vm-tag {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  padding: 0.28rem 0.75rem;
  border-radius: 999px;
  background: rgba(15, 118, 110, 0.10);
  color: var(--emerald-deep);
}

.vm-card-visi .vm-tag {
  background: rgba(212, 175, 55, 0.22);
  color: var(--gold-soft);
}

.vm-card h3 {
  font-size: clamp(1.3rem, 2vw, 1.65rem);
  font-weight: 800;
}

.vm-card p {
  font-size: clamp(0.96rem, 1.15vw, 1.08rem);
  line-height: 1.65;
  color: var(--light-muted);
}

/* ==========================================================================
   SEKSYEN 06: AKTIVITI & TUGASAN (COVERFLOW SHOWCASE)
   ========================================================================== */
.section-aktiviti {
  background:
    radial-gradient(circle at 50% 38%, rgba(15, 118, 110, 0.22) 0%, transparent 52%),
    radial-gradient(circle at 80% 85%, rgba(212, 175, 55, 0.10) 0%, transparent 40%);
}

.aktiviti-container {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.aktiviti-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.dynamic-cat-bar {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  flex-wrap: wrap;
}

.cat-counter {
  font-size: clamp(1.1rem, 1.6vw, 1.45rem);
  font-weight: 800;
  color: var(--gold-main);
  font-variant-numeric: tabular-nums;
}

.cat-title-mask {
  overflow: hidden;
}

.cat-title {
  font-size: clamp(1.7rem, 3.3vw, 2.85rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.aktiviti-controls-top {
  display: flex;
  gap: 0.75rem;
}

.slider-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.72rem 1.35rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.05);
  color: #FFFFFF;
  transition: var(--transition-fast);
}

.slider-nav-btn:hover {
  border-color: var(--gold-main);
  transform: translateY(-2px);
}

.slider-nav-primary {
  background: linear-gradient(135deg, var(--emerald-deep), var(--emerald-bright));
  border-color: transparent;
  box-shadow: 0 10px 26px rgba(16, 185, 129, 0.28);
}

.slider-nav-primary:hover {
  filter: brightness(1.08);
}

/* 6 Pil Kategori */
.cat-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.cat-pill {
  padding: 0.48rem 0.95rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.10);
  transition: var(--transition-fast);
}

.cat-pill:hover {
  color: #FFFFFF;
  border-color: rgba(212, 175, 55, 0.45);
}

.cat-pill.is-active {
  background: rgba(212, 175, 55, 0.18);
  border-color: var(--gold-main);
  color: var(--gold-soft);
}

/* Pentas Coverflow 3-Kad */
.slider-stage {
  position: relative;
  display: grid;
  grid-template-columns: 0.62fr 1.55fr 0.62fr;
  gap: clamp(0.9rem, 2vw, 1.75rem);
  align-items: center;
  min-height: clamp(290px, 44vh, 450px);
  perspective: 1200px;
}

.slide-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #101622;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.slide-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slide-side {
  height: clamp(210px, 32vh, 330px);
  opacity: 0.42;
  filter: saturate(0.6) brightness(0.75);
  transform: scale(0.92);
  cursor: pointer;
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.slide-side:hover {
  opacity: 0.7;
  transform: scale(0.96);
}

.slide-center {
  height: clamp(280px, 44vh, 450px);
  border-color: rgba(212, 175, 55, 0.45);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55), 0 0 40px rgba(16, 185, 129, 0.16);
  cursor: zoom-in;
}

.slide-center-glow {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px rgba(212, 175, 55, 0.35);
  pointer-events: none;
}

.slide-zoom-badge {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  padding: 0.35rem 0.78rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  background: rgba(9, 10, 15, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #FFFFFF;
  backdrop-filter: blur(8px);
}

/* Panel Huraian Tugasan */
.task-info-panel {
  padding: 1.45rem 1.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.task-info-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.task-index-mono {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--gold-soft);
  font-variant-numeric: tabular-nums;
}

.task-title {
  font-size: clamp(1.18rem, 1.8vw, 1.5rem);
  font-weight: 700;
  color: #FFFFFF;
}

.task-desc {
  font-size: 0.96rem;
  color: var(--text-secondary);
  max-width: 86ch;
}

.task-dots {
  display: flex;
  gap: 0.45rem;
  margin-top: 0.35rem;
}

.task-dot {
  width: 24px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  transition: var(--transition-fast);
}

.task-dot.is-active {
  width: 44px;
  background: var(--gold-main);
}

/* ==========================================================================
   SEKSYEN 07: CABARAN & SOLUSI (#cabaran)
   ========================================================================== */
.cs-matrix {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.cs-row {
  display: grid;
  grid-template-columns: 1fr auto 1.15fr;
  gap: 1.5rem;
  align-items: center;
  padding: 1.6rem 2rem;
  transition: transform var(--transition-fast), border-color var(--transition-fast);
}

.cs-row:hover {
  transform: translateY(-3px);
  border-color: rgba(212, 175, 55, 0.45);
}

.cs-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  margin-bottom: 0.65rem;
}

.badge-challenge {
  background: rgba(244, 63, 94, 0.14);
  color: #FDA4AF;
  border: 1px solid rgba(244, 63, 94, 0.32);
}

.badge-solution {
  background: rgba(16, 185, 129, 0.14);
  color: #6EE7B7;
  border: 1px solid rgba(16, 185, 129, 0.35);
}

.cs-challenge h3 {
  font-size: clamp(1.05rem, 1.4vw, 1.25rem);
  font-weight: 700;
  line-height: 1.35;
}

.cs-arrow {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid rgba(212, 175, 55, 0.35);
  color: var(--gold-soft);
  font-weight: 700;
}

.cs-solution p {
  font-size: 0.98rem;
  color: #E2E8F0;
}

/* ==========================================================================
   SEKSYEN 08: KESIMPULAN & PENGHARGAAN (#penutup)
   ========================================================================== */
.section-penutup {
  background:
    radial-gradient(circle at 25% 15%, rgba(212, 175, 55, 0.14) 0%, transparent 45%),
    radial-gradient(circle at 80% 85%, rgba(15, 118, 110, 0.22) 0%, transparent 50%);
  padding-bottom: 3rem;
}

.penutup-hero {
  text-align: center;
  margin-bottom: 2.75rem;
}

.penutup-giant-title {
  font-size: clamp(2.5rem, 6vw, 5.2rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.03em;
}

.penutup-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.75rem;
  align-items: start;
}

.penutup-card {
  padding: clamp(1.6rem, 2.8vw, 2.4rem);
}

.penutup-card-gold {
  border-color: rgba(212, 175, 55, 0.28);
}

.penutup-card h3 {
  font-size: clamp(1.3rem, 2vw, 1.65rem);
  margin-top: 0.9rem;
  margin-bottom: 1.1rem;
}

.editorial-prose {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  font-size: 0.95rem;
  line-height: 1.75;
  color: #CBD5E1;
  text-align: justify;
}

.editorial-prose strong {
  color: #FFFFFF;
  font-weight: 600;
}

.site-footer {
  margin-top: 3rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.footer-name {
  font-weight: 700;
  font-size: 0.96rem;
}

.footer-sub {
  font-size: 0.84rem;
  color: var(--text-secondary);
}

.back-top-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.35rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 1px solid rgba(212, 175, 55, 0.45);
  background: rgba(212, 175, 55, 0.10);
  color: var(--gold-soft);
  transition: var(--transition-fast);
}

.back-top-btn:hover {
  background: var(--gold-main);
  color: #090A0F;
}

/* ==========================================================================
   HUD PEMBENTANGAN TETAP (BAWAH-KANAN)
   ========================================================================== */
.presenter-hud {
  position: fixed;
  right: clamp(1rem, 2.5vw, 2rem);
  bottom: clamp(1rem, 2.5vw, 1.75rem);
  z-index: var(--z-hud);
  padding: 0.65rem 1rem;
  border-radius: var(--radius-sm);
  background: rgba(11, 15, 23, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #F4F5F7;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}

body.theme-light .presenter-hud {
  background: rgba(255, 255, 255, 0.90);
  border-color: rgba(15, 23, 42, 0.14);
  color: #0F172A;
}

.hud-row {
  display: flex;
  align-items: baseline;
  gap: 0.4rem;
}

.hud-num {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--gold-main);
  font-variant-numeric: tabular-nums;
}

.hud-sep {
  font-size: 0.76rem;
  opacity: 0.65;
}

.hud-label {
  font-size: 0.78rem;
  font-weight: 600;
  margin-left: 0.35rem;
  padding-left: 0.55rem;
  border-left: 1px solid rgba(212, 175, 55, 0.35);
}

.hud-keys {
  display: flex;
  gap: 0.75rem;
  font-size: 0.68rem;
  opacity: 0.72;
}

/* ==========================================================================
   GLOBAL LIGHTBOX MODAL (ZUM CARTA ORGANISASI & GAMBAR AKTIVITI)
   ========================================================================== */
.lightbox-modal {
  position: fixed;
  inset: 0;
  z-index: var(--z-lightbox);
  display: grid;
  place-items: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.lightbox-modal.is-open {
  opacity: 1;
  pointer-events: auto;
}

.lightbox-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(4, 6, 10, 0.90);
  backdrop-filter: blur(12px);
}

.lightbox-content {
  position: relative;
  z-index: 2;
  width: min(94vw, 1280px);
  height: min(90vh, 860px);
  display: flex;
  flex-direction: column;
  background: #0D1119;
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.lightbox-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #F4F5F7;
}

.lightbox-caption {
  font-size: 0.9rem;
  font-weight: 600;
}

.lightbox-controls {
  display: flex;
  gap: 0.5rem;
}

.lb-btn {
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
  font-weight: 700;
  font-size: 0.85rem;
  transition: var(--transition-fast);
}

.lb-btn:hover {
  background: var(--gold-main);
  color: #090A0F;
}

.lightbox-stage {
  flex: 1;
  overflow: auto;
  display: grid;
  place-items: center;
  padding: 1.5rem;
}

#lightbox-img {
  max-height: 76vh;
  max-width: 100%;
  object-fit: contain;
  border-radius: 8px;
  transform-origin: center center;
  transition: transform 0.25s ease;
}

/* ==========================================================================
   RESPONSIF & PENGOPTIMUMAN PROJEKTOR (1280x720 / 1366x768 / MUDAH ALIH)
   ========================================================================== */
@media (max-height: 780px) and (min-width: 1024px) {
  .section {
    padding-block: calc(var(--header-height) + 1.5rem) 2.5rem;
  }
  .media-frame {
    height: 36vh;
  }
  .slide-center {
    height: 39vh;
  }
  .slide-side {
    height: 28vh;
  }
}

@media (max-width: 1024px) {
  .hero-split-grid,
  .sabah-map-wrap,
  .latar-split,
  .penutup-grid {
    grid-template-columns: 1fr;
  }

  .hero-meta-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .latar-left {
    position: static;
  }

  .slider-stage {
    grid-template-columns: 1fr;
  }

  .slide-side {
    display: none;
  }
}

@media (max-width: 720px) {
  .hero-meta-grid,
  .vm-bento-grid {
    grid-template-columns: 1fr;
  }

  .cs-row {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }

  .cs-arrow {
    transform: rotate(90deg);
  }

  .timeline-card {
    grid-template-columns: 1fr;
    gap: 0.4rem;
  }

  .presenter-hud .hud-keys {
    display: none;
  }
}

/* Aksesibiliti: Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
