* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: #050A14 !important;
  background-image:
    radial-gradient(circle at 15% 10%, rgba(56, 189, 248, 0.22) 0%, transparent 42%),
    radial-gradient(circle at 85% 22%, rgba(37, 99, 235, 0.24) 0%, transparent 45%),
    radial-gradient(circle at 50% 65%, rgba(14, 165, 233, 0.14) 0%, transparent 50%),
    radial-gradient(circle at 85% 90%, rgba(52, 211, 153, 0.12) 0%, transparent 40%) !important;
  background-attachment: fixed;
  color: #F8FAFC !important;
  line-height: 1.5;
  overflow-x: hidden;
  position: relative;
}

/* Lapisan cahaya cair mengambang di background */
body::before,
body::after {
  content: "";
  position: fixed;
  border-radius: 50%;
  filter: blur(95px);
  pointer-events: none;
  z-index: -1;
  animation: liquidFloat 14s ease-in-out infinite alternate;
}

body::before {
  width: 340px;
  height: 340px;
  top: 8%;
  left: -80px;
  background: rgba(56, 189, 248, 0.16);
}

body::after {
  width: 380px;
  height: 380px;
  bottom: 10%;
  right: -90px;
  background: rgba(59, 130, 246, 0.18);
  animation-delay: -7s;
}

@keyframes liquidFloat {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(35px, -25px) scale(1.08); }
  100% { transform: translate(-20px, 30px) scale(0.95); }
}

h1, h2, h3, header a.group span.text-xl {
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  letter-spacing: -0.02em;
}

a {
  color: inherit;
  text-decoration: none;
}

button, input {
  font-family: inherit;
}

/* Kunci ukuran Logo SVG */
header svg, footer svg {
  width: 34px !important;
  height: 34px !important;
  max-width: 34px !important;
  max-height: 34px !important;
  flex-shrink: 0;
  display: block;
}

/* ================= HEADER / NAVBAR LIQUID GLASS ================= */
header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(180deg, rgba(16, 28, 52, 0.65) 0%, rgba(9, 16, 32, 0.48) 100%) !important;
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.14) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    0 10px 30px rgba(0, 0, 0, 0.35);
}

header > div {
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 14px;
  min-height: 62px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

header a.group {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex-shrink: 1;
}

header a.group > div:last-child {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

header a.group span.text-xl {
  font-size: 16px;
  font-weight: 800;
  white-space: nowrap;
}

header a.group span.uppercase {
  font-size: 9px;
  color: #94A3B8;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

header nav {
  display: none;
}

@media (min-width: 768px) {
  header nav {
    display: flex;
    gap: 24px;
    font-size: 14px;
    color: #CBD5E1;
  }
  header a.group span.text-xl {
    font-size: 20px;
  }
}

header > div > div:last-child {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

header > div > div:last-child button {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #F1F5F9;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 4px 14px rgba(0, 0, 0, 0.25);
  border-radius: 12px;
  padding: 8px 11px;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

header > div > div:last-child button span.hidden {
  display: none;
}

header .btn-primary {
  padding: 8px 13px;
  font-size: 12px;
  border-radius: 12px;
  white-space: nowrap;
}

/* ================= HERO & TRUST BADGES ================= */
section, main, footer > div {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 16px;
  padding-right: 16px;
}

section:first-of-type {
  padding-top: 24px;
  padding-bottom: 16px;
  text-align: center;
}

section:first-of-type .inline-flex {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(14, 165, 233, 0.06));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(125, 211, 252, 0.35);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 6px 20px rgba(14, 165, 233, 0.15);
  color: #7DD3FC;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 14px;
}

section:first-of-type h1 {
  font-size: 26px;
  font-weight: 800;
  line-height: 1.25;
  margin-bottom: 12px;
}

@media (min-width: 768px) {
  section:first-of-type h1 {
    font-size: 42px;
  }
}

section:first-of-type p {
  font-size: 13px;
  color: #CBD5E1;
  max-width: 640px;
  margin: 0 auto;
}

section:first-of-type .grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 20px;
  text-align: left;
}

@media (min-width: 768px) {
  section:first-of-type .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

section:first-of-type .grid .glass-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  margin-bottom: 0;
}

section:first-of-type .grid .glass-card span.text-xl {
  font-size: 20px;
  flex-shrink: 0;
}

section:first-of-type .grid .glass-card p:first-child {
  font-size: 12px;
  font-weight: 700;
  color: #FFFFFF;
  margin: 0;
}

section:first-of-type .grid .glass-card p:last-child {
  font-size: 10px;
  color: #94A3B8;
  margin: 0;
}

/* ================= FLASH SALE BANNER LIQUID GLASS ================= */
#promo {
  padding-top: 8px;
  padding-bottom: 20px;
}

#promo > div {
  background: linear-gradient(135deg, rgba(30, 64, 175, 0.35) 0%, rgba(14, 165, 233, 0.2) 50%, rgba(15, 23, 42, 0.55) 100%) !important;
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  border: 1px solid rgba(125, 211, 252, 0.35) !important;
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.35),
    inset 0 -1px 0 rgba(56, 189, 248, 0.15),
    0 14px 34px rgba(2, 132, 199, 0.2);
  border-radius: 20px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 768px) {
  #promo > div {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

#promo > div > div:first-child {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

#promo h2 {
  font-size: 14px;
  font-weight: 700;
  margin: 4px 0;
}

