(function () {
  if (window.innerWidth < 850) return;

  const cat = document.createElement("div");
  cat.id = "literary-black-cat";
  cat.title = "Pozunu değiştirmek için tıkla";
  cat.style.cssText = `
    position: fixed;
    right: 26px;
    bottom: 22px;
    width: 86px;
    height: 86px;
    z-index: 9997;
    cursor: pointer;
    user-select: none;
    pointer-events: auto;
  `;

  cat.innerHTML = `
    <div id="cat-emote" style="
      position: absolute;
      top: -12px;
      right: 8px;
      font-family: sans-serif;
      font-size: 13px;
      font-weight: bold;
      color: #f59e0b;
      opacity: 0.9;
      pointer-events: none;
      transition: opacity 0.3s;
    ">zZz</div>

    <svg id="cat-svg" viewBox="0 0 120 100" width="86" height="86" style="overflow: visible;">
      <!-- 1. POZ: DERİN UYKU -->
      <g id="pose-sleep">
        <ellipse cx="60" cy="76" rx="30" ry="15" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <circle cx="80" cy="76" r="13" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <polygon points="72,66 75,54 81,64" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="82,64 88,54 90,67" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M 76 76 Q 79 79 82 76" fill="none" stroke="#f59e0b" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M 84 76 Q 87 79 90 76" fill="none" stroke="#f59e0b" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M 32 78 C 28 89, 54 94, 76 88" fill="none" stroke="#141418" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M 32 78 C 28 89, 54 94, 76 88" fill="none" stroke="#3f3f46" stroke-width="1.3" stroke-linecap="round"/>
      </g>

      <!-- 2. POZ: GERİNME -->
      <g id="pose-stretch" style="display: none;">
        <path d="M 28 46 Q 16 24 26 14" fill="none" stroke="#0d0d10" stroke-width="6" stroke-linecap="round"/>
        <path d="M 28 46 Q 16 24 26 14" fill="none" stroke="#3f3f46" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M 32 54 L 30 88 L 38 88 L 40 62 Z" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M 28 48 C 42 42, 56 72, 76 74 C 82 74, 84 82, 74 84 C 52 84, 42 64, 30 62 Z"
              fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M 74 81 L 106 85 L 106 89 L 72 87 Z" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="82" cy="70" r="12.5" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <polygon points="75,60 77,48 83,58" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="84,58 90,48 92,61" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M 83 69 Q 87 67 90 70" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- 3. POZ: 4 AYAK ÜZERİNDE DURMA -->
      <g id="pose-stand" style="display: none;">
        <path id="stand-tail" d="M 28 54 Q 10 42 16 26" fill="none" stroke="#0d0d10" stroke-width="6" stroke-linecap="round"/>
        <path id="stand-tail-line" d="M 28 54 Q 10 42 16 26" fill="none" stroke="#3f3f46" stroke-width="1.3" stroke-linecap="round"/>
        <rect x="38" y="64" width="6.5" height="23" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.2"/>
        <rect x="74" y="64" width="6.5" height="23" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.2"/>
        <rect x="28" y="48" width="56" height="24" rx="12" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <rect x="32" y="65" width="7" height="24" rx="3.5" fill="#0d0d10" stroke="#52525b" stroke-width="1.3"/>
        <rect x="68" y="65" width="7" height="24" rx="3.5" fill="#0d0d10" stroke="#52525b" stroke-width="1.3"/>
        <circle cx="86" cy="46" r="13.5" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <polygon points="76,36 79,22 85,34" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="87,34 93,22 96,37" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <ellipse cx="84" cy="45" rx="2.6" ry="3.2" fill="#f59e0b"/>
        <ellipse cx="93" cy="45" rx="2.6" ry="3.2" fill="#f59e0b"/>
        <ellipse cx="84" cy="45" rx="0.9" ry="2.4" fill="#09090b"/>
        <ellipse cx="93" cy="45" rx="0.9" ry="2.4" fill="#09090b"/>
      </g>

      <!-- 4. POZ: ARKA PATİLERİN ÜZERİNDE OTURMA -->
      <g id="pose-sit" style="display: none;">
        <path id="sit-tail" d="M 42 82 Q 20 76 24 56" fill="none" stroke="#0d0d10" stroke-width="6.5" stroke-linecap="round"/>
        <path id="sit-tail-line" d="M 42 82 Q 20 76 24 56" fill="none" stroke="#3f3f46" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M 42 86 C 40 62, 48 46, 62 46 C 74 46, 80 64, 76 86 Z"
              fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5" stroke-linejoin="round"/>
        <line x1="56" y1="64" x2="56" y2="87" stroke="#3f3f46" stroke-width="1.3"/>
        <line x1="65" y1="64" x2="65" y2="87" stroke="#3f3f46" stroke-width="1.3"/>
        <ellipse cx="54" cy="87" rx="5.5" ry="3" fill="#0d0d10" stroke="#52525b" stroke-width="1.2"/>
        <ellipse cx="66" cy="87" rx="5.5" ry="3" fill="#0d0d10" stroke="#52525b" stroke-width="1.2"/>
        <circle cx="62" cy="36" r="14.5" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <polygon points="49,27 52,12 60,24" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="64,24 72,12 75,27" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <ellipse cx="57" cy="35" rx="2.8" ry="3.4" fill="#f59e0b"/>
        <ellipse cx="67" cy="35" rx="2.8" ry="3.4" fill="#f59e0b"/>
        <ellipse cx="57" cy="35" rx="1" ry="2.5" fill="#09090b"/>
        <ellipse cx="67" cy="35" rx="1" ry="2.5" fill="#09090b"/>
        <polygon points="60.5,40 63.5,40 62,42" fill="#52525b"/>
      </g>
    </svg>
  `;

  document.body.appendChild(cat);

  const emote = document.getElementById("cat-emote");
  const poses = {
    sleep: document.getElementById("pose-sleep"),
    stretch: document.getElementById("pose-stretch"),
    stand: document.getElementById("pose-stand"),
    sit: document.getElementById("pose-sit")
  };

  const standTail = document.getElementById("stand-tail");
  const standTailLine = document.getElementById("stand-tail-line");
  const sitTail = document.getElementById("sit-tail");
  const sitTailLine = document.getElementById("sit-tail-line");

  const order = ["sleep", "stretch", "stand", "sit"];
  const emotes = {
    sleep: "zZz",
    stretch: "~",
    stand: "",
    sit: "♥"
  };

  let currentIndex = 0;
  let autoTimer = null;
  let tick = 0;

  function applyPose(index) {
    currentIndex = index % order.length;
    const name = order[currentIndex];
    order.forEach((key) => {
      poses[key].style.display = key === name ? "block" : "none";
    });
    emote.textContent = emotes[name];
    emote.style.opacity = emotes[name] ? "0.9" : "0";
  }

  function scheduleNext() {
    clearTimeout(autoTimer);
    const delay = 10000 + Math.random() * 4000;
    autoTimer = setTimeout(() => {
      applyPose(currentIndex + 1);
      scheduleNext();
    }, delay);
  }

  cat.addEventListener("click", (e) => {
    e.stopPropagation();
    applyPose(currentIndex + 1);
    scheduleNext();
  });

  function animate() {
    tick += 0.06;
    const name = order[currentIndex];

    if (name === "sleep") {
      emote.style.transform = `translateY(${Math.sin(tick * 0.6) * 2.5}px)`;
    } else if (name === "stand") {
      const sway = Math.sin(tick * 0.8) * 5;
      const p = `M 28 54 Q ${10 + sway} 42 ${16 - sway * 0.4} 26`;
      standTail.setAttribute("d", p);
      standTailLine.setAttribute("d", p);
    } else if (name === "sit") {
      const sway = Math.sin(tick * 0.6) * 6;
      const p = `M 42 82 Q ${20 + sway} 76 ${24 + sway * 1.1} 56`;
      sitTail.setAttribute("d", p);
      sitTailLine.setAttribute("d", p);
    }

    requestAnimationFrame(animate);
  }

  applyPose(0);
  scheduleNext();
  animate();
})();