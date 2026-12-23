(function () {
  // Mobil ekranlarda okuma alanını daraltmamak için sadece geniş ekranlarda çalışsın (istersen silebilirsin)
  if (window.innerWidth < 768) return;

  const cat = document.createElement("div");
  cat.id = "literary-black-cat";
  cat.style.cssText = `
    position: fixed;
    left: ${window.innerWidth - 110}px;
    top: ${window.innerHeight - 90}px;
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

  let posX = window.innerWidth - 110;
  let posY = window.innerHeight - 90;
  let targetX = posX;
  let targetY = posY;
  let state = "sleep"; // sleep, alert, walk, sit
  let idleTimer = null;
  let tick = 0;

  function setEmote(text) {
    emote.textContent = text;
    emote.style.opacity = text ? "0.9" : "0";
  }

  function wakeUp() {
    if (state === "sleep") {
      state = "alert";
      eyesSleep.style.display = "none";
      eyesOpen.style.display = "block";
      setEmote("!");
      setTimeout(() => {
        if (state === "alert") setEmote("");
      }, 700);
    }
    resetIdleTimer();
  }

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      state = "sleep";
      eyesOpen.style.display = "none";
      eyesSleep.style.display = "block";
      setEmote("zZz");
    }, 6000); // 6 saniye hareket olmazsa kıvrılıp uyur
  }

  // Fare hareketini takip et (imlecin tam üstüne binmez, 65px yanında durur)
  document.addEventListener("mousemove", (e) => {
    wakeUp();
    const offsetX = e.clientX > posX ? -65 : 65;
    targetX = Math.max(20, Math.min(window.innerWidth - 76, e.clientX + offsetX));
    targetY = Math.max(20, Math.min(window.innerHeight - 76, e.clientY - 15));
  });

  // Tıklanınca sevgi gösterisi
  cat.addEventListener("click", (e) => {
    e.stopPropagation();
    wakeUp();
    setEmote("♥");
    cat.style.transform = "scale(1.15)";
    setTimeout(() => {
      cat.style.transform = "scale(1)";
      setEmote("");
    }, 900);
  });

  // Animasyon döngüsü
  function animate() {
    tick += 0.08;
    const dx = targetX - posX;
    const dy = targetY - posY;
    const dist = Math.hypot(dx, dy);

    if (dist > 6 && state !== "sleep") {
      state = "walk";
      posX += dx * 0.045;
      posY += dy * 0.045;

      // Yönüne göre kediyi çevir
      const flip = dx < 0 ? -1 : 1;
      const bounce = Math.sin(tick * 2.5) * 3;
      svg.style.transform = `scaleX(${flip}) translateY(${bounce}px)`;
    } else if (state === "walk") {
      state = "sit";
      svg.style.transform = svg.style.transform.replace(/translateY\([^)]+\)/, "translateY(0px)");
    }

    // Kuyruk sallanma animasyonu
    const wag = Math.sin(tick * (state === "sleep" ? 0.6 : 1.5)) * (state === "sleep" ? 4 : 10);
    const tailPath = `M 28 74 Q ${8 + wag} 65 ${14 - wag * 0.5} 44 Q ${18 + wag * 0.5} 32 25 38`;
    tail.setAttribute("d", tailPath);
    tailOutline.setAttribute("d", tailPath);

    // Uyku zZz süzülme efekti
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