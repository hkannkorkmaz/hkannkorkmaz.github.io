(function () {
  // Mobil ekranlarda okuma alanını daraltmamak için sadece geniş ekranlarda çalışsın
  if (window.innerWidth < 768) return;

  const homeX = window.innerWidth - 100;
  const homeY = window.innerHeight - 90;

  const cat = document.createElement("div");
  cat.id = "literary-black-cat";
  cat.title = "Beni uyandırmak veya uyumaya göndermek için tıkla";
  cat.style.cssText = `
    position: fixed;
    left: ${homeX}px;
    top: ${homeY}px;
    width: 56px;
    height: 56px;
    z-index: 9999;
    cursor: pointer;
    user-select: none;
    transition: transform 0.15s ease;
    pointer-events: auto;
  `;

  // Vektörel, pikselsiz, kehribar gözlü kara kedi SVG'si
  cat.innerHTML = `
    <div id="cat-emote" style="
      position: absolute;
      top: -18px;
      right: 4px;
      font-family: sans-serif;
      font-size: 13px;
      font-weight: bold;
      color: #f59e0b;
      opacity: 0.85;
      pointer-events: none;
      transition: opacity 0.3s;
    ">zZz</div>
    <svg id="cat-svg" viewBox="0 0 100 100" width="56" height="56" style="overflow: visible;">
      <!-- Kuyruk -->
      <path id="cat-tail" d="M 28 74 Q 8 65 14 44 Q 18 32 25 38" fill="none" stroke="#111113" stroke-width="7" stroke-linecap="round"/>
      <path id="cat-tail-outline" d="M 28 74 Q 8 65 14 44 Q 18 32 25 38" fill="none" stroke="#3f3f46" stroke-width="8.5" stroke-linecap="round" style="opacity:0.45; z-index:-1;"/>
      <!-- Gövde -->
      <ellipse cx="50" cy="68" rx="24" ry="18" fill="#111113" stroke="#3f3f46" stroke-width="1.5"/>
      <!-- Kafa -->
      <circle id="cat-head" cx="62" cy="46" r="17" fill="#111113" stroke="#3f3f46" stroke-width="1.5"/>
      <!-- Sol Kulak -->
      <polygon points="48,35 51,18 60,31" fill="#111113" stroke="#3f3f46" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- Sağ Kulak -->
      <polygon points="65,31 74,18 77,35" fill="#111113" stroke="#3f3f46" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- Açık Gözler (Kehribar) -->
      <g id="cat-eyes-open" style="display: none;">
        <ellipse cx="57" cy="45" rx="3.2" ry="3.8" fill="#f59e0b"/>
        <ellipse cx="69" cy="45" rx="3.2" ry="3.8" fill="#f59e0b"/>
        <ellipse cx="57" cy="45" rx="1.1" ry="2.8" fill="#09090b"/>
        <ellipse cx="69" cy="45" rx="1.1" ry="2.8" fill="#09090b"/>
      </g>
      <!-- Kapalı Gözler (Uyku) -->
      <g id="cat-eyes-sleep">
        <path d="M 53 46 Q 57 49 61 46" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M 65 46 Q 69 49 73 46" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <!-- Minik Burun -->
      <polygon points="61,50 65,50 63,52.5" fill="#52525b"/>
      <!-- Patiler -->
      <ellipse cx="44" cy="83" rx="6" ry="3.5" fill="#111113" stroke="#3f3f46" stroke-width="1.2"/>
      <ellipse cx="62" cy="83" rx="6" ry="3.5" fill="#111113" stroke="#3f3f46" stroke-width="1.2"/>
    </svg>
  `;

  document.body.appendChild(cat);

  const emote = document.getElementById("cat-emote");
  const svg = document.getElementById("cat-svg");
  const tail = document.getElementById("cat-tail");
  const tailOutline = document.getElementById("cat-tail-outline");
  const eyesOpen = document.getElementById("cat-eyes-open");
  const eyesSleep = document.getElementById("cat-eyes-sleep");

  let posX = homeX;
  let posY = homeY;
  let targetX = homeX;
  let targetY = homeY;

  let followMode = false;
  let state = "sleep"; // sleep, alert, walk, sit, returning
  let idleTimer = null;
  let tick = 0;

  function setEmote(text) {
    emote.textContent = text;
    emote.style.opacity = text ? "0.9" : "0";
  }

  function showOpenEyes() {
    eyesSleep.style.display = "none";
    eyesOpen.style.display = "block";
  }

  function showSleepEyes() {
    eyesOpen.style.display = "none";
    eyesSleep.style.display = "block";
  }

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    if (!followMode) return;
    idleTimer = setTimeout(() => {
      if (followMode) {
        state = "sleep";
        showSleepEyes();
        setEmote("zZz");
      }
    }, 6000);
  }

  document.addEventListener("mousemove", (e) => {
    if (!followMode) return;

    // İmleç kedinin merkezine 85px'den fazla yaklaştıysa kedi kaçmaz, olduğu yerde durur
    const catCenterX = posX + 28;
    const catCenterY = posY + 28;
    const cursorDistToCat = Math.hypot(e.clientX - catCenterX, e.clientY - catCenterY);

    if (cursorDistToCat < 85) {
      targetX = posX;
      targetY = posY;
      return;
    }

    if (state === "sleep") {
      state = "alert";
      showOpenEyes();
      setEmote("");
    }
    resetIdleTimer();

    const offsetX = e.clientX > posX ? -65 : 65;
    targetX = Math.max(20, Math.min(window.innerWidth - 76, e.clientX + offsetX));
    targetY = Math.max(20, Math.min(window.innerHeight - 76, e.clientY - 15));
  });

  // Tıklayınca Uyandır / Köşesine Gönder & Uyut
  cat.addEventListener("click", (e) => {
    e.stopPropagation();
    cat.style.transform = "scale(1.12)";
    setTimeout(() => (cat.style.transform = "scale(1)"), 180);

    if (!followMode) {
      followMode = true;
      state = "sit";
      showOpenEyes();
      setEmote("♥");
      setTimeout(() => {
        if (followMode && state !== "sleep") setEmote("");
      }, 900);
      resetIdleTimer();
    } else {
      followMode = false;
      clearTimeout(idleTimer);
      state = "returning";
      showOpenEyes();
      setEmote("...");
      targetX = window.innerWidth - 100;
      targetY = window.innerHeight - 90;
    }
  });

  window.addEventListener("resize", () => {
    if (!followMode && (state === "sleep" || state === "returning")) {
      targetX = window.innerWidth - 100;
      targetY = window.innerHeight - 90;
    }
  });

  function animate() {
    tick += 0.08;
    const dx = targetX - posX;
    const dy = targetY - posY;
    const dist = Math.hypot(dx, dy);

    if (dist > 6 && (state === "walk" || state === "sit" || state === "alert" || state === "returning")) {
      if (state !== "returning") state = "walk";
      posX += dx * 0.045;
      posY += dy * 0.045;

      const flip = dx < 0 ? -1 : 1;
      const bounce = Math.sin(tick * 2.5) * 3;
      svg.style.transform = `scaleX(${flip}) translateY(${bounce}px)`;
    } else if (state === "returning") {
      state = "sleep";
      showSleepEyes();
      setEmote("zZz");
      svg.style.transform = "scaleX(1) translateY(0px)";
    } else if (followMode && state === "walk") {
      state = "sit";
      svg.style.transform = svg.style.transform.replace(/translateY\([^)]+\)/, "translateY(0px)");
    }

    const wag = Math.sin(tick * (state === "sleep" ? 0.6 : 1.5)) * (state === "sleep" ? 4 : 10);
    const tailPath = `M 28 74 Q ${8 + wag} 65 ${14 - wag * 0.5} 44 Q ${18 + wag * 0.5} 32 25 38`;
    tail.setAttribute("d", tailPath);
    tailOutline.setAttribute("d", tailPath);

    if (state === "sleep") {
      emote.style.transform = `translateY(${Math.sin(tick * 0.8) * 3}px)`;
    } else {
      emote.style.transform = "translateY(0px)";
    }

    cat.style.left = `${posX}px`;
    cat.style.top = `${posY}px`;
    requestAnimationFrame(animate);
  }

  animate();
})();