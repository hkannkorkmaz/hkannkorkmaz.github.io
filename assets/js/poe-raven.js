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
        0%, 100% { transform: rotate(-3deg) skewX(0deg); }
        50% { transform: rotate(4deg) skewX(-3deg); }
      }
      @keyframes featherFall {
        0% {
          opacity: 0;
          transform: translate(0, 0) rotate(0deg) scale(0.9);
        }
        12% {
          opacity: 0.78;
        }
        50% {
          transform: translate(-18px, 95px) rotate(42deg) scale(1);
        }
        85% {
          opacity: 0.4;
        }
        100% {
          opacity: 0;
          transform: translate(12px, 195px) rotate(-28deg) scale(0.85);
        }
      }
      .raven-feather {
        position: fixed;
        width: 14px;
        height: 22px;
        pointer-events: none;
        z-index: 9995;
        animation: featherFall 4.8s ease-in-out forwards;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.6));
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
      #poe-cage-wrap.raven-away #poe-perched-img,
      #poe-cage-wrap.raven-away #poe-ribbon-beak {
        opacity: 0;
      }
      #poe-actor-raven {
        position: fixed;
        width: 96px;
        height: auto;
        z-index: 9996;
        display: none;
        cursor: pointer;
        user-select: none;
        pointer-events: auto;
        filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.75));
        transition: left 2.4s cubic-bezier(0.25, 0.8, 0.25, 1),
                    top 2.4s cubic-bezier(0.25, 0.8, 0.25, 1),
                    transform 0.35s ease;
      }
      #poe-actor-raven:hover {
        filter: drop-shadow(0 8px 20px rgba(220, 38, 38, 0.35));
      }
    `;
    document.head.appendChild(style);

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

        <!-- Tabana Düşen Kırmızı Kurdele -->
        <g id="poe-ribbon-fallen">
          <path d="M 34 134 C