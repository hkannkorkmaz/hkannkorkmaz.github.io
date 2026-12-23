(function () {
  if (window.innerWidth < 850) return;

  function getHomeCoords() {
    return {
      x: window.innerWidth - 135,
      y: window.innerHeight - 115
    };
  }

  let home = getHomeCoords();

  const style = document.createElement("style");
  style.textContent = `
    @keyframes zzzFloat {
      0%, 100% { transform: translateY(0px); opacity: 0.7; }
      50% { transform: translateY(-6px); opacity: 1; }
    }
    #literary-black-cat {
      position: fixed;
      width: 112px;
      z-index: 9997;
      cursor: pointer;
      user-select: none;
      pointer-events: auto;
      transition: left 2.8s cubic-bezier(0.25, 0.8, 0.25, 1),
                  top 2.8s cubic-bezier(0.25, 0.8, 0.25, 1);
    }
    #literary-black-cat img {
      width: 100%;
      height: auto;
      display: block;
      filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.65));
      transition: transform 0.25s ease;
    }
    #literary-black-cat:hover img {
      transform: scale(1.04);
    }
    #cat-emote {
      position: absolute;
      top: -16px;
      right: 14px;
      font-family: sans-serif;
      font-size: 14px;
      font-weight: bold;
      color: #f59e0b;
      pointer-events: none;
      animation: zzzFloat 2.4s ease-in-out infinite;
    }
  `;
  document.head.appendChild(style);

  const cat = document.createElement("div");
  cat.id = "literary-black-cat";
  cat.title = "Beni uyandırmak veya köşeme göndermek için tıkla";
  cat.style.left = `${home.x}px`;
  cat.style.top = `${home.y}px`;

  cat.innerHTML = `
    <div id="cat-emote">zZz</div>
    <img id="cat-img" src="/assets/img/companions/cat-sleep.png" alt="Kara Kedi" />
  `;

  document.body.appendChild(cat);

  const catImg = document.getElementById("cat-img");
  const emote = document.getElementById("cat-emote");

  // Durumlar: sleeping_home | sitting_article | moving
  let state = "sleeping_home";
  let timer = null;

  function setEmote(text) {
    emote.textContent = text;
    emote.style.display = text ? "block" : "none";
  }

  function getArticleSpot() {
    const mainEl = document.querySelector("main") || document.querySelector("#main-wrapper");
    if (mainEl) {
      const rect = mainEl.getBoundingClientRect();
      return {
        x: rect.left + rect.width * (0.42 + Math.random() * 0.16) - 56,
        y: Math.max(180, Math.min(window.innerHeight - 170, window.innerHeight * 0.5))
      };
    }
    return {
      x: window.innerWidth * 0.52,
      y: window.innerHeight * 0.52
    };
  }

  function goSitOnArticle() {
    if (state !== "sleeping_home") return;
    clearTimeout(timer);
    state = "moving";
    setEmote("");
    catImg.src = "/assets/img/companions/cat-sit.png";

    const spot = getArticleSpot();
    cat.style.left = `${spot.x}px`;
    cat.style.top = `${spot.y}px`;

    setTimeout(() => {
      state = "sitting_article";
      setEmote("♥");
      setTimeout(() => {
        if (state === "sitting_article") setEmote("");
      }, 1800);
    }, 2800);
  }

  function returnHome() {
    if (state === "sleeping_home" || state === "moving") return;
    clearTimeout(timer);
    state = "moving";
    home = getHomeCoords();
    setEmote("");

    cat.style.left = `${home.x}px`;
    cat.style.top = `${home.y}px`;

    setTimeout(() => {
      state = "sleeping_home";
      catImg.src = "/assets/img/companions/cat-sleep.png";
      setEmote("zZz");

      // Kendi yerine döndükten 75 saniye sonra tekrar yazıya gelir
      timer = setTimeout(goSitOnArticle, 75000);
    }, 2800);
  }

  cat.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state === "sleeping_home") {
      goSitOnArticle();
    } else if (state === "sitting_article") {
      setEmote("♥");
      setTimeout(returnHome, 250);
    }
  });

  window.addEventListener("resize", () => {
    home = getHomeCoords();
    if (state === "sleeping_home") {
      cat.style.transition = "none";
      cat.style.left = `${home.x}px`;
      cat.style.top = `${home.y}px`;
      requestAnimationFrame(() => {
        cat.style.transition = "left 2.8s cubic-bezier(0.25, 0.8, 0.25, 1), top 2.8s cubic-bezier(0.25, 0.8, 0.25, 1)";
      });
    }
  });

  // İlk açılışta 12 saniye sonra sakinçe yazı alanına gelir
  timer = setTimeout(goSitOnArticle, 12000);
})();