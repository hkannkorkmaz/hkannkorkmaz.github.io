(function () {
  // Sadece masaüstü geniş ekranlarda sol panel görünürken çalışsın
  if (window.innerWidth < 850) return;

  function initGothicRaven() {
    const sidebar = document.getElementById("sidebar");
    const profileWrapper = sidebar ? sidebar.querySelector(".profile-wrapper") : null;
    if (!sidebar || !profileWrapper) return;

    profileWrapper.style.position = "relative";

    // Stil tanımları (Kafes kapağı 3D açılışı ve kurdele salınımı)
    const style = document.createElement("style");
    style.textContent = `
      @keyframes ribbonSway {
        0%, 100% { transform: rotate(-3deg) skewX(0deg); }
        50% { transform: rotate(4deg) skewX(-3deg); }
      }
      @keyframes eyePulse {
        0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 3px #ef4444); }
        50% { opacity: 1; filter: drop-shadow(0 0 7px #ff2a2a); }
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
        transform-origin: 76px 53px;
        animation: ribbonSway 3.2s ease-in-out infinite;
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
      .raven-crimson-eye {
        animation: eyePulse 2.6s infinite ease-in-out;
      }
    `;
    document.head.appendChild(style);

    // 1. KAFES VE İÇİNDEKİ KUZGUN KONTEYNERİ
    const cageWrap = document.createElement("div");
    cageWrap.id = "poe-cage-wrap";
    cageWrap.title = "Kuzgunu serbest bırakmak veya kafesine çağırmak için tıkla";

    cageWrap.innerHTML = `
      <svg id="poe-cage-svg" viewBox="0 0 120 156" width="98" height="128" style="overflow: visible;">
        <defs>
          <radialGradient id="cageShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(0,0,0,0.65)"/>
            <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
          </radialGradient>
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#dc2626"/>
            <stop offset="50%" stop-color="#991b1b"/>
            <stop offset="100%" stop-color="#7f1d1d"/>
          </linearGradient>
        </defs>

        <!-- Kafes Üst Asma Halkası & Gotik Tepe -->
        <circle cx="60" cy="7" r="4.5" fill="none" stroke="#52525b" stroke-width="2"/>
        <path d="M 55 12 L 60 5 L 65 12 Z" fill="#3f3f46"/>

        <!-- Kafes Arka Çubukları -->
        <g stroke="#27272a" stroke-width="1.4" fill="none">
          <path d="M 24 54 C 24 22, 96 22, 96 54"/>
          <line x1="36" y1="28" x2="36" y2="136"/>
          <line x1="60" y1="16" x2="60" y2="136"/>
          <line x1="84" y1="28" x2="84" y2="136"/>
        </g>

        <!-- Tünek Çubuğu -->
        <line x1="22" y1="104" x2="98" y2="104" stroke="#3f3f46" stroke-width="3" stroke-linecap="round"/>

        <!-- KAFES TABANINA DÜŞEN KIRMIZI KURDELE (Uçuş sırasında görünür) -->
        <g id="poe-ribbon-fallen">
          <path d="M 34 134 C 44 127, 56 138, 68 131 C 78 126, 86 134, 91 133 L 87 137 L 92 139 C 82 140, 72 133, 62 138 C 50 142, 40 135, 31 138 L 35 135 Z"
                fill="url(#ribbonGrad)" stroke="#450a0a" stroke-width="0.6"/>
        </g>

        <!-- KAFES İÇİNDEKİ GOTİK KUZGUN -->
        <g id="poe-perched-raven">
          <!-- Uzun Sivri Kuyruk Tüyleri -->
          <polygon points="38,96 15,127 25,125 20,134 32,124 29,132 45,103"
                   fill="#09090b" stroke="#3f3f46" stroke-width="1.1" stroke-linejoin="round"/>
          <!-- Gövde -->
          <path d="M 37 98 C 35 72, 52 54, 68 58 C 77 62, 75 88, 52 102 Z"
                fill="#0b0b0e" stroke="#52525b" stroke-width="1.2"/>
          <!-- Katmanlı Kanat Tüyleri -->
          <path d="M 44 68 C 55 62, 67 68, 66 86 C 57 94, 44 95, 36 96 C 38 84, 40 74, 44 68 Z"
                fill="#141418" stroke="#52525b" stroke-width="1.1"/>
          <path d="M 43 77 Q 55 75 62 84 M 41 85 Q 52 84 58 91"
                stroke="#3f3f46" stroke-width="1" fill="none"/>
          <!-- Kabarık Boyun Tüyleri & Kafa -->
          <g id="perched-head" style="transform-origin: 64px 56px; transition: transform 0.4s ease;">
            <path d="M 52 62 C 49 46, 61 36, 73 41 C 80 44, 81 53, 73 59 L 67 64 L 62 61 L 57 65 Z"
                  fill="#09090b" stroke="#52525b" stroke-width="1.2" stroke-linejoin="round"/>
            <!-- Keskin Kıvrık Kuzgun Gagası -->
            <path d="M 75 44 Q 91 44 97 52 Q 87 52 75 51 Z"
                  fill="#18181b" stroke="#71717a" stroke-width="1" stroke-linejoin="round"/>
            <path d="M 75 51 L 91 53 L 74 55 Z"
                  fill="#09090b" stroke="#52525b" stroke-width="0.9"/>
            <!-- Kısık Kızıl Göz -->
            <path d="M 67 46 Q 71 44 74 47 Q 71 50 67 46 Z" fill="#ef4444" class="raven-crimson-eye"/>
            <circle cx="70.5" cy="46.8" r="1.1" fill="#1f0505"/>
          </g>
          <!-- Pençeler -->
          <path d="M 52 100 L 50 106 M 47 105 Q 50 103 53 105 M 61 99 L 60 106 M 57 105 Q 60 103 63 105"
                stroke="#71717a" stroke-width="1.6" stroke-linecap="round" fill="none"/>

          <!-- GAGADAKİ KIRMIZI İPEK KURDELE -->
          <g id="poe-ribbon-beak">
            <path d="M 86 51 C 94 64, 79 78, 88 94 C 92 102, 85 110, 82 116 L 86 112 L 89 117 C 92 109, 98 100, 93 91 C 85 76, 99 63, 89 51 Z"
                  fill="url(#ribbonGrad)" stroke="#450a0a" stroke-width="0.6"/>
          </g>
        </g>

        <!-- Kafes Ön Çerçevesi ve Kubbesi -->
        <g stroke="#52525b" stroke-width="1.8" fill="none">
          <!-- Kubbe Yayları -->
          <path d="M 20 54 C 20 14, 100 14, 100 54"/>
          <path d="M 32 54 C 32 20, 88 20, 88 54" stroke-width="1.2" stroke="#3f3f46"/>
          <path d="M 46 54 C 46 24, 74 24, 74 54" stroke-width="1.2" stroke="#3f3f46"/>
          <!-- Yatay Kuşaklar -->
          <line x1="19" y1="54" x2="101" y2="54" stroke-width="2.4"/>
          <line x1="20" y1="92" x2="40" y2="92" stroke-width="1.4"/>
          <line x1="80" y1="92" x2="100" y2="92" stroke-width="1.4"/>
          <!-- Yan Dikey Çubuklar -->
          <line x1="20" y1="54" x2="20" y2="138" stroke-width="2.2"/>
          <line x1="30" y1="54" x2="30" y2="138" stroke-width="1.3" stroke="#3f3f46"/>
          <line x1="90" y1="54" x2="90" y2="138" stroke-width="1.3" stroke="#3f3f46"/>
          <line x1="100" y1="54" x2="100" y2="138" stroke-width="2.2"/>
        </g>

        <!-- MENTEŞELİ AÇILIR KAFES KAPAĞI -->
        <g id="poe-cage-door" stroke="#71717a" stroke-width="1.5" fill="rgba(15,15,18,0.12)">
          <rect x="40" y="58" width="40" height="76" rx="2"/>
          <line x1="50" y1="58" x2="50" y2="134" stroke="#52525b" stroke-width="1.2"/>
          <line x1="60" y1="58" x2="60" y2="134" stroke="#52525b" stroke-width="1.2"/>
          <line x1="70" y1="58" x2="70" y2="134" stroke="#52525b" stroke-width="1.2"/>
          <!-- Kilit Mandal Detayı -->
          <circle cx="78" cy="96" r="2.5" fill="#71717a"/>
        </g>

        <!-- Kafes Alt Kaidesi -->
        <path d="M 15 138 L 105 138 L 101 146 L 19 146 Z" fill="#18181b" stroke="#52525b" stroke-width="1.6"/>
        <path d="M 24 146 L 21 151 M 96 146 L 99 151" stroke="#52525b" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;

    profileWrapper.appendChild(cageWrap);

    // 2. EKRANDA UÇAN BAĞIMSIZ KUZGUN KATMANI
    const flyingRaven = document.createElement("div");
    flyingRaven.id = "poe-flying-raven";
    flyingRaven.title = "Kafesine geri göndermek için tıkla";
    flyingRaven.style.cssText = `
      position: fixed;
      left: 0px;
      top: 0px;
      width: 115px;
      height: 115px;
      z-index: 9998;
      display: none;
      cursor: pointer;
      user-select: none;
      pointer-events: auto;
    `;

    flyingRaven.innerHTML = `
      <svg id="flying-raven-svg" viewBox="0 0 140 140" width="115" height="115" style="overflow: visible;">
        <!-- Arka Kanat -->
        <path id="wing-back" d="M 66 64 Q 44 25 22 44 Q 42 58 58 70 Z"
              fill="#09090b" stroke="#3f3f46" stroke-width="1.2"/>
        <!-- Yelpaze Kuyruk -->
        <polygon points="44,76 10,88 18,94 12,101 25,99 21,106 48,84"
                 fill="#09090b" stroke="#52525b" stroke-width="1.1" stroke-linejoin="round"/>
        <!-- Uçan Gövde -->
        <path d="M 42 78 C 54 64, 78 60, 94 66 C 86 80, 62 86, 42 78 Z"
              fill="#0b0b0e" stroke="#52525b" stroke-width="1.3"/>
        <!-- Kafa ve Keskin Gaga -->
        <path d="M 86 64 C 92 54, 106 53, 112 61 C 108 68, 98 70, 90 69 Z"
              fill="#09090b" stroke="#52525b" stroke-width="1.2"/>
        <path d="M 110 58 Q 127 59 133 66 Q 121 66 109 64 Z"
              fill="#18181b" stroke="#71717a" stroke-width="1.1"/>
        <!-- Kızıl Göz -->
        <circle cx="103" cy="60.5" r="2.3" fill="#ef4444" class="raven-crimson-eye"/>
        <!-- Ön Ana Kanat (Çırpma animasyonlu) -->
        <path id="wing-front" d="M 64 68 Q 52 14 24 26 Q 38 52 54 74 Z"
              fill="#121216" stroke="#71717a" stroke-width="1.3" stroke-linejoin="round"/>
      </svg>
    `;

    document.body.appendChild(flyingRaven);

    const perchedRaven = document.getElementById("poe-perched-raven");
    const perchedHead = document.getElementById("perched-head");
    const flyingSvg = document.getElementById("flying-raven-svg");
    const wingFront = document.getElementById("wing-front");
    const wingBack = document.getElementById("wing-back");

    let ravenState = "caged"; // caged | flying | returning
    let posX = 0;
    let posY = 0;
    let targetX = 0;
    let targetY = 0;
    let flightTimer = null;
    let autoExitTimer = null;
    let waypointTimer = null;
    let flapTick = 0;

    function getCageScreenCenter() {
      const rect = cageWrap.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2 - 57,
        y: rect.top + rect.height / 2 - 50
      };
    }

    function pickRandomWaypoint() {
      if (ravenState !== "flying") return;
      const marginX = 120;
      const marginY = 90;
      targetX = marginX + Math.random() * Math.max(200, window.innerWidth - marginX * 2);
      targetY = marginY + Math.random() * Math.max(150, window.innerHeight - marginY * 2);
    }

    // KUZGUNU KAFESTEN ÇIKAR
    function releaseRaven() {
      if (ravenState !== "caged") return;
      clearTimeout(autoExitTimer);
      ravenState = "flying";

      // Kapıyı aç, kurdele düşsün
      cageWrap.classList.add("door-open");

      setTimeout(() => {
        if (ravenState !== "flying") return;
        cageWrap.classList.add("raven-away");
        perchedRaven.style.display = "none";

        const start = getCageScreenCenter();
        posX = start.x;
        posY = start.y;
        flyingRaven.style.left = `${posX}px`;
        flyingRaven.style.top = `${posY}px`;
        flyingRaven.style.display = "block";

        pickRandomWaypoint();
        waypointTimer = setInterval(pickRandomWaypoint, 3800);

        // 60 saniye dokunulmazsa otomatik kafese dön
        flightTimer = setTimeout(() => {
          recallRaven();
        }, 60000);
      }, 420);
    }

    // KUZGUNU KAFESE GERİ ÇAĞIR
    function recallRaven() {
      if (ravenState !== "flying") return;
      ravenState = "returning";
      clearTimeout(flightTimer);
      clearInterval(waypointTimer);
      cageWrap.classList.add("door-open");
    }

    // Kafese girme tamamlandığında sıfırla ve yeni 20 sn sayacını başlat
    function completeLanding() {
      ravenState = "caged";
      flyingRaven.style.display = "none";
      perchedRaven.style.display = "block";
      cageWrap.classList.remove("raven-away");

      setTimeout(() => {
        cageWrap.classList.remove("door-open");
      }, 350);

      scheduleAutoExit();
    }

    function scheduleAutoExit() {
      clearTimeout(autoExitTimer);
      autoExitTimer = setTimeout(() => {
        releaseRaven();
      }, 20000); // 20 saniye sonra otomatik çıkış
    }

    // Tıklama kontrolleri
    flyingRaven.addEventListener("click", (e) => {
      e.stopPropagation();
      recallRaven();
    });

    cageWrap.addEventListener("click", (e) => {
      e.stopPropagation();
      if (ravenState === "caged") {
        releaseRaven();
      } else if (ravenState === "flying") {
        recallRaven();
      }
    });

    // Kafesteyken hafif kafa hareketi
    setInterval(() => {
      if (ravenState === "caged") {
        const tilt = [-10, 0, 8, -4, 0][Math.floor(Math.random() * 5)];
        perchedHead.style.transform = `rotate(${tilt}deg)`;
      }
    }, 2600);

    // Uçuş ve Kanat Çırpma Döngüsü
    function animateFlight() {
      if (ravenState === "flying" || ravenState === "returning") {
        if (ravenState === "returning") {
          const home = getCageScreenCenter();
          targetX = home.x;
          targetY = home.y;
        }

        const dx = targetX - posX;
        const dy = targetY - posY;
        const dist = Math.hypot(dx, dy);

        if (ravenState === "returning" && dist < 16) {
          completeLanding();
        } else {
          if (ravenState === "flying" && dist < 45) {
            pickRandomWaypoint();
          }

          const speed = ravenState === "returning" ? 0.045 : 0.022;
          posX += dx * speed;
          posY += dy * speed + Math.sin(flapTick * 0.6) * 0.7;

          // Yön ve süzülme açısı
          const dir = dx < 0 ? -1 : 1;
          const bankAngle = Math.max(-18, Math.min(18, dy * 0.08));
          flyingSvg.style.transform = `scaleX(${dir}) rotate(${bankAngle}deg)`;

          // Kanat çırpma hareketi
          flapTick += 0.24;
          const flap = Math.sin(flapTick);
          const frontY = 14 + (flap + 1) * 34; // Yukarıdan aşağı kanat çırpışı
          const backY = 25 + (flap + 1) * 26;

          wingFront.setAttribute("d", `M 64 68 Q 52 ${frontY} 24 ${frontY + 12} Q 38 56 54 74 Z`);
          wingBack.setAttribute("d", `M 66 64 Q 44 ${backY} 22 ${backY + 14} Q 42 60 58 70 Z`);

          flyingRaven.style.left = `${posX}px`;
          flyingRaven.style.top = `${posY}px`;
        }
      }

      requestAnimationFrame(animateFlight);
    }

    // İlk 20 saniyelik sayacı başlat
    scheduleAutoExit();
    animateFlight();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGothicRaven);
  } else {
    initGothicRaven();
  }
})();