#promo p {
  font-size: 11px;
  color: #E2E8F0;
}

#promo button {
  background: linear-gradient(135deg, rgba(125, 211, 252, 0.95) 0%, rgba(14, 165, 233, 0.9) 100%);
  color: #050A14;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.7), 0 8px 20px rgba(56, 189, 248, 0.35);
  border-radius: 12px;
  padding: 11px 16px;
  font-weight: 800;
  font-size: 13px;
  width: 100%;
}

@media (min-width: 768px) {
  #promo button {
    width: auto;
  }
}

/* ================= KARTU LIQUID GLASS & TOMBOL ================= */
.glass-card {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.09) 0%, rgba(15, 23, 42, 0.48) 55%, rgba(255, 255, 255, 0.03) 100%) !important;
  backdrop-filter: blur(22px) saturate(165%);
  -webkit-backdrop-filter: blur(22px) saturate(165%);
  border: 1px solid rgba(255, 255, 255, 0.16) !important;
  border-top-color: rgba(255, 255, 255, 0.32) !important;
  border-left-color: rgba(255, 255, 255, 0.24) !important;
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.25),
    inset 0 -1px 1px rgba(0, 0, 0, 0.25),
    0 12px 32px rgba(2, 6, 23, 0.55);
  border-radius: 20px;
  padding: 16px;
  margin-bottom: 16px;
}

.gradient-text {
  background: linear-gradient(135deg, #93C5FD 0%, #38BDF8 45%, #A5F3FC 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.btn-primary {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.9) 0%, rgba(14, 165, 233, 0.88) 50%, rgba(56, 189, 248, 0.95) 100%) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #ffffff !important;
  border: 1px solid rgba(255, 255, 255, 0.42) !important;
  border-radius: 14px;
  padding: 12px 16px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.55),
    0 8px 24px rgba(14, 165, 233, 0.42);
}

button {
  cursor: pointer;
}

/* ================= TAB KATEGORI LIQUID GLASS ================= */
#order-section > div:first-child {
  display: flex;
  overflow-x: auto;
  gap: 8px;
  padding-bottom: 10px;
  margin-bottom: 14px;
}

.cat-tab {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(15, 23, 42, 0.55)) !important;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: #E2E8F0 !important;
  border: 1px solid rgba(255, 255, 255, 0.18) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 4px 12px rgba(0, 0, 0, 0.25);
  border-radius: 14px;
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  flex-shrink: 0;
}

.cat-tab.active {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(56, 189, 248, 0.88) 100%) !important;
  color: #ffffff !important;
  border: 1px solid rgba(255, 255, 255, 0.45) !important;
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.55),
    0 6px 20px rgba(14, 165, 233, 0.42);
}

/* ================= GRID ORDER & STEP HEADER ================= */
#order-section > .grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 1024px) {
  #order-section > .grid {
    grid-template-columns: 8fr 4fr;
    align-items: start;
  }
}

.glass-card > div:first-child {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.glass-card > div:first-child > div:first-child {
  display: flex;
  align-items: center;
  gap: 10px;
}

.glass-card span.w-7 {
  width: 26px;
  height: 26px;
  border-radius: 9px;
  background: linear-gradient(135deg, #2563EB, #38BDF8);
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 4px 12px rgba(56, 189, 248, 0.35);
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.glass-card h3 {
  font-size: 15px;
  font-weight: 700;
}

/* Grid Provider, Nominal & Pembayaran */
#provider-grid, #nominal-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

#payment-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

@media (min-width: 768px) {
  #provider-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  #nominal-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  #payment-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.item-card {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(15, 23, 42, 0.45) 100%) !important;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.15) !important;
  border-top-color: rgba(255, 255, 255, 0.28) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 6px 18px rgba(0, 0, 0, 0.28);
  border-radius: 15px;
  padding: 12px;
  cursor: pointer;
}

.item-card.selected {
  border: 1px solid rgba(125, 211, 252, 0.75) !important;
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.28) 0%, rgba(37, 99, 235, 0.2) 100%) !important;
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.45),
    0 0 0 1px rgba(56, 189, 248, 0.5),
    0 8px 22px rgba(14, 165, 233, 0.28);
}

