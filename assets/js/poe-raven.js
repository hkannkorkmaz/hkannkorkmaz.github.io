(function () {
  if (window.innerWidth < 850) return;

  function initGothicRaven() {
    const sidebar = document.getElementById("sidebar");
    const profileWrapper = sidebar ? sidebar.querySelector(".profile-wrapper") : null;
    if (!sidebar || !profileWrapper) return;

    profileWrapper.style.position = "relative";

    const style = document.createElement("style");
    style.textContent = `
      @keyframes ribbonSway {
        0%, 100% { transform: rotate(-2.5deg); }
        50% { transform: rotate(3.5deg); }
      }
      @keyframes eyePulse {
        0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 2.5px #ef4444); }
        50% { opacity: 1; filter: drop-shadow(0 0 6px #ff2a2a); }
      }
      @keyframes featherFall {
        0% { opacity: 0; transform: translate(0, 0) rotate(0deg) scale(0.9); }
        15% { opacity: 0.8; }
        50% { transform: translate(-16px, 85px) rotate(38deg) scale(1); }
        85% { opacity: 0.35; }
        100% { opacity: 0; transform: translate(10px, 180px) rotate(-25deg) scale(0.85); }
      }
      .raven-feather {
        position: fixed;
        width: 13px;
        height: 21px;
        pointer-events: none;
        z-index: 9995;
        animation: featherFall 4.6s ease-in-out forwards;
      }
      #poe-cage-wrap {
        position: absolute;
        top: 6px;
        right: 10px;
        width: 98px;
        height: 128px;
        z-index: 25;
        cursor: pointer;
        user-select: none;
      }
      #poe-cage-door {
        transform-origin: 24px 62px;
        transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #poe-cage-wrap.door-open #poe-cage-door {
        transform: perspective(260px) rotateY(-118deg);
      }
      #poe-ribbon-beak {
        transform-origin: 83px 51px;
        animation: ribbonSway 3.4s ease-in-out infinite;
        transition: opacity 0.25s ease;
      }
      #poe-ribbon-fallen {
        opacity: 0;
        transform: translateY(-22px);
        transition: opacity 0.4s ease, transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      #poe-cage-wrap.raven-away #poe-ribbon-fallen {
        opacity: 1;
        transform: translateY(0px);
      }
      #poe-cage-wrap.raven-away #poe-perched-raven,
      #poe-cage-wrap.raven-away #poe-ribbon-beak {
        opacity: 0;
      }
      .raven-crimson-eye {
        animation: eyePulse 2.8s infinite ease-in-out;
      }
      #poe-title-raven {
        position: fixed;
        width: 82px;
        height: 82px;
        z-index: 9996;
        display: none;
        cursor: pointer;
        user-select: none;
        pointer-events: auto;
        transition: left 1.8s cubic-bezier(0.25, 0.8, 0.25, 1),
                    top 1.8s cubic-bezier(0.25, 0.8, 0.25, 1),
                    opacity 0.3s ease;
        filter: drop-shadow(0 6px 12px rgba(0,0,0,0.65));
      }
    `;
    document.head.appendChild(style);

    // Gerçekçi kuzgun silüeti SVG'si (Kafes ve başlık için ortak)
    const ravenBodySVG = `
      <!-- Yelpaze Kuyruk Tüyleri -->
      <path d="M 41 92 L 16 122 L 24 123 L 19 131 L 31 122 L 28 130 L 44 102 Z"
            fill="#0a0a0d" stroke="#3f3f46" stroke-width="1" stroke-linejoin="round"/>
      <!-- Geniş Gövde ve Göğüs -->
      <path d="M 38 92 C 34 68, 46 50, 62 49 C 72 49, 75 64, 70 80 C 65 95, 50 101, 38 92 Z"
            fill="#0b0b0e" stroke="#52525b" stroke-width="1.2"/>
      <!-- Katmanlı Kanat -->
      <path d="M 44 62 C 56 58, 66 68, 62 84 C 55 94, 42 100, 31 106 C 34 88, 37 72, 44 62 Z"
            fill="#141418" stroke="#52525b" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M 42 74 Q 53 73 59 81 M 39 83 Q 50 82 54 89 M 36 92 Q 46 91 49 97"
            stroke="#3f3f46" stroke-width="0.9" fill="none"/>
      <!-- Kabarık Boyun Tüyleri & Kafa -->
      <g class="raven-head" style="transform-origin: 62px 52px; transition: transform 0.4s ease;">
        <path d="M 50 56 C 48 41, 58 32, 70 35 C 77 37, 79 44, 74 51 L 68 58 L 62 54 L 56 59 Z"
              fill="#09090c" stroke="#52525b" stroke-width="1.2" stroke-linejoin="round"/>
        <!-- Ağır, Kıvrık Kuzgun Gagası -->
        <path d="M 74 40 C 83 39, 92 43, 97 50 C 89 50, 81 49, 73 48 Z"
              fill="#18181b" stroke="#71717a" stroke-width="1" stroke-linejoin="round"/>
        <path d="M 73 48 L 91 50 L 72 52 Z"
              fill="#09090b" stroke="#52525b" stroke-width="0.9"/>
        <!-- Kısık Kırmızı Göz -->
        <path d="M 65 42 Q 69 40 72 43 Q 69 46 65 42 Z" fill="#ef4444" class="raven-crimson-eye"/>
        <circle cx="68.5" cy="42.8" r="1.1" fill="#1a0404"/>
      </g>
      <!-- Pençeler -->
      <path d="M 51 98 L 49 106 M 46 105 Q 49 103 52 105 M 60 96 L 59 106 M 56 105 Q 59 103 62 105"
            stroke="#71717a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    `;

    // 1. Ferforje Kafes
    const cageWrap = document.createElement("div");
    cageWrap.id = "poe-cage-wrap";
    cageWrap.title = "Kuzgunu yazı başlığına göndermek veya kafesine çağırmak için tıkla";

    cageWrap.innerHTML = `
      <svg id="poe-cage-svg" viewBox="0 0 120 156" width="98" height="128" style="overflow: visible;">
        <defs>
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#dc2626"/>
            <stop offset="50%" stop-color="#991b1b"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </linearGradient>
        </defs>

        <!-- Üst Halka -->
        <circle cx="60" cy="7" r="4.5" fill="none" stroke="#52525b" stroke-width="2"/>
        <path d="M 55 12 L 60 5 L 65 12 Z" fill="#3f3f46"/>

        <!-- Arka Çubuklar -->
        <g stroke="#27272a" stroke-width="1.4" fill="none">
          <path d="M 24 54 C 24 22, 96 22, 96 54"/>
          <line x1="36" y1="28" x2="36" y2="136"/>
          <line x1="60" y1="16" x2="60" y2="136"/>
          <line x1="84" y1="28" x2="84" y2="136"/>
        </g>

        <!-- Tünek -->
        <line x1="22" y1="104" x2="98" y2="104" stroke="#3f3f46" stroke-width="3" stroke-linecap="round"/>

        <!-- Kafes Tabanına Düşen Kırmızı Kurdele -->
        <g id="poe-ribbon-fallen">
          <path d="M 34 134 C 44 127, 56 138, 68 131 C 78 126, 86 134, 91 133 L 87 137 L 92 139 C 82 140, 72 133, 62 138 C 50 142, 40 135, 31 138 L 35 135 Z"
                fill="url(#ribbonGrad)" stroke="#450a0a" stroke-width="0.6"/>
        </g>

        <!-- Kafesteki Kuzgun -->
        <g id="poe-perched-raven" style="transition: opacity 0.25s ease;">
          ${ravenBodySVG}
        </g>

        <!-- Gagadaki Kırmızı İpek Kurdele -->
        <g id="poe-ribbon-beak">
          <path d="M 82 49 C 89 62, 75 76, 84 92 C 88 100, 81 108, 78 114 L 82 110 L 85 115 C 88 107, 94 98, 89 89 C 81 74, 95 61, 85 49 Z"
                fill="url(#ribbonGrad)" stroke="#450a0a" stroke-width="0.6"/>
        </g>

        <!-- Kafes Ön Çerçevesi -->
        <g stroke="#52525b" stroke-width="1.8" fill="none">
          <path d="M 20 54 C 20 14, 100 14, 100 54"/>
          <path d="M 32 54 C 32 20, 88 20, 88 54" stroke-width="1.2" stroke="#3f3f46"/>
          <path d="M 46 54 C 46 24, 74 24, 74 54" stroke-width="1.2" stroke="#3f3f46"/>
          <line x1="19" y1="54" x2="101" y2="54" stroke-width="2.4"/>
          <line x1="20" y1="92" x2="40" y2="92" stroke-width="1.4"/>
          <line x1="80" y1="92" x2="100" y2="92" stroke-width="1.4"/>
          <line x1="20" y1="54" x2="20" y2="138" stroke-width="2.2"/>
          <line x1="30" y1="54" x2="30" y2="138" stroke-width="1.3" stroke="#3f3f46"/>
          <line x1="90" y1="54" x2="90" y2="138" stroke-width="1.3" stroke="#3f3f46"/>
          <line x1="100" y1="54" x2="100" y2="138" stroke-width="2.2"/>
        </g>

        <!-- Menteşeli Açılır Kapak -->
        <g id="poe-cage-door" stroke="#71717a" stroke-width="1.5" fill="rgba(15,15,18,0.12)">
          <rect x="40" y="58" width="40" height="76" rx="2"/>
          <line x1="50" y1="58" x2="50" y2="134" stroke="#52525b" stroke-width="1.2"/>
          <line x1="60" y1="58" x2="60" y2="134" stroke="#52525b" stroke-width="1.2"/>
          <line x1="70" y1="58" x2="70" y2="134" stroke="#52525b" stroke-width="1.2"/>
          <circle cx="78" cy="96" r="2.5" fill="#71717a"/>
        </g>

        <!-- Alt Kaide -->
        <path d="M 15 138 L 105 138 L 101 146 L 19 146 Z" fill="#18181b" stroke="#52525b" stroke-width="1.6"/>
        <path d="M 24 146 L 21 151 M 96 146 L 99 151" stroke="#52525b" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;

    profileWrapper.appendChild(cageWrap);

    // 2. Yazı Başlığına Konan Kuzgun Aktörü
    const titleRaven = document.createElement("div");
    titleRaven.id = "poe-title-raven";
    titleRaven.title = "Kafesine geri göndermek için tıkla";
    titleRaven.innerHTML = `<svg viewBox="0 0 115 140" width="82" height="82" style="overflow: visible;">${ravenBodySVG}</svg>`;
    document.body.appendChild(titleRaven);

    const cagedHead = cageWrap.querySelector(".raven-head");
    let state = "caged"; // caged | moving | perched_on_title
    let featherInterval = null;

    function getCageCoords() {
      const r = cageWrap.getBoundingClientRect();
      return { x: r.left + 8, y: r.top + 22 };
    }

    function getHeadingCoords() {
      const h1 = document.querySelector("article h1, main h1, h1");
      if (h1) {
        const r = h1.getBoundingClientRect();
        if (r.top > 10 && r.top < window.innerHeight - 100) {
          return {
            x: Math.min(window.innerWidth - 120, r.right - 56),
            y: Math.max(18, r.top - 58)
          };
        }
      }
      return { x: window.innerWidth * 0.62, y: 92 };
    }

    function dropFeather() {
      if (state !== "perched_on_title") return;
      const r = titleRaven.getBoundingClientRect();
      const feather = document.createElement("div");
      feather.className = "raven-feather";
      feather.style.left = `${r.left + 26 + Math.random() * 28}px`;
      feather.style.top = `${r.top + 48}px`;
      feather.innerHTML = `
        <svg viewBox="0 0 20 30" width="13" height="21">
          <path d="M10 1 C4 7, 2 16, 7 25 L10 29 L11 24 C17 17, 16 7, 10 1 Z" fill="#18181b" stroke="#3f3f46" stroke-width="0.6"/>
          <path d="M10 4 L10 28" stroke="#52525b" stroke-width="0.7"/>
        </svg>
      `;
      document.body.appendChild(feather);
      setTimeout(() => feather.remove(), 4700);
    }

    function goToTitle() {
      if (state !== "caged") return;
      state = "moving";
      cageWrap.classList.add("door-open");

      setTimeout(() => {
        const start = getCageCoords();
        const target = getHeadingCoords();

        cageWrap.classList.add("raven-away");
        titleRaven.style.transition = "none";
        titleRaven.style.left = `${start.x}px`;
        titleRaven.style.top = `${start.y}px`;
        titleRaven.style.display = "block";

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            titleRaven.style.transition = "left 1.8s cubic-bezier(0.25, 0.8, 0.25, 1), top 1.8s cubic-bezier(0.25, 0.8, 0.25, 1)";
            titleRaven.style.left = `${target.x}px`;
            titleRaven.style.top = `${target.y}px`;
          });
        });

        setTimeout(() => {
          state = "perched_on_title";
          dropFeather();
          featherInterval = setInterval(dropFeather, 3800);
        }, 1850);
      }, 400);
    }

    function returnToCage() {
      if (state !== "perched_on_title") return;
      state = "moving";
      clearInterval(featherInterval);
      featherInterval = null;
      cageWrap.classList.add("door-open");

      const home = getCageCoords();
      titleRaven.style.transition = "left 1.7s cubic-bezier(0.25, 0.8, 0.25, 1), top 1.7s cubic-bezier(0.25, 0.8, 0.25, 1)";
      titleRaven.style.left = `${home.x}px`;
      titleRaven.style.top = `${home.y}px`;

      setTimeout(() => {
        titleRaven.style.display = "none";
        cageWrap.classList.remove("raven-away");
        state = "caged";
        setTimeout(() => cageWrap.classList.remove("door-open"), 350);
      }, 1750);
    }

    cageWrap.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state === "caged") goToTitle();
      else if (state === "perched_on_title") returnToCage();
    });

    titleRaven.addEventListener("click", (e) => {
      e.stopPropagation();
      returnToCage();
    });

    window.addEventListener("scroll", () => {
      if (state === "perched_on_title") {
        const pos = getHeadingCoords();
        titleRaven.style.transition = "none";
        titleRaven.style.left = `${pos.x}px`;
        titleRaven.style.top = `${pos.y}px`;
      }
    });

    // Kafesteyken ara sıra kafasını hafifçe eğer
    setInterval(() => {
      if (state === "caged" && cagedHead) {
        const tilt = [-8, 0, 6, -3, 0][Math.floor(Math.random() * 5)];
        cagedHead.style.transform = `rotate(${tilt}deg)`;
      }
    }, 3200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGothicRaven);
  } else {
    initGothicRaven();
  }
})();