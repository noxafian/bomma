/**
 * petals.js — Rose Petal Shower (adapted cleanly for React lifecycle & nested card sections)
 *
 * Three-layer CSS transform architecture:
 *   .rp-pos    — sets horizontal left position & size, no animation
 *   .rp-sway   — rpSway: translateX pendulum
 *   .rp-inner  — rpMotion: translateY + translateZ + rotateX + rotateY + rotateZ in ONE keyframe
 */

let isStarted = false;
let container = null;
let allPetals = [];
let driftTimer = null;
let showerTimers = [];
let startDriftTimer = null;
let stopTimer = null;
let fadeCleanupTimer = null;
let resizeTimer = null;
let currentInterval = null;
let CFG = null;

function isReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/* 6 SVG ROSE PETAL SHAPES — inline data URIs, velvety rose/blush/crimson/champagne palette */
const PETALS = (() => {
  const defs = [
    /* deep rose */
    {
      g: 'p1',
      c0: '#FF9AAF',
      c1: '#E8405A',
      c2: '#9B1A2E',
      s: '#A01828',
      d: 'M30 75C10 60 2 40 5 20 8 5 20 0 30 0 40 0 52 5 55 20 58 40 50 60 30 75Z',
      w: 60,
      h: 80,
    },
    /* blush pink */
    {
      g: 'p2',
      c0: '#FFD6E4',
      c1: '#F07898',
      c2: '#B03060',
      s: '#B03060',
      d: 'M35 72C8 58 0 36 4 16 8 2 20 0 35 0 50 0 62 2 66 16 70 36 62 58 35 72Z',
      w: 70,
      h: 75,
    },
    /* crimson */
    {
      g: 'p3',
      c0: '#FFAABB',
      c1: '#D82848',
      c2: '#7E1220',
      s: '#8E1828',
      d: 'M28 78C6 63 0 43 3 20 6 4 16 0 28 1 40 0 50 4 53 20 56 43 50 63 28 78Z',
      w: 56,
      h: 82,
    },
    /* pale blush */
    {
      g: 'p4',
      c0: '#FFEEF4',
      c1: '#F4A0B8',
      c2: '#C05878',
      s: '#C06080',
      d: 'M32 72C10 59 2 40 5 18 8 3 18 0 32 0 46 0 56 3 59 18 62 40 54 59 32 72Z',
      w: 64,
      h: 76,
    },
    /* velvet dark */
    {
      g: 'p5',
      c0: '#FF8899',
      c1: '#CC2244',
      c2: '#6E0F1E',
      s: '#920020',
      d: 'M29 78C8 63 1 43 4 20 7 4 17 0 29 1 41 0 51 4 54 20 57 43 50 63 29 78Z',
      w: 58,
      h: 82,
    },
    /* warm peach-rose complementing the skin-gold card */
    {
      g: 'p6',
      c0: '#FFF1E8',
      c1: '#F2A99D',
      c2: '#C96D68',
      s: '#B85B57',
      d: 'M32 74C10 60 2 38 5 18 8 4 19 0 32 0 45 0 56 4 59 18 62 38 54 60 32 74Z',
      w: 64,
      h: 78,
    },
  ];

  return defs.map((p) => {
    const mx = p.w / 2;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}">` +
      `<defs><radialGradient id="${p.g}" cx="40%" cy="30%" r="65%">` +
      `<stop offset="0%" stop-color="${p.c0}"/>` +
      `<stop offset="45%" stop-color="${p.c1}"/>` +
      `<stop offset="100%" stop-color="${p.c2}"/>` +
      `</radialGradient></defs>` +
      `<path d="${p.d}" fill="url(#${p.g})"/>` +
      `<path d="M${mx} 5Q${mx - 1} ${Math.round(p.h * 0.5)} ${mx} ${p.h - 5}" stroke="${p.s}" stroke-width="0.9" fill="none" opacity="0.32"/>` +
      `<path d="M${mx} ${Math.round(p.h * 0.35)}Q${Math.round(mx * 0.5)} ${Math.round(p.h * 0.28)} ${Math.round(p.w * 0.1)} ${Math.round(p.h * 0.25)}" stroke="${p.s}" stroke-width="0.5" fill="none" opacity="0.2"/>` +
      `<path d="M${mx} ${Math.round(p.h * 0.35)}Q${Math.round(mx * 1.5)} ${Math.round(p.h * 0.28)} ${Math.round(p.w * 0.9)} ${Math.round(p.h * 0.25)}" stroke="${p.s}" stroke-width="0.5" fill="none" opacity="0.2"/>` +
      `</svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
})();

const PETAL_CONFIG = {
  mobile: {
    showerCount: 24,
    maxLive: 32,
    driftInterval: 780,
    showerStagger: 16,
    showerDur: 4800,
    autostop: 180000,
    minSize: 22,
    maxSize: 40,
  },
  desktop: {
    showerCount: 48,
    maxLive: 72,
    driftInterval: 440,
    showerStagger: 14,
    showerDur: 4800,
    autostop: 180000,
    minSize: 26,
    maxSize: 48,
  },
};

function getConfig() {
  const isMobile =
    window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  return isMobile ? PETAL_CONFIG.mobile : PETAL_CONFIG.desktop;
}

function rnd(a, b) {
  return a + Math.random() * (b - a);
}
function rndI(a, b) {
  return Math.floor(rnd(a, b + 1));
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function f2(n) {
  return n.toFixed(2);
}
function f0(n) {
  return `${Math.round(n)}`;
}

function injectStyles() {
  if (document.getElementById('rp-styles')) return;

  const css = `
#petal-container {
  position: fixed;
  top: -100px;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 45;
  perspective: 920px;
  overflow: hidden;
  opacity: 0;
  transition: opacity 0.7s ease;
}
#petal-container.rp-active {
  opacity: 1;
}
.rp-pos {
  position: absolute;
  top: 0;
  left: var(--rp-left);
  width: var(--rp-sz);
  height: var(--rp-sz);
  will-change: transform;
}
.rp-sway {
  width: 100%;
  height: 100%;
  animation: rpSway var(--rp-sd) ease-in-out var(--rp-sdelay) infinite alternate;
}
@keyframes rpSway {
  0% { transform: translateX(0); }
  100% { transform: translateX(var(--rp-sx)); }
}
.rp-inner {
  width: 100%;
  height: 100%;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  filter: drop-shadow(0 6px 10px rgba(130, 32, 48, 0.16));
  animation: rpMotion var(--rp-fd) linear var(--rp-fdelay) infinite;
}
.rp-inner-far {
  filter: blur(0.45px) drop-shadow(0 4px 8px rgba(130, 32, 48, 0.1));
}
@keyframes rpMotion {
  0% {
    transform:
      translateY(calc(-1 * var(--rp-sz) - 40px))
      translateZ(var(--rp-tz))
      rotateX(0deg)
      rotateY(0deg)
      rotateZ(var(--rp-rz0));
    opacity: 0;
  }
  6% { opacity: var(--rp-op); }
  25% {
    transform:
      translateY(25vh)
      translateZ(var(--rp-tz))
      rotateX(var(--rp-rx1))
      rotateY(var(--rp-ry1))
      rotateZ(calc(var(--rp-rz0) + var(--rp-rzstep)));
  }
  50% {
    transform:
      translateY(50vh)
      translateZ(var(--rp-tz))
      rotateX(var(--rp-rx2))
      rotateY(var(--rp-ry2))
      rotateZ(calc(var(--rp-rz0) + calc(var(--rp-rzstep) * 2)));
  }
  75% {
    transform:
      translateY(75vh)
      translateZ(var(--rp-tz))
      rotateX(var(--rp-rx3))
      rotateY(var(--rp-ry3))
      rotateZ(calc(var(--rp-rz0) + calc(var(--rp-rzstep) * 3)));
  }
  82% { opacity: var(--rp-op); }
  100% {
    transform:
      translateY(112vh)
      translateZ(var(--rp-tz))
      rotateX(var(--rp-rx4))
      rotateY(var(--rp-ry4))
      rotateZ(calc(var(--rp-rz0) + calc(var(--rp-rzstep) * 4)));
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  #petal-container { display: none !important; }
}
`;

  const el = document.createElement('style');
  el.id = 'rp-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

function createPetal(isShower) {
  if (!CFG) CFG = getConfig();

  while (allPetals.length >= CFG.maxLive) {
    const dead = allPetals.shift();
    if (dead && dead.parentNode) dead.parentNode.removeChild(dead);
  }

  const w = window.innerWidth;
  const sz = rndI(CFG.minSize, CFG.maxSize);
  const fd = parseFloat(f2(isShower ? rnd(5.5, 11) : rnd(10.5, 20)));
  const sd = parseFloat(f2(rnd(3.2, 8)));

  const fdelay = isShower ? `${f2(rnd(-fd * 0.85, -0.35))}s` : '0s';
  const sdelay = `${f2(rnd(-sd, 0))}s`;
  const leftPx = f2(rnd(-sz, w));

  const tzNum = rnd(-240, 240);
  const tz = f0(tzNum);
  const rz0 = f0(rnd(0, 360));
  const rzStep = f0(rnd(60, 130) * (Math.random() > 0.5 ? 1 : -1));
  const rx1 = f0(rnd(30, 160));
  const ry1 = f0(rnd(20, 140));
  const rx2 = f0(rnd(100, 260));
  const ry2 = f0(rnd(80, 240));
  const rx3 = f0(rnd(160, 310));
  const ry3 = f0(rnd(140, 300));
  const rx4 = f0(rnd(230, 380));
  const ry4 = f0(rnd(220, 370));
  const sx = f0(rnd(30, 115) * (Math.random() > 0.5 ? 1 : -1));
  const op = f2(tzNum < -110 ? rnd(0.55, 0.76) : rnd(0.74, 0.92));
  const img = pick(PETALS);

  const pos = document.createElement('div');
  pos.className = 'rp-pos';
  pos.style.cssText = `--rp-left:${leftPx}px;--rp-sz:${sz}px;`;

  const sway = document.createElement('div');
  sway.className = 'rp-sway';
  sway.style.cssText = `--rp-sd:${sd}s;--rp-sdelay:${sdelay};--rp-sx:${sx}px;`;

  const inner = document.createElement('div');
  inner.className = tzNum < -120 ? 'rp-inner rp-inner-far' : 'rp-inner';
  inner.style.cssText = [
    `--rp-fd:${fd}s`,
    `--rp-fdelay:${fdelay}`,
    `--rp-tz:${tz}px`,
    `--rp-rz0:${rz0}deg`,
    `--rp-rzstep:${rzStep}deg`,
    `--rp-rx1:${rx1}deg`,
    `--rp-ry1:${ry1}deg`,
    `--rp-rx2:${rx2}deg`,
    `--rp-ry2:${ry2}deg`,
    `--rp-rx3:${rx3}deg`,
    `--rp-ry3:${ry3}deg`,
    `--rp-rx4:${rx4}deg`,
    `--rp-ry4:${ry4}deg`,
    `--rp-op:${op}`,
    `background-image:url("${img}")`,
  ].join(';');

  sway.appendChild(inner);
  pos.appendChild(sway);
  if (container) container.appendChild(pos);
  allPetals.push(pos);
  return pos;
}

/* Scroll-based scene intensity mapped to our invitation card sections */
const SCENES = [
  { selector: '.hero-invite-header', intensity: 1.0 },
  { selector: '.home-showcase-section', intensity: 0.42 },
  { selector: '.family-blessing-section', intensity: 0.28 },
  { selector: '.the-day-section', intensity: 0.16 },
  { selector: '.location-section', intensity: 0.12 },
  { selector: '.closing-section', intensity: 0.68 },
];

function getSceneIntensity() {
  const viewportMid = window.innerHeight * 0.5;
  let best = 1.0;

  for (let i = 0; i < SCENES.length; i += 1) {
    const el = document.querySelector(SCENES[i].selector);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= viewportMid && rect.bottom > viewportMid) {
      best = SCENES[i].intensity;
      break;
    }
  }
  return best;
}

function updateDriftInterval() {
  if (!CFG || !isStarted) return;
  const intensity = getSceneIntensity();
  const newInterval = Math.round(CFG.driftInterval + (1 - intensity) * 3000);
  if (newInterval !== currentInterval) {
    currentInterval = newInterval;
    if (driftTimer) {
      window.clearInterval(driftTimer);
      driftTimer = window.setInterval(() => {
        if (!container || !container.parentNode) {
          stopRosePetals(true);
          return;
        }
        createPetal(false);
      }, currentInterval);
    }
  }
}

function onResize() {
  if (resizeTimer) window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    CFG = getConfig();
    while (allPetals.length > CFG.maxLive) {
      const dead = allPetals.shift();
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead);
    }
  }, 200);
}

function startDrift() {
  if (driftTimer || !isStarted) return;
  currentInterval = CFG.driftInterval;
  driftTimer = window.setInterval(() => {
    if (!container || !container.parentNode) {
      stopRosePetals(true);
      return;
    }
    createPetal(false);
  }, currentInterval);
  window.addEventListener('scroll', updateDriftInterval, { passive: true });
}

function shower() {
  for (let i = 0; i < CFG.showerCount; i += 1) {
    const t = window.setTimeout(() => {
      if (!isStarted || !container || !container.parentNode) return;
      createPetal(true);
    }, i * CFG.showerStagger);
    showerTimers.push(t);
  }
  startDriftTimer = window.setTimeout(startDrift, CFG.showerDur);
}

function clearAllTimers() {
  showerTimers.forEach((id) => window.clearTimeout(id));
  showerTimers = [];
  if (startDriftTimer) {
    window.clearTimeout(startDriftTimer);
    startDriftTimer = null;
  }
  if (driftTimer) {
    window.clearInterval(driftTimer);
    driftTimer = null;
  }
  if (stopTimer) {
    window.clearTimeout(stopTimer);
    stopTimer = null;
  }
  if (fadeCleanupTimer) {
    window.clearTimeout(fadeCleanupTimer);
    fadeCleanupTimer = null;
  }
  if (resizeTimer) {
    window.clearTimeout(resizeTimer);
    resizeTimer = null;
  }
  window.removeEventListener('scroll', updateDriftInterval);
  window.removeEventListener('resize', onResize);
}

export function stopRosePetals(immediate = false) {
  isStarted = false;
  clearAllTimers();

  if (!container) {
    allPetals = [];
    return;
  }

  if (immediate) {
    container.classList.remove('rp-active');
    container.innerHTML = '';
    allPetals = [];
    return;
  }

  container.style.transition = 'opacity 1s ease';
  container.style.opacity = '0';
  fadeCleanupTimer = window.setTimeout(() => {
    if (container) {
      container.innerHTML = '';
    }
    allPetals = [];
  }, 1100);
}

export function startRosePetals(targetEl) {
  if (isReducedMotion() || isStarted) return;
  container = targetEl || document.getElementById('petal-container');
  if (!container) return;

  isStarted = true;
  CFG = getConfig();
  injectStyles();

  container.style.transition = '';
  container.style.opacity = '';
  window.addEventListener('resize', onResize, { passive: true });

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      if (!isStarted || !container) return;
      container.classList.add('rp-active');
      shower();
      stopTimer = window.setTimeout(() => stopRosePetals(false), CFG.autostop);
    });
  });
}
