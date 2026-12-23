(function () {
  if (window.innerWidth < 850) return;

  function mountRaven() {
    if (document.getElementById("poe-cage-wrap")) return true;

    const sidebar = document.getElementById("sidebar") || document.querySelector("aside");
    const profileWrapper =
      (sidebar && sidebar.querySelector(".profile-wrapper")) ||
      document.querySelector(".profile-wrapper");

    const useFixedFallback = !profileWrapper;

    if (!document.getElementById("poe-raven-style")) {
      const style = document.createElement("style");
      style.id = "poe-raven-style";
      style.textContent = `
        @keyframes ribbonSway {
          0%, 100% { transform: rotate(-2.5deg); }
          50% { transform: rotate(3.5deg); }
        }
        @keyframes eyePulse {
          0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 2.5px #ef4444); }
          50% { opacity: 1; filter: drop-shadow(0 0 6px #ff2a2a); }
        }
        #poe-cage-wrap {
          position: ${useFixedFallback ? "fixed" : "absolute"};
          top: ${useFixedFallback ? "28px" : "-12px"};
          ${useFixedFallback ? "left: 165px;" : "right: 10px;"}
          width: 98px;
          height: 128px;
          z-index: 9996;
          user-select: none;
          pointer-events: none;
        }
        #poe-ribbon-beak {
          transform-origin: 83px 51px;
          animation: ribbonSway 3.4s ease-in-out infinite;
        }
        .raven-crimson-eye {
          animation: eyePulse 2.8s infinite ease-in-out;
        }
        #poe-feather-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
          z-index: 20;
        }
        .poe-piling-feather {
          position: absolute;
          width: 14px;
          height: 22px;
          pointer-events: none;
          transform-origin: center center;
          filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.65));
          will-change: transform, opacity;
        }
      `;
      document.head.appendChild(style);
    }

    const cageWrap = document.createElement("div");
    cageWrap.id = "poe-cage-wrap";
    cageWrap.innerHTML = `
      <svg id="poe-cage-svg" viewBox="0 0 120 156" width="98" height="128" style="overflow: visible;">
        <defs>
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#dc2626"/>
            <stop offset="50%" stop-color="#991b1b"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </linearGradient>
        </defs>

        <circle cx="60" cy="7" r="4.5" fill="none" stroke="#52525b" stroke-width="2" opacity="0.65"/>
        <path d="M 55 12 L 60 5 L 65 12 Z" fill="#3f3f46" opacity="0.65"/>

        <g stroke="#27272a" stroke-width="1.2" fill="none" opacity="0.35">
          <path d="M 24 54 C 24 22, 96 22, 96 54"/>
          <line x1="36" y1="28" x2="36" y2="136"/>
          <line x1="60" y1="16" x2="60" y2="136"/>
          <line x1="84" y1="28" x2="84" y2="136"/>
        </g>

        <line x1="22" y1="104" x2="98" y2="104" stroke="#3f3f46" stroke-width="2.8" stroke-linecap="round"/>

        <g id="poe-perched-raven">
          <path d="M 41 92 L 16 122 L 24 123 L 19 131 L 31 122 L 28 130 L 44 102 Z"
                fill="#0a0a0d" stroke="#52525b" stroke-width="1" stroke-linejoin="round"/>
          <path d="M 38 92 C 34 68, 46 50, 62 49 C 72 49, 75 64, 70 80 C 65 95, 50 101, 38 92 Z"
                fill="#0b0b0e" stroke="#63636e" stroke-width="1.2"/>
          <path d="M 44 62 C 56 58, 66 68, 62 84 C 55 94, 42 100, 31 106 C 34 88, 37 72, 44 62 Z"
                fill="#141418" stroke="#63636e" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M 42 74 Q 53 73 59 81 M 39 83 Q 50 82 54 89 M 36 92 Q 46 91 49 97"
                stroke="#3f3f46" stroke-width="0.9" fill="none"/>
          <g class="raven-head" style="transform-origin: 62px 52px; transition: transform 0.5s ease;">
            <path d="M 50 56 C 48 41, 58 32, 70 35 C 77 37, 79 44, 74 51 L 68 58 L 62 54 L 56 59 Z"
                  fill="#09090c" stroke="#63636e" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M 74 40 C 83 39, 92 43, 97 50 C 89 50, 81 49, 73 48 Z"
                  fill="#18181b" stroke="#71717a" stroke-width="1" stroke-linejoin="round"/>
            <path d="M 73 48 L 91 50 L 72 52 Z"
                  fill="#09090b" stroke="#52525b" stroke-width="0.9"/>
            <path d="M 65 42 Q 69 40 72 43 Q 69 46 65 42 Z" fill="#ef4444" class="raven-crimson-eye"/>
            <circle cx="68.5" cy="42.8" r="1.1" fill="#1a0404"/>
          </g>
          <path d="M 51 98 L 49 106 M 46 105 Q 49 103 52 105 M 60 96 L 59 106 M 56 105 Q 59 103 62 105"
                stroke="#71717a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
        </g>

        <g id="poe-ribbon-beak">
          <path d="M 82 49 C 89 62, 75 76, 84 92 C 88 100, 81 108, 78 114 L 82 110 L 85 115 C 88 107, 94 98, 89 89 C 81 74, 95 61, 85 49 Z"
                fill="url(#ribbonGrad)" stroke="#450a0a" stroke-width="0.6"/>
        </g>

        <g stroke="#71717a" fill="none" opacity="0.32">
          <path d="M 20 54 C 20 14, 100 14, 100 54" stroke-width="1.6"/>
          <path d="M 32 54 C 32 20, 88 20, 88 54" stroke-width="0.9"/>
          <path d="M 46 54 C 46 24, 74 24, 74 54" stroke-width="0.9"/>
          <line x1="19" y1="54" x2="101" y2="54" stroke-width="1.8"/>
          <line x1="20" y1="54" x2="20" y2="138" stroke-width="1.8"/>
          <line x1="30" y1="54" x2="30" y2="138" stroke-width="0.85"/>
          <line x1="50" y1="54" x2="50" y2="138" stroke-width="0.7"/>
          <line x1="70" y1="54" x2="70" y2="138" stroke-width="0.7"/>
          <line x1="90" y1="54" x2="90" y2="138" stroke-width="0.85"/>
          <line x1="100" y1="54" x2="100" y2="138" stroke-width="1.8"/>
        </g>

        <path d="M 15 138 L 105 138 L 101 146 L 19 146 Z" fill="#18181b" stroke="#52525b" stroke-width="1.4" opacity="0.8"/>
        <path d="M 24 146 L 21 151 M 96 146 L 99 151" stroke="#52525b" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
      </svg>
    `;

    if (profileWrapper) {
      profileWrapper.style.position = "relative";
      profileWrapper.appendChild(cageWrap);
    } else {
      document.body.appendChild(cageWrap);
    }

    const hostEl = sidebar || document.body;
    const featherLayer = document.createElement("div");
    featherLayer.id = "poe-feather-layer";
    if (!sidebar) {
      featherLayer.style.position = "fixed";
      featherLayer.style.width = "260px";
    }
    hostEl.appendChild(featherLayer);

    const cagedHead = cageWrap.querySelector(".raven-head");

    const MAX_FEATHERS = 26;
    let activeFeathers = [];
    let isClearing = false;

    function clearPile() {
      if (isClearing || activeFeathers.length === 0) return;
      isClearing = true;
      const snapshot = activeFeathers.slice();
      activeFeathers = [];

      snapshot.forEach((f, idx) => {
        setTimeout(() => {
          f.el.style.transition = "opacity 1s ease";
          f.el.style.opacity = "0";
        }, idx * 45);
      });

      setTimeout(() => {
        snapshot.forEach((f) => f.el.remove());
        isClearing = false;
      }, snapshot.length * 45 + 1100);
    }

    function dropFeather() {
      if (isClearing) return;

      const hostRect = featherLayer.getBoundingClientRect();
      const cageRect = cageWrap.getBoundingClientRect();

      const startX = cageRect.left - hostRect.left + 26 + Math.random() * 38;
      const startY = cageRect.top - hostRect.top + 64 + Math.random() * 14;

      // Sosyal medya ikonlarının tam altına/zeminine indir
      const bottomBar = hostEl.querySelector(".sidebar-bottom");
      let floorY = hostRect.height - 26;
      if (bottomBar) {
        const bottomRect = bottomBar.getBoundingClientRect();
        if (bottomRect.bottom > hostRect.top + 180) {
          floorY = bottomRect.bottom - hostRect.top - 10;
        }
      }

      // İkonların altında yatayda üst üste yığılma
      const el = document.createElement("div");
      el.className = "poe-piling-feather";
      el.style.left = "0px";
      el.style.top = "0px";
      el.style.opacity = "0.85";
      el.innerHTML = `
        <svg viewBox="0 0 20 30" width="14" height="22">
          <path d="M10 1 C4 7, 2 16, 7 25 L10 29 L11 24 C17 17, 16 7, 10 1 Z"
                fill="#18181b" stroke="#52525b" stroke-width="0.65"/>
          <path d="M10 4 L10 28" stroke="#71717a" stroke-width="0.65"/>
        </svg>
      `;

      featherLayer.appendChild(el);

      const feather = {
        el,
        x: startX,
        y: startY,
        // Çok daha yavaş süzülme (her monitör Hz'inde ağır iner)
        vy: 0.16 + Math.random() * 0.1,
        // Sola doğru açılma eğilimi (negatif değer = sola kayar)
        vxBase: -(0.08 + Math.random() * 0.14),
        // Daha geniş sağa-sola salınım
        swayAmp: 0.9 + Math.random() * 0.7,
        swayFreq: 0.018 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        // Yığının içinde rastgele ama üst üste binen zemin noktası
        landY: floorY - Math.random() * 14,
        rot: Math.random() * 360,
        landed: false,
        age: 0
      };

      activeFeathers.push(feather);

      if (activeFeathers.length >= MAX_FEATHERS) {
        setTimeout(clearPile, 4500);
      }
    }

    function animateFeathers() {
      for (let i = 0; i < activeFeathers.length; i++) {
        const f = activeFeathers[i];
        if (f.landed) continue;

        f.age += 1;
        f.y += f.vy;
        // Sinüs dalgasıyla sağa-sola süzülme (yaprak/tüy fiziği)
        const drift = Math.sin(f.age * f.swayFreq + f.phase) * f.swayAmp;
        f.x += f.vxBase + drift;
        // Sol/sağ panel dışına taşmasın
        const maxW = featherLayer.clientWidth - 20;
        if (f.x < 8) f.x = 8;
        if (f.x > maxW) f.x = maxW;

        // Süzülme yönüne göre doğal eğim
        const tilt = drift * 48 + Math.sin(f.age * 0.04) * 18;

        if (f.y >= f.landY) {
          f.y = f.landY;
          f.landed = true;
          // Yerde yatay/çapraz üst üste dursun
          f.rot = (Math.random() * 140 - 70);
          f.el.style.transform = `translate(${f.x}px, ${f.y}px) rotate(${f.rot}deg)`;
        } else {
          f.el.style.transform = `translate(${f.x}px, ${f.y}px) rotate(${tilt}deg)`;
        }
      }
      requestAnimationFrame(animateFeathers);
    }

    setInterval(() => {
      if (cagedHead) {
        const tilt = [-8, 0, 6, -4, 0][Math.floor(Math.random() * 5)];
        cagedHead.style.transform = `rotate(${tilt}deg)`;
      }
    }, 3400);

    animateFeathers();
    setTimeout(dropFeather, 500);
    setInterval(dropFeather, 2600);
    return true;
  }

  if (!mountRaven()) {
    document.addEventListener("DOMContentLoaded", mountRaven);
    window.addEventListener("load", mountRaven);
  }
})();