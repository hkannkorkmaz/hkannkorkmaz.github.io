(function () {
  if (window.innerWidth < 850) return;

  function mountRaven() {
    if (document.getElementById("poe-raven-wrap")) return true;

    const sidebar = document.getElementById("sidebar") || document.querySelector("aside");
    const profileWrapper =
      (sidebar && sidebar.querySelector(".profile-wrapper")) ||
      document.querySelector(".profile-wrapper");

    const useFixedFallback = !profileWrapper;

    if (!document.getElementById("poe-raven-style")) {
      const style = document.createElement("style");
      style.id = "poe-raven-style";
      style.textContent = `
        @keyframes eyePulse {
          0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 2.5px #ef4444); }
          50% { opacity: 1; filter: drop-shadow(0 0 6px #ff2a2a); }
        }
        #poe-raven-wrap {
          position: ${useFixedFallback ? "fixed" : "absolute"};
          top: ${useFixedFallback ? "32px" : "-8px"};
          ${useFixedFallback ? "left: 165px;" : "right: 12px;"}
          width: 96px;
          height: 118px;
          z-index: 9996;
          user-select: none;
          pointer-events: none;
        }
        .raven-crimson-eye {
          animation: eyePulse 2.8s infinite ease-in-out;
        }
      `;
      document.head.appendChild(style);
    }

    const wrap = document.createElement("div");
    wrap.id = "poe-raven-wrap";
    wrap.innerHTML = `
      <svg viewBox="0 0 120 140" width="96" height="118" style="overflow: visible;">
        <!-- Sade Tünek -->
        <line x1="16" y1="104" x2="104" y2="104" stroke="#52525b" stroke-width="3.2" stroke-linecap="round"/>

        <!-- Kızıl Gözlü Kuzgun -->
        <g id="poe-perched-raven">
          <!-- Kuyruk -->
          <path d="M 41 92 L 16 122 L 24 123 L 19 131 L 31 122 L 28 130 L 44 102 Z"
                fill="#0a0a0d" stroke="#52525b" stroke-width="1" stroke-linejoin="round"/>
          <!-- Gövde -->
          <path d="M 38 92 C 34 68, 46 50, 62 49 C 72 49, 75 64, 70 80 C 65 95, 50 101, 38 92 Z"
                fill="#0b0b0e" stroke="#63636e" stroke-width="1.2"/>
          <!-- Kanat -->
          <path d="M 44 62 C 56 58, 66 68, 62 84 C 55 94, 42 100, 31 106 C 34 88, 37 72, 44 62 Z"
                fill="#141418" stroke="#63636e" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M 42 74 Q 53 73 59 81 M 39 83 Q 50 82 54 89 M 36 92 Q 46 91 49 97"
                stroke="#3f3f46" stroke-width="0.9" fill="none"/>
          <!-- Kafa & Gaga & Kızıl Göz -->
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
          <!-- Pençeler -->
          <path d="M 51 98 L 49 106 M 46 105 Q 49 103 52 105 M 60 96 L 59 106 M 56 105 Q 59 103 62 105"
                stroke="#71717a" stroke-width="1.6" stroke-linecap="round" fill="none"/>
        </g>
      </svg>
    `;

    if (profileWrapper) {
      profileWrapper.style.position = "relative";
      profileWrapper.appendChild(wrap);
    } else {
      document.body.appendChild(wrap);
    }

    const head = wrap.querySelector(".raven-head");
    setInterval(() => {
      if (head) {
        const tilt = [-8, 0, 6, -4, 0][Math.floor(Math.random() * 5)];
        head.style.transform = `rotate(${tilt}deg)`;
      }
    }, 3400);

    return true;
  }

  if (!mountRaven()) {
    document.addEventListener("DOMContentLoaded", mountRaven);
    window.addEventListener("load", mountRaven);
  }
})();