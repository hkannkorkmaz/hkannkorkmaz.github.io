(function () {
  if (window.innerWidth < 850) return;

  function getHomeCoords() {
    return {
      x: window.innerWidth - 115,
      y: window.innerHeight - 95
    };
  }

  let home = getHomeCoords();

  const cat = document.createElement("div");
  cat.id = "literary-black-cat";
  cat.title = "Beni okuma alanına çağırmak veya köşeme göndermek için tıkla";
  cat.style.cssText = `
    position: fixed;
    left: ${home.x}px;
    top: ${home.y}px;
    width: 82px;
    height: 82px;
    z-index: 9997;
    cursor: pointer;
    user-select: none;
    pointer-events: auto;
  `;

  cat.innerHTML = `
    <div id="cat-emote" style="
      position: absolute;
      top: -14px;
      right: 6px;
      font-family: sans-serif;
      font-size: 13px;
      font-weight: bold;
      color: #f59e0b;
      opacity: 0.9;
      pointer-events: none;
      transition: opacity 0.3s;
    ">zZz</div>

    <svg id="cat-svg" viewBox="0 0 120 100" width="82" height="82" style="overflow: visible;">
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

      <!-- 3. POZ: 4 AYAK ÜZERİNDE YÜRÜME -->
      <g id="pose-walk" style="display: none;">
        <path id="walk-tail" d="M 28 54 Q 10 42 16 26" fill="none" stroke="#0d0d10" stroke-width="6" stroke-linecap="round"/>
        <path id="walk-tail-line" d="M 28 54 Q 10 42 16 26" fill="none" stroke="#3f3f46" stroke-width="1.3" stroke-linecap="round"/>
        <rect id="leg-back-2" x="38" y="64" width="6.5" height="23" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.2"/>
        <rect id="leg-front-2" x="74" y="64" width="6.5" height="23" rx="3" fill="#09090b" stroke="#3f3f46" stroke-width="1.2"/>
        <rect x="28" y="48" width="56" height="24" rx="12" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <rect id="leg-back-1" x="32" y="65" width="7" height="24" rx="3.5" fill="#0d0d10" stroke="#52525b" stroke-width="1.3"/>
        <rect id="leg-front-1" x="68" y="65" width="7" height="24" rx="3.5" fill="#0d0d10" stroke="#52525b" stroke-width="1.3"/>
        <circle cx="86" cy="46" r="13.5" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.5"/>
        <polygon points="76,36 79,22 85,34" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="87,34 93,22 96,37" fill="#0d0d10" stroke="#3f3f46" stroke-width="1.4" stroke-linejoin="round"/>
        <ellipse cx="84" cy="45" rx="2.6" ry="3.2" fill="#f59e0b"/>
        <ellipse cx="93" cy="45" rx="2.6" ry="3.2" fill="#f59e0b"/>
        <ellipse cx="84" cy="45" rx="0.9" ry="2.4" fill="#09090b"/>
        <ellipse cx="93" cy="45" rx="0.9" ry="2.4" fill="#09090b"/>
      </g>

      <!-- 4. POZ: DİK OTURMA -->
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
  const svg = document.getElementById("cat-svg");

  const poses = {
    sleep: document.getElementById("pose-sleep"),
    stretch: document.getElementById("pose-stretch"),
    walk: document.getElementById("pose-walk"),
    sit: document.getElementById("pose-sit")
  };

  const legF1 = document.getElementById("leg-front-1");
  const legF2 = document.getElementById("leg-front-2");
  const legB1 = document.getElementById("leg-back-1");
  const legB2 = document.getElementById("leg-back-2");
  const walkTail = document.getElementById("walk-tail");
  const walkTailLine = document.getElementById("walk-tail-line");
  const sitTail = document.getElementById("sit-tail");
  const sitTailLine = document.getElementById("sit-tail-line");

  let posX = home.x;
  let posY = home.y;
  let targetX = home.x;
  let targetY = home.y;

  let state = "sleeping_home";
  let onArriveCallback = null;
  let mainTimer = null;
  let subTimer = null;
  let tick = 0;

  function setPose(poseName) {
    Object.keys(poses).forEach((key) => {
      poses[key].style.display = key === poseName ? "block" : "none";
    });
  }

  function setEmote(text) {
    emote.textContent = text;
    emote.style.opacity = text ? "0.9" : "0";
  }

  function getArticleSpot() {
    const mainEl = document.querySelector("main") || document.querySelector("#main-wrapper");
    if (mainEl) {
      const rect = mainEl.getBoundingClientRect();
      const centerX = rect.left + rect.width * (0.38 + Math.random() * 0.24) - 41;
      const centerY = Math.max(160, Math.min(window.innerHeight - 160, window.innerHeight * (0.42 + Math.random() * 0.16)));
      return { x: centerX, y: centerY };
    }
    return { x: window.innerWidth * 0.52, y: window.innerHeight * 0.5 };
  }

  function walkTo(x, y, onArrive) {
    targetX = x;
    targetY = y;
    onArriveCallback = onArrive || null;
    setPose("walk");
    setEmote("");
  }

  function startShortStroll() {
    if (state !== "sleeping_home") return;
    state = "stretching";
    setPose("stretch");
    setEmote("~");

    subTimer = setTimeout(() => {
      if (state !== "stretching") return;
      state = "strolling";
      const spot1 = {
        x: Math.max(300, window.innerWidth - 280),
        y: Math.max(140, window.innerHeight - 210)
      };

      walkTo(spot1.x, spot1.y, () => {
        setPose("sit");
        subTimer = setTimeout(() => {
          if (state !== "strolling") return;
          returnHome();
        }, 3500);
      });
    }, 2400);
  }

  function goSitOnArticle() {
    clearTimeout(mainTimer);
    clearTimeout(subTimer);
    state = "stretching";
    setPose("stretch");
    setEmote("!");

    subTimer = setTimeout(() => {
      if (state !== "stretching") return;
      state = "sitting_article";
      const spot = getArticleSpot();
      walkTo(spot.x, spot.y, () => {
        setPose("sit");
        setEmote("♥");
        setTimeout(() => {
          if (state === "sitting_article") setEmote("");
        }, 1500);
      });
    }, 2400);
  }

  function returnHome() {
    clearTimeout(mainTimer);
    clearTimeout(subTimer);
    state = "returning_home";
    home = getHomeCoords();

    walkTo(home.x, home.y, () => {
      state = "sleeping_home";
      svg.style.transform = "scaleX(1)";
      setPose("sleep");
      setEmote("zZz");

      mainTimer = setTimeout(() => {
        if (state === "sleeping_home") {
          goSitOnArticle();
        }
      }, 75000);
    });
  }

  cat.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state === "sleeping_home") {
      goSitOnArticle();
    } else if (state !== "returning_home") {
      setEmote("♥");
      setTimeout(() => returnHome(), 250);
    }
  });

  window.addEventListener("resize", () => {
    home = getHomeCoords();
    if (state === "sleeping_home") {
      posX = home.x;
      posY = home.y;
      cat.style.left = `${posX}px`;
      cat.style.top = `${posY}px`;
    }
  });

  mainTimer = setTimeout(() => {
    startShortStroll();
  }, 12000);

  function animate() {
    tick += 0.08; // Biraz daha sakin tempo

    const dx = targetX - posX;
    const dy = targetY - posY;
    const dist = Math.hypot(dx, dy);

    if (poses.walk.style.display === "block") {
      if (dist > 5) {
        const speed = 1.1; // Sakin, ağırbaşlı yürüyüş
        posX += (dx / dist) * speed;
        posY += (dy / dist) * speed;

        const dir = dx < 0 ? -1 : 1;
        svg.style.transform = `scaleX(${dir})`;

        const step = Math.sin(tick * 1.4) * 4.5;
        legF1.setAttribute("transform", `translate(${step}, 0)`);
        legB2.setAttribute("transform", `translate(${step}, 0)`);
        legF2.setAttribute("transform", `translate(${-step}, 0)`);
        legB1.setAttribute("transform", `translate(${-step}, 0)`);

        const wTail = Math.sin(tick * 1.1) * 5;
        const wPath = `M 28 54 Q ${10 + wTail} 42 ${16 - wTail * 0.5} 26`;
        walkTail.setAttribute("d", wPath);
        walkTailLine.setAttribute("d", wPath);
      } else {
        if (typeof onArriveCallback === "function") {
          const cb = onArriveCallback;
          onArriveCallback = null;
          cb();
        }
      }
    } else if (poses.sit.style.display === "block") {
      const sTail = Math.sin(tick * 0.55) * 6;
      const sPath = `M 42 82 Q ${20 + sTail} 76 ${24 + sTail * 1.2} 56`;
      sitTail.setAttribute("d", sPath);
      sitTailLine.setAttribute("d", sPath);
    } else if (poses.sleep.style.display === "block") {
      emote.style.transform = `translateY(${Math.sin(tick * 0.4) * 2.5}px)`;
    }

    cat.style.left = `${posX}px`;
    cat.style.top = `${posY}px`;
    requestAnimationFrame(animate);
  }

  animate();
})();