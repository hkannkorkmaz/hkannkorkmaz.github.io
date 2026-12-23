(function () {
  // Sadece masaüstü geniş ekranlarda sol panel görünürken çalışsın
  if (window.innerWidth < 850) return;

  function initRaven() {
    const sidebar = document.getElementById("sidebar");
    const profileWrapper = sidebar ? sidebar.querySelector(".profile-wrapper") : null;
    const sidebarBottom = sidebar ? sidebar.querySelector(".sidebar-bottom") : null;

    if (!sidebar || !profileWrapper) return;

    // Konumlandırma için profile-wrapper'ı referans al
    profileWrapper.style.position = "relative";

    // Kuzgun + Kırmızı İp Kapsayıcısı
    const ravenContainer = document.createElement("div");
    ravenContainer.id = "poe-raven-container";
    ravenContainer.title = "Nevermore...";
    ravenContainer.style.cssText = `
      position: absolute;
      top: 14px;
      right: 18px;
      width: 54px;
      height: 54px;
      z-index: 20;
      pointer-events: auto;
      cursor: pointer;
      user-select: none;
    `;

    // Kuzgun SVG'si (Kafa ayrı grup içinde hareket eder, kırmızı gözler)
    ravenContainer.innerHTML = `
      <svg id="poe-raven-svg" viewBox="0 0 100 100" width="54" height="54" style="overflow: visible;">
        <!-- Kuyruk Tüyleri -->
        <polygon points="22,68 4,84 16,86 8,94 28,76" fill="#0d0d0f" stroke="#27272a" stroke-width="1"/>
        <!-- Gövde & Kanat -->
        <path d="M 24 68 C 26 48, 44 40, 58 46 C 64 52, 58 72, 34 74 Z" fill="#0d0d0f" stroke="#27272a" stroke-width="1.2"/>
        <!-- Kanat Detayı -->
        <path d="M 32 54 Q 46 50 52 64 Q 38 68 28 66 Z" fill="#141417" stroke="#27272a" stroke-width="0.9"/>
        <!-- Pençeler (Görünmez zemine tutunur) -->
        <path d="M 42 73 L 40 81 M 40 81 L 36 82 M 40 81 L 44 82" stroke="#27272a" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 50 72 L 49 81 M 49 81 L 45 82 M 49 81 L 53 82" stroke="#27272a" stroke-width="1.6" stroke-linecap="round"/>

        <!-- Hareketli Kafa Grubu -->
        <g id="raven-head-group" style="transform-origin: 56px 44px; transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);">
          <!-- Boyun ve Kafa -->
          <path d="M 47 47 C 47 32, 62 28, 68 38 C 70 43, 66 50, 56 50 Z" fill="#0d0d0f" stroke="#27272a" stroke-width="1.2"/>
          <!-- Keskin Gaga -->
          <path d="M 67 37 L 86 41 L 67 44 Z" fill="#18181b" stroke="#3f3f46" stroke-width="0.9" stroke-linejoin="round"/>
          <path d="M 67 44 L 82 45 L 66 47 Z" fill="#09090b" stroke="#27272a" stroke-width="0.8" stroke-linejoin="round"/>
          <!-- Parlayan Kırmızı Göz -->
          <circle id="raven-eye-glow" cx="61" cy="38.5" r="3.4" fill="rgba(220, 38, 38, 0.35)"/>
          <circle id="raven-eye" cx="61" cy="38.5" r="1.9" fill="#ef4444"/>
        </g>
      </svg>
    `;

    profileWrapper.appendChild(ravenContainer);

    // Gagasından Aşağı Sarkan Kırmızı İp (Sidebar içinde bağımsız SVG katmanı)
    const threadSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    threadSvg.id = "poe-red-thread";
    threadSvg.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 15;
      overflow: visible;
    `;

    const threadPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    threadPath.setAttribute("fill", "none");
    threadPath.setAttribute("stroke", "#b91c1c");
    threadPath.setAttribute("stroke-width", "1.35");
    threadPath.setAttribute("stroke-linecap", "round");
    threadPath.style.filter = "drop-shadow(0 0 3px rgba(220, 38, 38, 0.45))";

    // İpin ucundaki minik düğüm/parıltı
    const threadTip = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    threadTip.setAttribute("r", "2.2");
    threadTip.setAttribute("fill", "#dc2626");

    threadSvg.appendChild(threadPath);
    threadSvg.appendChild(threadTip);
    sidebar.style.position = "fixed";
    sidebar.appendChild(threadSvg);

    const headGroup = document.getElementById("raven-head-group");
    const eye = document.getElementById("raven-eye");
    const eyeGlow = document.getElementById("raven-eye-glow");

    let headAngle = 0;
    let swayTick = 0;

    // İpin gaga ucundan sosyal medya çubuğuna kadar koordinatını hesapla
    function updateThread(swayOffset = 0) {
      const sidebarRect = sidebar.getBoundingClientRect();
      const ravenRect = ravenContainer.getBoundingClientRect();

      // Gaga ucunun koordinatı (kafa açısına göre hafif oynar)
      const beakX = ravenRect.left - sidebarRect.left + 45;
      const beakY = ravenRect.top - sidebarRect.top + 23 + headAngle * 0.12;

      // Hedef Y: Sosyal medya çubuğunun hemen üstü (yoksa sidebar altından 65px yukarı)
      let endY = sidebarRect.height - 68;
      if (sidebarBottom) {
        const bottomRect = sidebarBottom.getBoundingClientRect();
        endY = bottomRect.top - sidebarRect.top - 6;
      }

      const midY = (beakY + endY) / 2;
      const ctrlX = beakX + 6 + swayOffset;
      const endX = beakX - 2 + swayOffset * 1.4;

      const d = `M ${beakX} ${beakY} Q ${ctrlX} ${midY} ${endX} ${endY}`;
      threadPath.setAttribute("d", d);
      threadTip.setAttribute("cx", endX);
      threadTip.setAttribute("cy", endY);
    }

    // Kuzgunun periyodik kafa hareketleri ve göz parlaması
    function randomHeadMovement() {
      const angles = [-14, -7, 0, 8, 15, 0];
      headAngle = angles[Math.floor(Math.random() * angles.length)];
      headGroup.style.transform = `rotate(${headAngle}deg)`;

      // Arada göz kırpma / parıldama
      if (Math.random() > 0.65) {
        eye.setAttribute("fill", "#ff6b6b");
        eyeGlow.setAttribute("r", "4.8");
        setTimeout(() => {
          eye.setAttribute("fill", "#ef4444");
          eyeGlow.setAttribute("r", "3.4");
        }, 450);
      }

      const nextDelay = 1800 + Math.random() * 2800;
      setTimeout(randomHeadMovement, nextDelay);
    }

    // Tıklanınca kafasını eğip kırmızı gözünü parlatır
    ravenContainer.addEventListener("click", () => {
      headAngle = headAngle === 16 ? -14 : 16;
      headGroup.style.transform = `rotate(${headAngle}deg)`;
      eye.setAttribute("fill", "#fca5a5");
      eyeGlow.setAttribute("r", "6");
      setTimeout(() => {
        eye.setAttribute("fill", "#ef4444");
        eyeGlow.setAttribute("r", "3.4");
      }, 600);
    });

    // İpin hafif rüzgar salınımı döngüsü
    function animateThread() {
      swayTick += 0.03;
      const sway = Math.sin(swayTick) * 3.5;
      updateThread(sway);
      requestAnimationFrame(animateThread);
    }

    window.addEventListener("resize", () => updateThread(0));
    randomHeadMovement();
    animateThread();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRaven);
  } else {
    initRaven();
  }
})();