.payment-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.payment-item > div {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Input Form Liquid Glass */
#target-inputs {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

@media (min-width: 640px) {
  #target-inputs {
    grid-template-columns: repeat(2, 1fr);
  }
  #target-inputs .sm\:col-span-2 {
    grid-column: span 2;
  }
}

input[type="text"], input[type="tel"] {
  width: 100%;
  background: rgba(8, 14, 28, 0.55) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.16) !important;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.35);
  color: #F8FAFC;
  padding: 10px 12px;
  border-radius: 12px;
  font-size: 13px;
  margin-top: 4px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus {
  outline: none;
  border-color: rgba(125, 211, 252, 0.7) !important;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.35), 0 0 0 3px rgba(56, 189, 248, 0.22);
}

/* Ringkasan Pesanan & Promo */
.space-y-3 > div, .space-y-2 > div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 13px;
}

#promo-input + button {
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(30, 41, 59, 0.6));
  backdrop-filter: blur(12px);
  color: #7DD3FC;
  border: 1px solid rgba(125, 211, 252, 0.32);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
  border-radius: 12px;
  padding: 0 14px;
  font-weight: 700;
  font-size: 12px;
  margin-top: 4px;
  flex-shrink: 0;
}

.flex.gap-2 {
  display: flex;
  gap: 8px;
}

.w-full {
  width: 100%;
}

/* Utilitas & Modal Liquid Glass */
.hidden {
  display: none !important;
}

.text-sky-400 { color: #38BDF8; }
.text-emerald-400 { color: #34D399; }
.text-rose-400 { color: #FB7185; }
.text-amber-300, .text-amber-400 { color: #FBBF24; }
.text-slate-400 { color: #94A3B8; }
.text-white { color: #FFFFFF; }

.fixed {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(3, 7, 18, 0.72) !important;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.fixed > .glass-card {
  width: 100%;
  max-width: 420px;
  position: relative;
  background: linear-gradient(145deg, rgba(30, 41, 59, 0.68) 0%, rgba(10, 17, 32, 0.78) 100%) !important;
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.25) !important;
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.38),
    0 24px 60px rgba(0, 0, 0, 0.65);
}

/* FAQ & Footer */
#faq h2 {
  font-size: 20px;
  font-weight: 800;
  text-align: center;
  margin-bottom: 14px;
}

details summary {
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

details p {
  font-size: 12px;
  color: #CBD5E1;
  margin-top: 8px;
}

footer {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(5, 10, 20, 0.75);
  backdrop-filter: blur(18px);
  padding: 24px 0;
  margin-top: 32px;
  font-size: 12px;
  color: #94A3B8;
  text-align: center;
}

footer > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

/* ================= EFEK KLIK LIQUID SPRING & RIPPLE ================= */
button,
a,
.item-card,
.cat-tab,
details summary {
  position: relative;
  overflow: hidden;
  transition:
    transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.24s ease,
    border-color 0.24s ease,
    background 0.24s ease;
  user-select: none;
}

/* Kilau kaca saat hover di desktop */
button:hover,
.btn-primary:hover,
.item-card:hover,
.cat-tab:hover {
  transform: translateY(-2px);
  border-color: rgba(125, 211, 252, 0.55) !important;
}

/* Efek membal masuk saat ditekan (klik / tap) */
button:active,
a:active,
.item-card:active,
.cat-tab:active,
details summary:active {
  transform: scale(0.95) !important;
  box-shadow:
    inset 0 2px 8px rgba(0, 0, 0, 0.35),
    0 0 18px rgba(56, 189, 248, 0.4) !important;
}

/* Gelombang riak cairan (Liquid Ripple) saat diklik */
.liquid-ripple {
  position: absolute;
  border-radius: 50%;
  transform: scale(0);
  pointer-events: none;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.55) 0%,
    rgba(125, 211, 252, 0.35) 45%,
    rgba(56, 189, 248, 0) 75%
  );
  animation: liquidRippleAnim 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  z-index: 5;
}

@keyframes liquidRippleAnim {
  0% {
    transform: scale(0);
    opacity: 0.9;
  }
  100% {
    transform: scale(2.8);
    opacity: 0;
  }
}
