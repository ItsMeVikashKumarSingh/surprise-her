(() => {
  const cfg = window.SURPRISE_CONFIG || {};

  // Bind simple text fields + randomized intro/hero/question combos from config.js
  function pickRandom(arr, fallback) {
    if (!Array.isArray(arr) || arr.length === 0) return fallback;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (cfg[key]) el.textContent = cfg[key];
  });

  const newYearScreen = document.getElementById("new-year-screen");
  const nyYearBadge = document.getElementById("ny-year-badge");
  const nyYearStage = document.getElementById("ny-year-stage");
  const nyHelper1 = document.getElementById("ny-helper-1");
  const nyHelper2 = document.getElementById("ny-helper-2");
  const nyArm1 = document.getElementById("ny-arm-1");
  const nyArm2 = document.getElementById("ny-arm-2");
  const nyLadder = document.getElementById("ny-ladder");
  const nyDroppedStar = document.getElementById("ny-dropped-star");
  const nyComicBubble = document.getElementById("ny-comic-bubble");
  const nyBagEl = document.getElementById("ny-bag");
  const nyTitleEl = document.getElementById("ny-title");

  function showComic(text) {
    if (!nyComicBubble) return;
    nyComicBubble.textContent = text;
    nyComicBubble.classList.add("show");
  }
  function hideComic() {
    if (nyComicBubble) nyComicBubble.classList.remove("show");
  }
  const nyStep1 = document.getElementById("ny-step-1");
  const nyStep2 = document.getElementById("ny-step-2");
  const nyStep1Actions = document.querySelector(".ny-step1-actions");
  const nyToLetterBtn = document.getElementById("ny-to-letter-btn");
  const nyReplayBtn = document.getElementById("ny-replay-btn");
  const nyDownloadLetterBtn = document.getElementById("ny-download-letter-btn");
  const nyWishEl = document.getElementById("ny-wish");
  const nyLetterTextEl = document.getElementById("ny-letter-text");
  const nyContinueBtn = document.getElementById("ny-continue-btn");
  const nyFireworksCanvas = document.getElementById("ny-fireworks-canvas");

  const introGreetingEl = document.getElementById("intro-greeting");
  const introSubEl = document.getElementById("intro-sub");

  const now = new Date();
  const forceNewYear = new URLSearchParams(window.location.search).get("newyear") === "1";
  const isNewYearDay = (now.getMonth() === 0 && now.getDate() === 1) || forceNewYear;
  const currentYear = forceNewYear && now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();

  const newYearWishes = [
    `Wishing my gudiya rani the biggest success in ${currentYear}! May this be the year you clear your govt exam and finally feel free.`,
    `All the very best for your studies, meri sonu! Praying ${currentYear} brings your dream job so you can tour the whole world.`,
    `May ${currentYear} reward every late night of studying, mera cutu, and give you the freedom to live all your dreams.`,
    `Rooting for you in every exam this year, my pyara bachha! Is saal job pakka nikal jaye, and then we celebrate big.`,
    `Here's to ${currentYear} bringing you your dream govt job, peace of mind, and so many new places to travel and explore!`
  ];

  // Always keep the Tap to Open intro screen clean and normal
  if (introGreetingEl) {
    const hr = now.getHours();
    const her = cfg.herName || "Mera Cutu";
    if (hr >= 5 && hr < 12) introGreetingEl.textContent = `Good Morning, ${her}!`;
    else if (hr >= 12 && hr < 17) introGreetingEl.textContent = `Afternoon Sunshine, Cutiepie!`;
    else if (hr >= 17 && hr < 22) introGreetingEl.textContent = `Cozy Evening, Pyara Bachha!`;
    else introGreetingEl.textContent = `Still Awake, Sleepy Bachha?`;
  }
  if (introSubEl) introSubEl.textContent = pickRandom(cfg.introSubtitles, introSubEl.textContent);

  // Separate New Year Celebration Screen BEFORE Tap to Open (only on 01/01/YYYY or ?newyear=1)
  if (isNewYearDay && newYearScreen) {
    newYearScreen.classList.remove("hidden");
    if (nyYearBadge) nyYearBadge.textContent = String(currentYear);
    if (nyTitleEl) nyTitleEl.textContent = `Happy New Year ${currentYear}, ${cfg.herName || "Mera Cutu"}!`;
    const pickedNyWish = pickRandom(newYearWishes, newYearWishes[0]);
    if (nyWishEl) nyWishEl.textContent = pickedNyWish;
    if (nyLetterTextEl) {
      nyLetterTextEl.textContent = `Mera cutu, before ${currentYear} begins, I want to own up to all my mistakes from ${currentYear - 1} and say sorry from the bottom of my heart. Whenever work stress or too much in my head made me distant or impatient, you ended up suffering for it, especially during your periods when you needed me to be extra gentle and right there for you. Thank you for still holding onto me and brightening my days. For ${currentYear}, my biggest prayer for my gudiya rani is that you clear your govt job exam, finally break free from all this study stress, and get to travel the world and live life completely on your own terms. I'm always cheering the loudest for you, mera pyara bachha.`;
    }

    // Build 4-digit tiles; mascot walks in, puts old digit (6) into bag, pulls out new digit (7)
    const oldDigits = String(currentYear - 1).split("");
    const newDigits = String(currentYear).split("");
    const digitSlots = [];
    if (nyYearStage) {
      nyYearStage.innerHTML = "";
      nyYearStage.setAttribute("aria-label", String(currentYear));
      newDigits.forEach((d, idx) => {
        const card = document.createElement("div");
        card.className = "ny-digit-card";
        const changed = oldDigits[idx] !== d;
        if (changed) {
          card.innerHTML = `
            <div class="ny-slot-frame"></div>
            <div class="ny-digit-face ny-old-face">${oldDigits[idx] || d}</div>
            <div class="ny-digit-face ny-new-face is-hidden-digit">${d}</div>
          `;
        } else {
          card.innerHTML = `<div class="ny-digit-face">${d}</div>`;
        }
        nyYearStage.appendChild(card);
        digitSlots.push({ card, changed });
      });
    }

    let stopFireworks = null;
    if (nyFireworksCanvas) {
      const fwCtx = nyFireworksCanvas.getContext("2d");
      let fwW = (nyFireworksCanvas.width = window.innerWidth);
      let fwH = (nyFireworksCanvas.height = window.innerHeight);
      const onResize = () => {
        fwW = nyFireworksCanvas.width = window.innerWidth;
        fwH = nyFireworksCanvas.height = window.innerHeight;
      };
      window.addEventListener("resize", onResize);

      const rockets = [];
      const sparks = [];
      const confetti = [];
      const fwColors = ["#ff6b8b", "#ffd166", "#ffb5c5", "#cdb4db", "#90e0ef", "#ffffff"];

      for (let i = 0; i < 42; i++) {
        confetti.push({
          x: Math.random() * fwW,
          y: Math.random() * fwH,
          w: 6 + Math.random() * 5,
          h: 10 + Math.random() * 6,
          vy: 0.9 + Math.random() * 1.4,
          vx: (Math.random() - 0.5) * 0.8,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          color: fwColors[i % fwColors.length]
        });
      }

      function burstAt(cx, cy, color) {
        for (let i = 0; i < 36; i++) {
          const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.18;
          const speed = 1.6 + Math.random() * 4.2;
          sparks.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color,
            r: 2 + Math.random() * 2.4
          });
        }
      }

      function launchRocket() {
        const startX = fwW * (0.15 + Math.random() * 0.7);
        const targetY = fwH * (0.14 + Math.random() * 0.34);
        rockets.push({
          x: startX,
          y: fwH + 10,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -(6.5 + Math.random() * 2.5),
          targetY,
          color: fwColors[Math.floor(Math.random() * fwColors.length)]
        });
      }

      burstAt(fwW * 0.3, fwH * 0.28, "#ffd166");
      burstAt(fwW * 0.7, fwH * 0.24, "#ff6b8b");
      launchRocket();
      const rocketTimer = setInterval(launchRocket, 750);
      let storyTimers = [];

      function runStorySequence() {
        storyTimers.forEach(clearTimeout);
        storyTimers = [];
        hideComic();
        if (nyStep1Actions) nyStep1Actions.classList.remove("show");
        if (nyToLetterBtn) nyToLetterBtn.classList.remove("ready-glow");
        if (nyLadder) nyLadder.classList.remove("placed", "wobble");
        if (nyDroppedStar) nyDroppedStar.classList.remove("dropped", "picked-up");
        if (nyHelper1) nyHelper1.classList.remove("arrived", "walking", "bend-down", "hold-ladder", "straining", "celebrating");
        if (nyHelper2) nyHelper2.classList.remove("arrived", "walking", "climb-step-1", "climb-step-2", "straining", "celebrating");
        if (nyArm1) nyArm1.classList.remove("hold-steady", "pass-up", "wave");
        if (nyArm2) nyArm2.classList.remove("reach-up", "reach-bag", "wave");
        digitSlots.forEach(({ card, changed }) => {
          card.classList.remove("glow-done", "slot-thud");
          if (changed) {
            const oldFace = card.querySelector(".ny-old-face");
            const newFace = card.querySelector(".ny-new-face");
            if (oldFace) oldFace.classList.remove("into-bag");
            if (newFace) {
              newFace.classList.add("is-hidden-digit");
              newFace.classList.remove("from-bag");
            }
          }
        });

        // Slow, expressive ~9.2s two-character teamwork choreography:
        const t1 = setTimeout(() => {
          if (nyHelper1) nyHelper1.classList.add("arrived", "walking");
          if (nyHelper2) nyHelper2.classList.add("arrived", "walking");
          if (nyLadder) nyLadder.classList.add("placed");
        }, 300);

        const t2 = setTimeout(() => {
          if (nyHelper1) nyHelper1.classList.remove("walking");
          if (nyHelper2) nyHelper2.classList.remove("walking");
          if (nyDroppedStar) nyDroppedStar.classList.add("dropped");
          playPop();
        }, 2000);

        const t3 = setTimeout(() => {
          if (nyHelper1) nyHelper1.classList.add("bend-down");
          if (nyDroppedStar) {
            nyDroppedStar.classList.remove("dropped");
            nyDroppedStar.classList.add("picked-up");
          }
          if (nyBagEl) {
            nyBagEl.classList.add("bag-pop");
            setTimeout(() => nyBagEl.classList.remove("bag-pop"), 320);
          }
        }, 2900);

        const t4 = setTimeout(() => {
          if (nyHelper1) {
            nyHelper1.classList.remove("bend-down");
            nyHelper1.classList.add("hold-ladder", "walking");
          }
          setTimeout(() => {
            if (nyHelper1) nyHelper1.classList.remove("walking");
            if (nyArm1) nyArm1.classList.add("hold-steady");
          }, 700);
          if (nyHelper2) nyHelper2.classList.add("climb-step-1");
        }, 3800);

        const t5 = setTimeout(() => {
          if (nyHelper2) {
            nyHelper2.classList.remove("climb-step-1");
            nyHelper2.classList.add("climb-step-2", "straining");
          }
          if (nyArm2) nyArm2.classList.add("reach-up");
          showComic("oof! 6 is heavy!");
        }, 4750);

        const t6 = setTimeout(() => {
          if (nyHelper2) nyHelper2.classList.remove("straining");
          if (nyArm2) {
            nyArm2.classList.remove("reach-up");
            nyArm2.classList.add("reach-bag");
          }
          digitSlots.forEach(({ card, changed }) => {
            if (!changed) return;
            const oldFace = card.querySelector(".ny-old-face");
            if (oldFace) oldFace.classList.add("into-bag");
          });
          if (nyBagEl) {
            nyBagEl.classList.add("bag-pop");
            setTimeout(() => nyBagEl.classList.remove("bag-pop"), 350);
          }
          if (nyHelper1) nyHelper1.classList.add("straining");
          showComic("WHOA! 7 is huge!");
          if (nyLadder) nyLadder.classList.add("wobble");
          playPop();
        }, 5900);

        const t7 = setTimeout(() => {
          if (nyLadder) nyLadder.classList.remove("wobble");
          if (nyHelper1) nyHelper1.classList.remove("straining");
          if (nyArm1) {
            nyArm1.classList.remove("hold-steady");
            nyArm1.classList.add("pass-up");
          }
          if (nyArm2) {
            nyArm2.classList.remove("reach-bag");
            nyArm2.classList.add("reach-up");
          }
          digitSlots.forEach(({ card, changed }) => {
            if (changed) {
              const newFace = card.querySelector(".ny-new-face");
              if (newFace) {
                newFace.classList.remove("is-hidden-digit");
                newFace.classList.add("from-bag");
              }
              card.classList.add("slot-thud");
            } else {
              card.classList.add("glow-done");
            }
          });
          showComic("2027! we did it!");
          burstAt(fwW * 0.5, fwH * 0.3, "#ffd166");
          burstAt(fwW * 0.5, fwH * 0.3, "#ff6b8b");
          playChime();
        }, 7150);

        const t8 = setTimeout(() => {
          if (nyHelper2) {
            nyHelper2.classList.remove("climb-step-2");
            nyHelper2.classList.add("climb-step-1");
          }
          if (nyArm2) nyArm2.classList.remove("reach-up");
          if (nyArm1) nyArm1.classList.remove("pass-up");
        }, 8150);

        const t9 = setTimeout(() => {
          hideComic();
          if (nyHelper2) nyHelper2.classList.remove("climb-step-1");
          if (nyArm2) nyArm2.classList.add("wave");
          if (nyArm1) nyArm1.classList.add("wave");
          if (nyHelper1) nyHelper1.classList.add("celebrating");
          if (nyHelper2) nyHelper2.classList.add("celebrating");
          if (nyStep1Actions) nyStep1Actions.classList.add("show");
          if (nyToLetterBtn) nyToLetterBtn.classList.add("ready-glow");
        }, 8850);

        storyTimers = [t1, t2, t3, t4, t5, t6, t7, t8, t9];
      }

      runStorySequence();
      if (nyReplayBtn) {
        nyReplayBtn.addEventListener("click", () => {
          playPop();
          runStorySequence();
        });
      }
      let rafId = null;

      function tickFireworks() {
        fwCtx.fillStyle = "rgba(17, 10, 26, 0.22)";
        fwCtx.fillRect(0, 0, fwW, fwH);

        // Drifting confetti
        for (const c of confetti) {
          c.y += c.vy;
          c.x += c.vx;
          c.rot += c.vRot;
          if (c.y > fwH + 20) {
            c.y = -20;
            c.x = Math.random() * fwW;
          }
          fwCtx.save();
          fwCtx.translate(c.x, c.y);
          fwCtx.rotate(c.rot);
          fwCtx.globalAlpha = 0.75;
          fwCtx.fillStyle = c.color;
          fwCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          fwCtx.restore();
        }

        // Rising rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.x += r.vx;
          r.y += r.vy;
          fwCtx.globalAlpha = 1;
          fwCtx.fillStyle = r.color;
          fwCtx.beginPath();
          fwCtx.arc(r.x, r.y, 3, 0, Math.PI * 2);
          fwCtx.fill();

          if (r.y <= r.targetY) {
            burstAt(r.x, r.y, r.color);
            rockets.splice(i, 1);
          }
        }

        // Burst sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.045;
          s.alpha -= 0.014;
          if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          fwCtx.globalAlpha = s.alpha;
          fwCtx.fillStyle = s.color;
          fwCtx.beginPath();
          fwCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          fwCtx.fill();
        }
        fwCtx.globalAlpha = 1;
        rafId = requestAnimationFrame(tickFireworks);
      }
      tickFireworks();

      stopFireworks = () => {
        storyTimers.forEach(clearTimeout);
        clearInterval(rocketTimer);
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
      };
    }

    sendUpdate(`Happy New Year ${currentYear}!`, `${cfg.herName || "She"} opened ${currentYear}!\nWish shown: "${pickedNyWish}"`);

    if (nyToLetterBtn) {
      nyToLetterBtn.addEventListener("click", () => {
        playPop();
        if (nyStep1) nyStep1.classList.add("hidden");
        if (nyStep2) nyStep2.classList.remove("hidden");
      });
    }

    if (nyDownloadLetterBtn) {
      nyDownloadLetterBtn.addEventListener("click", () => {
        playPop();
        const text = nyLetterTextEl ? nyLetterTextEl.textContent : "";
        downloadKeepsakeCard(
          `Happy New Year ${currentYear}, Mera Cutu`,
          text,
          `New Year Letter | Made with love`,
          `for-mera-cutu-${currentYear}-letter.png`,
          "stickers/sticker-1.webp"
        );
      });
    }

    if (nyContinueBtn) {
      nyContinueBtn.addEventListener("click", () => {
        playChime();
        sendUpdate(`New Year Letter Read!`, `${cfg.herName || "She"} finished reading your ${currentYear} letter and entered her surprises!`);
        if (stopFireworks) stopFireworks();
        if (introScreen) introScreen.classList.remove("hidden");
        newYearScreen.classList.add("fade-out");
        setTimeout(() => {
          newYearScreen.classList.add("hidden");
        }, 420);
      });
    }
  }

  // Gentle Falling Petals / Stars
  const petalLayer = document.getElementById("petal-layer");
  if (petalLayer) {
    for (let i = 0; i < 14; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--dur", `${9 + Math.random() * 8}s`);
      petal.style.setProperty("--delay", `${-Math.random() * 12}s`);
      petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
      petalLayer.appendChild(petal);
    }
  }
  const heroTitleEl = document.querySelector("[data-bind='heroTitle']");
  if (heroTitleEl) heroTitleEl.textContent = pickRandom(cfg.heroTitles, heroTitleEl.textContent);

  const heroSubEl = document.querySelector("[data-bind='heroSubtitle']");
  if (heroSubEl) heroSubEl.textContent = pickRandom(cfg.heroSubtitles, heroSubEl.textContent);

  const questionEl = document.querySelector("[data-bind='questionText']");
  if (questionEl) questionEl.textContent = pickRandom(cfg.questionTexts, questionEl.textContent);

  const yesMsgEl = document.querySelector("[data-bind='yesMessage']");
  if (yesMsgEl) yesMsgEl.textContent = pickRandom(cfg.yesMessages, yesMsgEl.textContent);

  // Cute synthesized Web Audio sounds (zero external assets needed)
  let soundEnabled = true;
  let audioCtx = null;

  function playTone(freq, duration = 0.12, type = "sine", delay = 0) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const startTime = audioCtx.currentTime + delay;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.14, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch {
      // Ignore audio errors if blocked by browser
    }
  }

  function playChime() {
    playTone(523.25, 0.14, "triangle", 0);
    playTone(659.25, 0.14, "triangle", 0.08);
    playTone(783.99, 0.22, "triangle", 0.16);
  }

  function playPop() {
    playTone(620, 0.09, "sine", 0);
    playTone(880, 0.1, "sine", 0.05);
  }

  // Initialize Lucide SVG icons safely
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }
  refreshIcons();

  // Sound & Night Mode toggles
  const soundBtn = document.getElementById("sound-toggle");
  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundBtn.innerHTML = soundEnabled
        ? `<i data-lucide="volume-2" class="icon-sm"></i><span>Sounds On</span>`
        : `<i data-lucide="volume-x" class="icon-sm"></i><span>Muted</span>`;
      refreshIcons();
      if (soundEnabled) playPop();
    });
  }

  const themeBtn = document.getElementById("theme-toggle");
  const NIGHT_KEY = "gf_surprise_night_v1";
  function applyNightMode(isNight) {
    document.body.classList.toggle("night-mode", isNight);
    if (themeBtn) {
      themeBtn.innerHTML = isNight
        ? `<i data-lucide="sun" class="icon-sm"></i><span>Day Mode</span>`
        : `<i data-lucide="moon" class="icon-sm"></i><span>Night Mode</span>`;
      refreshIcons();
    }
  }
  if (storageGet(NIGHT_KEY, "0") === "1") applyNightMode(true);
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = !document.body.classList.contains("night-mode");
      applyNightMode(next);
      storageSet(NIGHT_KEY, next ? "1" : "0");
      playPop();
    });
  }

  // Particle burst helper (uses crisp SVG heart/sparkle/flower icons)
  const particleLayer = document.getElementById("particle-layer");
  const particleIcons = ["heart", "sparkles", "flower-2", "star"];

  function spawnBurst(x, y, count = 12, customIcons = null) {
    const pool = customIcons || particleIcons;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      const iconName = pool[Math.floor(Math.random() * pool.length)];
      p.innerHTML = `<i data-lucide="${iconName}" class="icon-sm icon-fill-pink"></i>`;

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 45 + Math.random() * 85;
      const tx = `${Math.cos(angle) * dist}px`;
      const ty = `${Math.sin(angle) * dist - 20}px`;
      const rot = `${Math.floor(Math.random() * 90 - 45)}deg`;

      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.setProperty("--tx", tx);
      p.style.setProperty("--ty", ty);
      p.style.setProperty("--rot", rot);

      particleLayer.appendChild(p);
      setTimeout(() => p.remove(), 1000);
    }
    refreshIcons();
  }

  // Safe localStorage helpers (never throw in restricted/private contexts)
  function storageGet(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors
    }
  }

  // ============================================================
  // LIVE NOTIFICATION HELPER (/api/notify -> ntfy.sh/cutu, or Discord)
  // ============================================================
  async function sendUpdate(title, message) {
    const notify = cfg.notify || {};
    const discordUrl = (notify.discordWebhookUrl || "").trim();
    let delivered = false;

    if (window.location.protocol.startsWith("http")) {
      try {
        const resp = await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, message })
        });
        if (resp.ok) delivered = true;
      } catch {
        // Ignore offline/network errors
      }
    }

    if (discordUrl) {
      try {
        const resp = await fetch(discordUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: `**${title}**\n${message}` })
        });
        if (resp.ok) delivered = true;
      } catch {
        // Ignore network errors
      }
    }

    return delivered;
  }

  // ============================================================
  // DOWNLOADABLE PNG KEEPSAKE GENERATOR (Auto-sized, No Overlap)
  // ============================================================
  function drawKeepsakeCanvas(headerText, mainText, subText, filename, loadedImg) {
    const canvas = document.createElement("canvas");
    canvas.width = 860;
    const ctx = canvas.getContext("2d");

    const hasImg = Boolean(loadedImg);
    const textCenterX = hasImg ? 545 : 430;
    const maxTextWidth = hasImg ? 420 : 680;
    const isLong = mainText.length > 140;
    const bodyFont = isLong ? "600 20px sans-serif" : "bold 24px sans-serif";
    const lineHeight = isLong ? 30 : 38;

    ctx.font = bodyFont;
    const words = mainText.split(" ");
    const lines = [];
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxTextWidth) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);

    const headerY = 110;
    const bodyStartY = 165;
    const bodyHeight = lines.length * lineHeight;
    canvas.height = Math.max(540, bodyStartY + bodyHeight + 130);

    const grad = ctx.createLinearGradient(0, 0, 860, canvas.height);
    grad.addColorStop(0, "#fff0f5");
    grad.addColorStop(1, "#fff8f3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 860, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#3d2c2e";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(36, 36, 788, canvas.height - 72, 32);
    ctx.fill();
    ctx.stroke();

    if (hasImg) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(68, 120, 250, 250, 24);
      ctx.clip();
      ctx.drawImage(loadedImg, 68, 120, 250, 250);
      ctx.restore();
      ctx.strokeStyle = "#ffb5c5";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(68, 120, 250, 250, 24);
      ctx.stroke();
    }

    ctx.fillStyle = "#ff6b8b";
    ctx.font = "bold 28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(headerText, textCenterX, headerY);

    ctx.fillStyle = "#3d2c2e";
    ctx.font = bodyFont;
    let y = hasImg ? Math.max(bodyStartY, 225 - ((lines.length - 1) * lineHeight) / 2) : bodyStartY;
    for (const l of lines) {
      ctx.fillText(l, textCenterX, y);
      y += lineHeight;
    }

    const todayStr = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    ctx.fillStyle = "#7a5c61";
    ctx.font = "600 18px sans-serif";
    ctx.fillText(`${subText} | ${todayStr}`, 430, canvas.height - 75);

    const link = document.createElement("a");
    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function downloadKeepsakeCard(headerText, mainText, subText, filename, imagePath = null) {
    try {
      if (!imagePath) {
        drawKeepsakeCanvas(headerText, mainText, subText, filename, null);
        return;
      }
      const img = new Image();
      img.onload = () => drawKeepsakeCanvas(headerText, mainText, subText, filename, img);
      img.onerror = () => drawKeepsakeCanvas(headerText, mainText, subText, filename, null);
      img.src = imagePath;
    } catch {
      // Ignore canvas errors if unsupported
    }
  }

  // ============================================================
  // KEEPSAKE BAG & BOUQUET PRELOADER
  // ============================================================
  const keepsakeItems = new Set();
  const keepsakeBagEl = document.getElementById("keepsake-bag");
  const keepsakeListEl = document.getElementById("keepsake-list");

  function addToKeepsakeBag(itemText) {
    keepsakeItems.add(itemText);
    if (!keepsakeBagEl || !keepsakeListEl) return;
    keepsakeListEl.innerHTML = "";
    keepsakeItems.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      keepsakeListEl.appendChild(li);
    });
    keepsakeBagEl.classList.toggle("hidden", keepsakeItems.size === 0);
  }

  function preloadBouquets() {
    const files = [
      "bouquets/pink-roses.jpg",
      "bouquets/lavender-chamomile.jpg",
      "bouquets/tulips-daisy.jpg",
      "bouquets/red-peony.jpg",
      "bouquets/sunflowers.jpg",
      "bouquets/cherry-blossom.jpg",
      "bouquets/hydrangea-pastel.jpg",
      "bouquets/white-lilies.jpg",
      "bouquets/peach-camellia.jpg",
      "bouquets/forget-me-not.jpg",
      "bouquets/coral-dahlia.jpg",
      "bouquets/starlight-orchid.jpg",
      "bouquets/marigold.jpg",
      "bouquets/sweet-pea.jpg",
      "bouquets/ranunculus.jpg",
      "bouquets/berry-carnation.jpg",
      "bouquets/lilac-iris.jpg",
      "bouquets/buttercup-daisy.jpg"
    ];
    files.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }

  // ============================================================
  // ROTATING SURPRISE PACKAGE (Random bundle of 3 on every open)
  // ============================================================
  const VIEW_IDS = [
    "view-hugs-flowers",
    "view-love-jar",
    "view-vouchers",
    "view-mood",
    "view-bubbles",
    "view-question",
    "view-gift-box",
    "view-spin-wheel",
    "view-ascii-art",
    "view-scratch-card",
    "view-open-when"
  ];
  const PACKAGE_SIZE = 3;
  const QUEUE_KEY = "gf_surprise_queue_v2";
  const LAST_KEY = "gf_surprise_last_v2";

  function getPackageViewIds() {
    let queue = [];
    let lastLead = null;
    try {
      queue = JSON.parse(storageGet(QUEUE_KEY, "[]"));
      lastLead = storageGet(LAST_KEY, null);
    } catch {
      queue = [];
    }

    const picked = [];
    while (picked.length < PACKAGE_SIZE) {
      if (!Array.isArray(queue) || queue.length === 0) {
        queue = [...VIEW_IDS].sort(() => Math.random() - 0.5);
        if (picked.length === 0 && queue.length > 1 && queue[queue.length - 1] === lastLead) {
          const swap = queue[0];
          queue[0] = queue[queue.length - 1];
          queue[queue.length - 1] = swap;
        }
      }
      const nextId = queue.pop();
      if (!picked.includes(nextId)) {
        picked.push(nextId);
      }
    }

    storageSet(QUEUE_KEY, JSON.stringify(queue));
    storageSet(LAST_KEY, picked[0]);
    return picked;
  }

  const introScreen = document.getElementById("intro-screen");
  const mainContent = document.getElementById("main-content");
  const openBtn = document.getElementById("open-envelope-btn");
  const pageNav = document.getElementById("page-nav");
  const prevPageBtn = document.getElementById("prev-page-btn");
  const nextPageBtn = document.getElementById("next-page-btn");
  const pageLockHint = document.getElementById("page-lock-hint");
  const messageCardEl = document.getElementById("message-card");

  let pageFlow = [];
  let currentPageIdx = 0;
  const completedPages = new Set();

  function updateNavState() {
    const activeId = pageFlow[currentPageIdx];
    const hasPrev = currentPageIdx > 0;
    const hasNext = currentPageIdx < pageFlow.length - 1;
    const isCompleted = activeId === "message-card" || completedPages.has(activeId);

    if (pageNav) pageNav.classList.toggle("hidden", !hasPrev && !hasNext);
    if (prevPageBtn) prevPageBtn.classList.toggle("hidden", !hasPrev);
    if (nextPageBtn) {
      nextPageBtn.classList.toggle("hidden", !hasNext);
      nextPageBtn.disabled = !isCompleted;
    }
    if (pageLockHint) {
      pageLockHint.classList.toggle("hidden", !hasNext || isCompleted);
    }
  }

  function markPageComplete(pageId) {
    if (!completedPages.has(pageId)) {
      completedPages.add(pageId);
      updateNavState();
    }
  }

  function showPageById(pageId) {
    [...VIEW_IDS, "message-card"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("hidden", id !== pageId);
    });
    updateNavState();
    if (pageId === "view-ascii-art" && typeof startRandomAsciiScene === "function") {
      startRandomAsciiScene(false);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const envelopeWrap = document.getElementById("envelope-wrap");
  const asciiSplash = document.getElementById("ascii-splash");
  const splashTitle = document.getElementById("splash-title");
  const splashCanvas = document.getElementById("splash-canvas");
  const splashCaption = document.getElementById("splash-caption");
  const splashProgressFill = document.getElementById("splash-progress-fill");
  const splashSkipBtn = document.getElementById("splash-skip-btn");

  function playFullScreenAsciiSplash(onDone) {
    const pool = Array.isArray(window.ASCII_SCENES) ? window.ASCII_SCENES : [];
    if (!asciiSplash || !splashCanvas || pool.length === 0) {
      onDone();
      return;
    }

    const nyScene = {
      title: `Happy New Year ${currentYear}!`,
      caption: `Wishing my mera cutu the brightest, happiest ${currentYear}!`,
      frames: [
        `         .     *     .         \n       *   \\   |   /   *       \n     .   --  ( * )  --   .     \n       *   /   |   \\   *       \n   +     .     *     .     +   \n                               \n     HAPPY NEW YEAR ${currentYear}!     `,
        `       +       .       +       \n     .   \\     |     /   .     \n   +   ---  (  +  )  ---   +   \n     .   /     |     \\   .     \n   *   +       .       +   *   \n                               \n   * HAPPY NEW YEAR ${currentYear}! *   `
      ]
    };

    const scene = isNewYearDay ? nyScene : pool[Math.floor(Math.random() * pool.length)];
    let frameIdx = 0;
    if (splashTitle) splashTitle.textContent = scene.title;
    if (splashCaption) splashCaption.textContent = scene.caption;
    splashCanvas.textContent = scene.frames[0] || "";

    asciiSplash.classList.remove("hidden");
    if (splashProgressFill) {
      splashProgressFill.style.width = "0%";
      void splashProgressFill.offsetWidth;
      splashProgressFill.style.width = "100%";
    }

    const animTimer = setInterval(() => {
      if (!scene.frames.length) return;
      frameIdx = (frameIdx + 1) % scene.frames.length;
      splashCanvas.textContent = scene.frames[frameIdx];
    }, 360);

    let finished = false;
    function finishSplash() {
      if (finished) return;
      finished = true;
      clearInterval(animTimer);
      clearTimeout(autoDoneTimer);
      asciiSplash.classList.add("hidden");
      onDone();
    }

    const autoDoneTimer = setTimeout(finishSplash, 6000);
    if (splashSkipBtn) {
      splashSkipBtn.onclick = () => {
        playPop();
        finishSplash();
      };
    }
  }

  openBtn.addEventListener("click", () => {
    playChime();
    preloadBouquets();
    if (envelopeWrap) envelopeWrap.classList.add("opening");
    const rect = openBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);

    // Build a multi-page flow: 3 random interactive pages + the Send Note page at the end
    pageFlow = [...getPackageViewIds(), "message-card"];
    currentPageIdx = 0;
    showPageById(pageFlow[currentPageIdx]);

    setTimeout(() => {
      introScreen.classList.add("fade-out");
      setTimeout(() => {
        introScreen.classList.add("hidden");
        playFullScreenAsciiSplash(() => {
          mainContent.classList.remove("hidden");
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }, 360);
    }, 450);
  });

  if (prevPageBtn) {
    prevPageBtn.addEventListener("click", () => {
      if (currentPageIdx > 0) {
        currentPageIdx -= 1;
        playPop();
        showPageById(pageFlow[currentPageIdx]);
      }
    });
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener("click", () => {
      const activeId = pageFlow[currentPageIdx];
      if (!completedPages.has(activeId)) return;
      if (currentPageIdx < pageFlow.length - 1) {
        currentPageIdx += 1;
        playPop();
        showPageById(pageFlow[currentPageIdx]);
      }
    });
  }

  // ============================================================
  // INTERFACE 1: Virtual Hug & Virtual Bouquet
  // ============================================================
  const HUG_KEY = "gf_surprise_hugs_v1";
  const FLOWER_KEY = "gf_surprise_flowers_v1";
  let hugs = Number(storageGet(HUG_KEY, "0")) || 0;
  let flowers = Number(storageGet(FLOWER_KEY, "0")) || 0;

  const hugBtn = document.getElementById("hug-btn");
  const hugCount = document.getElementById("hug-count");
  const hugAnimBox = document.getElementById("hug-animation-box");
  const hugMsg = document.getElementById("hug-msg");
  if (hugCount) hugCount.textContent = hugs;

  const hugMessages = [
    "Sending the tightest, warmest virtual hug to my mera cutu!",
    "Wrapping my arms around my pookie bachha right now!",
    "A big cozy squeeze for my kuchupuchu across the miles!",
    "Holding my pyara bachha close and never letting go!",
    "Warmest hug delivery straight to my cutiepie!",
    "Squeezing my sonu tight until all your stress melts away!",
    "One giant bear hug delivered with a soft forehead kiss!",
    "Consider yourself officially wrapped in my arms right now, babu!",
    "Sending 10 seconds of pure comfort and warmth to my betu!",
    "No matter how far we are, this hug is 100% real from my heart!",
    "Extra tight squeeze for the cutest girl on the planet!",
    "Catching my mera cutu in a surprise hug right now!",
    "Here is a cozy blanket-level hug just for my sleepy bachha!",
    "Holding you close until your whole mood turns happy happy happy!",
    "Infinite hugs unlocked, starting with this super warm one!",
    "Sending all my warmth straight through the screen to my sonu!",
    "A gentle, lingering hug for my favorite person in the world!",
    "One squeeze for missing you, two squeezes for adoring you!",
    "My arms are always open for my kuchupuchu, anytime!",
    "Warmest comfort hug for my pookie bachha, zero expiration date!",
    "Squeezing all the tiredness out of my cutiepie right now!",
    "Just me hugging my pyara bachha tight across all these miles!"
  ];
  let hugMsgQueue = [];

  if (hugBtn) {
    hugBtn.addEventListener("click", (e) => {
      hugs += 1;
      if (hugCount) hugCount.textContent = hugs;
      storageSet(HUG_KEY, String(hugs));
      if (hugMsg) {
        if (hugMsgQueue.length === 0) {
          hugMsgQueue = [...hugMessages].sort(() => Math.random() - 0.5);
        }
        hugMsg.textContent = hugMsgQueue.pop();
      }
      if (hugAnimBox) {
        hugAnimBox.classList.remove("hidden");
        hugAnimBox.style.animation = "none";
        void hugAnimBox.offsetWidth;
        hugAnimBox.style.animation = "";
      }
      playPop();
      spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || 220, 12);
      markPageComplete("view-hugs-flowers");
      sendUpdate("Virtual Hug!", `${cfg.herName || "She"} sent you a virtual hug! Hugs: ${hugs} | Bouquets: ${flowers}`);
    });
  }

  // Mega Hug Hold-to-Charge Meter
  const megaHugBtn = document.getElementById("mega-hug-btn");
  const megaHugLabel = document.getElementById("mega-hug-label");
  const megaHugFill = document.getElementById("mega-hug-fill");
  let megaProgress = 0;
  let megaTimer = null;

  function stopMegaCharge() {
    if (megaTimer) {
      clearInterval(megaTimer);
      megaTimer = null;
    }
    if (megaProgress < 100) {
      megaProgress = 0;
      if (megaHugFill) megaHugFill.style.width = "0%";
      if (megaHugLabel) megaHugLabel.textContent = "Hold for a Mega Hug (0%)";
    }
  }

  if (megaHugBtn) {
    const startMegaCharge = (e) => {
      e.preventDefault();
      if (megaTimer) return;
      megaProgress = 0;
      megaTimer = setInterval(() => {
        megaProgress = Math.min(100, megaProgress + 5);
        if (megaHugFill) megaHugFill.style.width = `${megaProgress}%`;
        if (megaHugLabel) megaHugLabel.textContent = `Charging Mega Hug... (${megaProgress}%)`;
        if (megaProgress >= 100) {
          clearInterval(megaTimer);
          megaTimer = null;
          if (navigator.vibrate) navigator.vibrate([40, 30, 60]);
          hugs += 3;
          if (hugCount) hugCount.textContent = hugs;
          storageSet(HUG_KEY, String(hugs));
          if (megaHugLabel) megaHugLabel.textContent = "Mega Hug Delivered! (Hold Again)";
          if (hugMsg) hugMsg.textContent = "MEGA HUG DELIVERED! Wrapping my mera cutu in the biggest, warmest squeeze!";
          if (hugAnimBox) hugAnimBox.classList.remove("hidden");
          playChime();
          const rect = megaHugBtn.getBoundingClientRect();
          spawnBurst(rect.left + rect.width / 2, rect.top, 22);
          markPageComplete("view-hugs-flowers");
          addToKeepsakeBag("Mega Hug x3");
          sendUpdate("Mega Hug!", `${cfg.herName || "She"} charged a 100% MEGA HUG! Hugs: ${hugs} | Bouquets: ${flowers}`);
        }
      }, 65);
    };

    megaHugBtn.addEventListener("pointerdown", startMegaCharge);
    megaHugBtn.addEventListener("pointerup", stopMegaCharge);
    megaHugBtn.addEventListener("pointerleave", stopMegaCharge);
    megaHugBtn.addEventListener("pointercancel", stopMegaCharge);
  }

  const flowerBtn = document.getElementById("flower-btn");
  const flowerCount = document.getElementById("flower-count");
  if (flowerCount) flowerCount.textContent = flowers;
  const bouquetBox = document.getElementById("bouquet-box");
  const bouquetArt = document.getElementById("bouquet-art");
  const bouquetTitle = document.getElementById("bouquet-title");
  const bouquetMsg = document.getElementById("bouquet-msg");
  const flowerIcons = ["flower-2", "flower", "sparkles", "heart"];

  // 21 Distinct Random Flower Bouquets (every single bouquet has its own unique image!)
  const BOUQUETS = [
    { name: "Blush Pink Roses", img: "bouquets/pink-roses.jpg", msg: "Soft pink roses picked just for my mera cutu!" },
    { name: "Lavender Dream", img: "bouquets/lavender-chamomile.jpg", msg: "Calming lavender stems for my sleepy pyara bachha!" },
    { name: "Sunbeam Tulips", img: "bouquets/tulips-daisy.jpg", msg: "Bright golden tulips because you're my sunshine, sonu!" },
    { name: "Velvet Red Roses", img: "bouquets/red-peony.jpg", msg: "Classic red roses for the girl who has my whole heart!" },
    { name: "Honeycomb Sunflowers", img: "bouquets/sunflowers.jpg", msg: "Big happy sunflowers to make you happy happy happy!" },
    { name: "Cherry Blossom Bundle", img: "bouquets/cherry-blossom.jpg", msg: "Soft sakura petals floating straight to my kuchupuchu!" },
    { name: "Cotton Candy Hydrangeas", img: "bouquets/hydrangea-pastel.jpg", msg: "Fluffy pastel hydrangeas for my betu!" },
    { name: "White Lily Elegance", img: "bouquets/white-lilies.jpg", msg: "Pure white lilies for the purest heart I know!" },
    { name: "Peach Camellia Wrap", img: "bouquets/peach-camellia.jpg", msg: "Warm peach camellias tied with a coral bow for my gudiya rani!" },
    { name: "Sky Blue Forget-Me-Nots", img: "bouquets/forget-me-not.jpg", msg: "Dreamy blue wildflowers so you never forget how much I adore you!" },
    { name: "Coral Dahlia Bunch", img: "bouquets/coral-dahlia.jpg", msg: "Bright coral dahlias for my favorite smile in the universe!" },
    { name: "Starlight Orchid Wrap", img: "bouquets/starlight-orchid.jpg", msg: "Rare starlight orchids for my one-in-a-million girl!" },
    { name: "Warm Marigold Sunshine", img: "bouquets/marigold.jpg", msg: "Warm golden marigolds to brighten my cutiepie's day!" },
    { name: "Sweet Pea Pastel", img: "bouquets/sweet-pea.jpg", msg: "Pastel sweet peas wrapped in sky-blue paper for mera cutu!" },
    { name: "Strawberry Ranunculus", img: "bouquets/ranunculus.jpg", msg: "Lush strawberry-pink petals for my pookie bachha!" },
    { name: "Berry & Rose Bouquet", img: "bouquets/berry-carnation.jpg", msg: "Deep berry carnations wrapped up for my sonu!" },
    { name: "Dreamy Lilac Iris", img: "bouquets/lilac-iris.jpg", msg: "Soft lilac irises tied with a lavender bow for my kuchupuchu!" },
    { name: "Buttercup & Daisy Meadow", img: "bouquets/buttercup-daisy.jpg", msg: "Fresh meadow daisies picked just for my babu!" },
    { name: "Pressed Garden Rose", img: "stickers/sticker-1.webp", msg: "A timeless pressed rose to keep forever, betu!" },
    { name: "Wildflower Postage Bouquet", img: "stickers/sticker-3.webp", msg: "Sent across the miles like a little love letter for my pookie bachha!" },
    { name: "Dried Lavender Sprig", img: "stickers/sticker-6.webp", msg: "Sweet lavender scent for your cozy nights, mera cutu!" }
  ];
  let bouquetQueue = [];
  let currentBouquet = BOUQUETS[0];

  function buildBouquetHtml(b) {
    return `<img src="${b.img}" alt="${b.name}" />`;
  }

  if (flowerBtn) {
    flowerBtn.addEventListener("click", (e) => {
      flowers += 1;
      if (flowerCount) flowerCount.textContent = flowers;
      storageSet(FLOWER_KEY, String(flowers));

      if (bouquetQueue.length === 0) {
        bouquetQueue = [...BOUQUETS].sort(() => Math.random() - 0.5);
      }
      currentBouquet = bouquetQueue.pop();

      if (bouquetArt) bouquetArt.innerHTML = buildBouquetHtml(currentBouquet);
      if (bouquetTitle) bouquetTitle.textContent = currentBouquet.name;
      if (bouquetMsg) bouquetMsg.textContent = currentBouquet.msg;
      if (bouquetBox) {
        bouquetBox.classList.remove("hidden");
        bouquetBox.style.animation = "none";
        void bouquetBox.offsetWidth;
        bouquetBox.style.animation = "";
      }
      playChime();
      spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || 220, 14, flowerIcons);
      markPageComplete("view-hugs-flowers");
      addToKeepsakeBag(`Bouquet: ${currentBouquet.name}`);
      sendUpdate("Virtual Bouquet!", `${cfg.herName || "She"} picked ${currentBouquet.name}! Bouquets: ${flowers} | Hugs: ${hugs}`);
    });
  }

  const downloadBouquetBtn = document.getElementById("download-bouquet-btn");
  if (downloadBouquetBtn) {
    downloadBouquetBtn.addEventListener("click", () => {
      playPop();
      downloadKeepsakeCard(
        currentBouquet.name,
        currentBouquet.msg,
        `Hugs: ${hugs} | Bouquets: ${flowers}`,
        "for-mera-cutu-bouquet.png",
        currentBouquet.img
      );
    });
  }

  // ============================================================
  // INTERFACE 2: Love Jar (non-repeating shuffle)
  // ============================================================
  const notes = Array.isArray(cfg.loveNotes) && cfg.loveNotes.length
    ? [...cfg.loveNotes]
    : ["You're my favorite person ever 💖"];
  let noteQueue = [];

  const jarBtn = document.getElementById("jar-btn");
  const noteCard = document.getElementById("note-display");
  const noteText = document.getElementById("note-text");
  const downloadNoteBtn = document.getElementById("download-note-btn");
  let currentNote = "";

  function nextNote() {
    if (noteQueue.length === 0) {
      noteQueue = [...notes].sort(() => Math.random() - 0.5);
    }
    return noteQueue.pop();
  }

  if (jarBtn) {
    jarBtn.addEventListener("click", () => {
      playPop();
      currentNote = nextNote();
      noteText.textContent = `"${currentNote}"`;
      noteCard.classList.remove("pop");
      void noteCard.offsetWidth;
      noteCard.classList.add("pop");
      if (downloadNoteBtn) downloadNoteBtn.classList.remove("hidden");

      const rect = jarBtn.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + 30, 12);
      markPageComplete("view-love-jar");
      sendUpdate("Love Jar Note Pulled!", `${cfg.herName || "She"} pulled: "${currentNote}"`);
    });
  }

  if (downloadNoteBtn) {
    downloadNoteBtn.addEventListener("click", () => {
      if (!currentNote) return;
      playPop();
      downloadKeepsakeCard(
        "🫙 Cute Reminder for Mera Cutu",
        `"${currentNote}"`,
        "Saved from your Jar of Cute Reminders 💖",
        "for-mera-cutu-note.png"
      );
    });
  }

  // ============================================================
  // INTERFACE 3: Long-Distance Date Vouchers
  // ============================================================
  const voucherGrid = document.getElementById("voucher-grid");
  const vouchers = Array.isArray(cfg.vouchers) ? cfg.vouchers : [];

  vouchers.forEach((v) => {
    const card = document.createElement("div");
    card.className = "voucher-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.innerHTML = `
      <div class="voucher-inner">
        <div class="voucher-face voucher-front">
          <span class="voucher-icon"><i data-lucide="${v.icon || "ticket"}"></i></span>
          <h3>${v.title}</h3>
          <span class="voucher-tap-hint">Tap to open</span>
        </div>
        <div class="voucher-face voucher-back">
          <span class="voucher-claimed">Unlocked</span>
          <p>${v.detail}</p>
        </div>
      </div>
    `;

    const toggleFlip = () => {
      card.classList.toggle("flipped");
      playPop();
      if (card.classList.contains("flipped")) {
        const rect = card.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        markPageComplete("view-vouchers");
        addToKeepsakeBag(`Voucher: ${v.title}`);
        sendUpdate("Voucher Claimed!", `${cfg.herName || "She"} flipped open: ${v.title}`);
      }
    };

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    voucherGrid.appendChild(card);
  });

  // ============================================================
  // INTERFACE 4: Mood Check-In (25 Random Replies across 5 Moods)
  // ============================================================
  const moodReplies = {
    sleepy: [
      "Go get cozy under your blanket, mera pyara bachha! Call me and fall asleep on call while I talk softly to you.",
      "Close those pretty eyes, my sleepy cutiepie. I'll stay right here on call with you.",
      "Tuck yourself in, mera cutu! Dream sweet things and wake up to my messages.",
      "Sleepy bachha mode is literally the cutest! Rest well and let me guard your sleep on call.",
      "Put your head on the pillow, sonu. Sending a soft forehead kiss for the sweetest dreams."
    ],
    miss: [
      "I miss my kuchupuchu too, SO much! Drop everything and hit call right now, I'm waiting.",
      "Missing you is literally my full-time job, mera cutu! Call me so I can hear your voice.",
      "I was literally just thinking about you, babu! Come on call so we can miss each other together.",
      "Distance is so annoying when all I want is to hug my pookie bachha. Let's video call right now!",
      "Every mile feels way too long today, betu. Sending 1000x cheek kisses until we talk."
    ],
    happy: [
      "HAPPY HAPPY HAPPY! Seeing my cutiepie happy literally makes my whole week!",
      "Your good mood is my favorite thing in the entire universe, mera cutu!",
      "Keep smiling like that, sonu! I'm grinning from ear to ear just knowing you're happy.",
      "Yay! Nothing beats seeing my pyara bachha glow like this!",
      "Protect that smile at all costs, kuchupuchu! Tell me what made you happy today!"
    ],
    attention: [
      "100% of my attention is officially yours right now, sonu! Tell me everything going on in your day.",
      "Reporting for duty, mera cutu! All eyes and ears are completely on you right now.",
      "You never even have to ask, babu! Tell me every tiny detail and I'll listen to every word.",
      "Dropping everything for my pookie bachha! Come spam me or call me right now.",
      "Attention mode activated for my betu! What do you want to talk about first?"
    ],
    overthink: [
      "Hey babu, take a deep breath for me. You're safe, you're loved, and I'm not going anywhere. Call me anytime.",
      "Pause for a second, mera cutu. Whatever your brain is worrying about, we'll handle it together.",
      "I'm right here in your corner, pyara bachha. Let's talk it out softly on call whenever you're ready.",
      "Reminder for my kuchupuchu: you are doing so well, and I'm so proud of you every single day.",
      "Let those heavy thoughts go for a minute, sonu. Sending the warmest, safest hug right to you."
    ]
  };

  const moodButtons = document.querySelectorAll(".mood-pill");
  const moodReply = document.getElementById("mood-reply");
  const moodReplyText = document.getElementById("mood-reply-text");

  moodButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      moodButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.getAttribute("data-mood");
      const options = moodReplies[key] || moodReplies.happy;
      moodReplyText.textContent = pickRandom(options, options[0]);
      moodReply.classList.remove("hidden", "pop");
      void moodReply.offsetWidth;
      moodReply.classList.add("pop");
      playChime();
      spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || 220, 12);
      markPageComplete("view-mood");
      sendUpdate("Mood Check-In", `${cfg.herName || "She"} picked mood: ${btn.textContent.trim()}`);
    });
  });

  // ============================================================
  // INTERFACE 5: Pop the Love Bubbles (6 random from 24+ pool)
  // ============================================================
  const bubbleComplimentPool = [
    "You're the cutest human alive, mera cutu.",
    "Your smile fixes my worst days.",
    "10/10 prettiest eyes ever, cutiepie.",
    "Even when you're quiet, I love listening to every little thing you say, sonu.",
    "My favorite pookie bachha forever.",
    "So proud of you every single day, betu.",
    "Your voice is literally my favorite comfort sound, kuchupuchu.",
    "You look adorable even when you just woke up, babu.",
    "100% of my good moods start with you, pyara bachha.",
    "Nobody else in the world makes me smile like you do.",
    "You're effortlessly pretty inside and out, mera cutu.",
    "My heart still skips a beat when your name pops up on my screen.",
    "Best late-night call partner in the entire universe, sonu.",
    "You deserve every good thing coming your way, cutiepie.",
    "Even on quiet days, just having you on call feels like home.",
    "Your laugh could cure literally any bad mood of mine, babu.",
    "You're my favorite chapter, my favorite person, my favorite everything.",
    "Zero flaws detected, 1000% certified pookie bachha.",
    "Thank you for being so patient, sweet, and wonderful, betu.",
    "Every single moment with my kuchupuchu turns into a core memory.",
    "You're softer than a warm blanket and brighter than the sun.",
    "I'd choose you in every single universe, mera cutu.",
    "Sending a gentle forehead kiss straight to your screen right now.",
    "Forever grateful that I get to call you mine, pyara bachha."
  ];
  const bubbleRewards = [
    "All popped! You officially unlocked 1000x forehead kisses on our next call, mera pyara bachha!",
    "Boom! All 6 popped! Reward unlocked: one extra-long cozy video call tonight, cutiepie!",
    "You got them all, kuchupuchu! Claim your unlimited cheek kisses and warm hugs right now!",
    "100% popped! Officially earned: a custom voice note all about why I adore my sonu!",
    "Every bubble popped! Reward unlocked: tonight's movie night is 100% your pick, babu!",
    "Victory for my pookie bachha! Sending a million forehead kisses across the miles!"
  ];
  const bubbleCompliments = [...bubbleComplimentPool].sort(() => Math.random() - 0.5).slice(0, 6);

  const bubbleGrid = document.getElementById("bubble-grid");
  const bubbleProgress = document.getElementById("bubble-progress");
  const bubbleReward = document.getElementById("bubble-reward");
  let poppedCount = 0;

  bubbleCompliments.forEach((text) => {
    const bubble = document.createElement("button");
    bubble.className = "love-bubble";
    bubble.innerHTML = `<span class="bubble-icon"><i data-lucide="sparkles"></i></span><span>Pop me!</span>`;

    bubble.addEventListener("click", (e) => {
      if (bubble.classList.contains("popped")) return;
      bubble.classList.add("popped");
      bubble.textContent = text;
      poppedCount += 1;
      bubbleProgress.textContent = `Tap every bubble to uncover hidden compliments (${poppedCount}/${bubbleCompliments.length})`;
      playPop();
      spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || 220, 10);

      if (poppedCount === bubbleCompliments.length) {
        if (bubbleReward) {
          const p = bubbleReward.querySelector("p");
          if (p) p.textContent = pickRandom(bubbleRewards, p.textContent);
          bubbleReward.classList.remove("hidden");
        }
        playChime();
        spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 24);
        markPageComplete("view-bubbles");
        sendUpdate("All 6 Bubbles Popped!", `${cfg.herName || "She"} popped all bubbles and unlocked a reward!`);
      }
    });

    bubbleGrid.appendChild(bubble);
  });

  // ============================================================
  // INTERFACE 6: Playful "No" Button Dodge + "Yes" Celebration
  // ============================================================
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const questionArea = document.getElementById("question-area");
  const yesCelebration = document.getElementById("yes-celebration");

  let dodgeCount = 0;
  const noLabels = ["Nice try 😜", "Nope!", "Too slow 💨", "Catch me!", "Okay fine... YES 💖"];

  function dodgeNoButton() {
    dodgeCount += 1;
    playTone(420, 0.08, "sine", 0);

    if (dodgeCount >= 5) {
      noBtn.textContent = noLabels[4];
      noBtn.style.transform = "translate(0, 0)";
      noBtn.classList.remove("secondary-btn");
      noBtn.classList.add("primary-btn");
      noBtn.onclick = celebrateYes;
      return;
    }

    noBtn.textContent = noLabels[Math.min(dodgeCount - 1, noLabels.length - 2)];
    const xOffset = (Math.random() - 0.5) * 180;
    const yOffset = (Math.random() - 0.5) * 80;
    noBtn.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
  }

  function celebrateYes() {
    playChime();
    questionArea.classList.add("hidden");
    yesCelebration.classList.remove("hidden");

    const rect = yesCelebration.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + 20, 24);
    markPageComplete("view-question");
    sendUpdate("She Said YES!", `${cfg.herName || "She"} clicked YES on the official question!`);
  }

  noBtn.addEventListener("mouseenter", dodgeNoButton);
  noBtn.addEventListener("click", dodgeNoButton);
  yesBtn.addEventListener("click", celebrateYes);

  // ============================================================
  // INTERFACE 7: Mystery Gift Box (22 Random Virtual Gifts)
  // ============================================================
  const virtualGifts = [
    { icon: "star", title: "A Star Named After Mera Cutu", desc: "Every time you look at the night sky, remember one star is officially yours." },
    { icon: "headphones", title: "Cozy Rainy-Day Playlist", desc: "Tell me your favorite vibe and I'll make a playlist just for our late-night calls." },
    { icon: "heart", title: "100x Forehead Kisses", desc: "Zero expiration date, redeemable on every single video call." },
    { icon: "film", title: "Double Feature Movie Night", desc: "Two movies back-to-back, you pick both, and I stay on call the whole time." },
    { icon: "moon", title: "Sleep-on-Call VIP Pass", desc: "I stay on call softly talking until my pyara bachha falls fast asleep." },
    { icon: "mic", title: "Secret Voice Note Ramble", desc: "A long voice note telling you 10 reasons why you're my favorite human." },
    { icon: "flower-2", title: "Infinite Digital Garden", desc: "Virtual flowers that never wilt, just for my cutiepie." },
    { icon: "sparkles", title: "Pocket Full of Comfort", desc: "Whenever you feel low, open this and remember I'm always in your corner." },
    { icon: "phone-call", title: "Instant Priority Call", desc: "Skip the line anytime. One text and I'm calling you right away, sonu." },
    { icon: "sun", title: "Good Morning Sunshine Note", desc: "A sweet paragraph waiting for you the moment you wake up tomorrow." },
    { icon: "music", title: "Our Song Dedication", desc: "Pick any song and I'll listen to it on repeat thinking of my kuchupuchu." },
    { icon: "book-open", title: "Bedtime Story on Call", desc: "Get cozy under your blanket and let me read or talk you to sleep." },
    { icon: "smile", title: "Unlimited Compliment Rain", desc: "Redeem for 5 solid minutes of me telling you why you're adorable, babu." },
    { icon: "cloud", title: "Same-Sky Stargazing Date", desc: "We both look outside at the night sky while staying on call together." },
    { icon: "gift", title: "Mystery Future Date IOU", desc: "Good for one unforgettable in-person hangout when the distance ends." },
    { icon: "camera", title: "Goofy Selfie Exchange", desc: "I send you a funny selfie right now, and you send me your cutest smile." },
    { icon: "coffee", title: "Virtual Morning Chai/Coffee", desc: "We make our favorite warm drink and sip together on video call." },
    { icon: "shield", title: "Zero-Stress Safe Space Pass", desc: "Vent about anything at all while I just listen and support my betu." },
    { icon: "compass", title: "Weekend Watch-Party Plan", desc: "You pick a series or show, and we binge episodes together on call." },
    { icon: "feather", title: "Handwritten-Style Love Letter", desc: "I'll write you a long, heartfelt message you can save and reread anytime." },
    { icon: "bell-ring", title: "Random Missing-You Ping", desc: "Expect extra random sweet texts throughout your day tomorrow!" },
    { icon: "award", title: "Official Best Girlfriend Trophy", desc: "Awarded permanently to my pookie bachha with all my love." }
  ];
  let giftQueue = [];
  let currentGift = null;

  const giftBtn = document.getElementById("gift-btn");
  const giftResult = document.getElementById("gift-result");
  const giftResultIcon = document.getElementById("gift-result-icon");
  const giftResultTitle = document.getElementById("gift-result-title");
  const giftResultDesc = document.getElementById("gift-result-desc");
  const downloadGiftBtn = document.getElementById("download-gift-btn");

  if (giftBtn) {
    giftBtn.addEventListener("click", (e) => {
      if (giftQueue.length === 0) {
        giftQueue = [...virtualGifts].sort(() => Math.random() - 0.5);
      }
      currentGift = giftQueue.pop();
      if (giftResultIcon) giftResultIcon.innerHTML = `<i data-lucide="${currentGift.icon}"></i>`;
      if (giftResultTitle) giftResultTitle.textContent = currentGift.title;
      if (giftResultDesc) giftResultDesc.textContent = currentGift.desc;
      if (giftResult) {
        giftResult.classList.remove("hidden", "pop");
        void giftResult.offsetWidth;
        giftResult.classList.add("pop");
      }
      if (downloadGiftBtn) downloadGiftBtn.classList.remove("hidden");
      refreshIcons();
      playChime();
      spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || 220, 16);
      markPageComplete("view-gift-box");
      addToKeepsakeBag(`Gift: ${currentGift.title}`);
      sendUpdate("Virtual Gift Unwrapped!", `${cfg.herName || "She"} unwrapped: ${currentGift.title}`);
    });
  }

  if (downloadGiftBtn) {
    downloadGiftBtn.addEventListener("click", () => {
      if (!currentGift) return;
      playPop();
      downloadKeepsakeCard(
        currentGift.title,
        currentGift.desc,
        "Unwrapped for Mera Cutu",
        "for-mera-cutu-gift.png"
      );
    });
  }

  // ============================================================
  // INTERFACE 8: Spin the Date Wheel
  // ============================================================
  const wheelActivities = [
    "Watch a cozy rom-com together on call!",
    "Tell me 3 random things from your day while I listen!",
    "Fall asleep on call together tonight!",
    "Swap 3 favorite songs and listen together!",
    "10 minutes of nonstop cute compliments!",
    "Play 20 Questions on video call!"
  ];
  const spinWheel = document.getElementById("spin-wheel");
  const spinBtn = document.getElementById("spin-btn");
  const wheelResult = document.getElementById("wheel-result");
  const wheelResultText = document.getElementById("wheel-result-text");
  let wheelDeg = 0;

  if (spinBtn && spinWheel) {
    spinBtn.addEventListener("click", () => {
      const sliceIndex = Math.floor(Math.random() * wheelActivities.length);
      const extraSpin = 1080 + sliceIndex * 60 + Math.floor(Math.random() * 40);
      wheelDeg += extraSpin;
      spinWheel.style.transform = `rotate(${wheelDeg}deg)`;
      spinBtn.disabled = true;
      playPop();

      setTimeout(() => {
        const picked = wheelActivities[sliceIndex];
        if (wheelResultText) wheelResultText.textContent = picked;
        if (wheelResult) {
          wheelResult.classList.remove("hidden", "pop");
          void wheelResult.offsetWidth;
          wheelResult.classList.add("pop");
        }
        playChime();
        spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 16);
        spinBtn.disabled = false;
        markPageComplete("view-spin-wheel");
        addToKeepsakeBag(`Plan: ${picked}`);
        sendUpdate("Date Wheel Spin!", `${cfg.herName || "She"} spun: ${picked}`);
      }, 3000);
    });
  }

  // ============================================================
  // INTERFACE 9: Animated ASCII Art (54 Random Scenes)
  // ============================================================
  const asciiScenes = Array.isArray(window.ASCII_SCENES) ? window.ASCII_SCENES : [];
  let asciiQueue = [];
  let asciiTimer = null;
  let asciiFrameIdx = 0;
  let currentAscii = null;

  const asciiTitleEl = document.getElementById("ascii-title");
  const asciiCaptionEl = document.getElementById("ascii-caption");
  const asciiStageEl = document.getElementById("ascii-stage");
  const asciiCanvasEl = document.getElementById("ascii-canvas");
  const asciiNextBtn = document.getElementById("ascii-next-btn");
  const asciiFullscreenBtn = document.getElementById("ascii-fullscreen-btn");

  function startRandomAsciiScene(fromButton = false) {
    if (!asciiScenes.length || !asciiCanvasEl) return;
    if (asciiTimer) {
      clearInterval(asciiTimer);
      asciiTimer = null;
    }

    if (asciiQueue.length === 0) {
      asciiQueue = [...asciiScenes].sort(() => Math.random() - 0.5);
    }
    currentAscii = asciiQueue.pop();
    asciiFrameIdx = 0;

    if (asciiTitleEl) asciiTitleEl.textContent = currentAscii.title;
    if (asciiCaptionEl) asciiCaptionEl.textContent = currentAscii.caption;
    asciiCanvasEl.textContent = currentAscii.frames[0] || "";

    asciiTimer = setInterval(() => {
      if (!currentAscii || !currentAscii.frames.length) return;
      asciiFrameIdx = (asciiFrameIdx + 1) % currentAscii.frames.length;
      asciiCanvasEl.textContent = currentAscii.frames[asciiFrameIdx];
    }, 380);

    markPageComplete("view-ascii-art");
    addToKeepsakeBag(`ASCII: ${currentAscii.title}`);
    if (fromButton) {
      playPop();
      sendUpdate("ASCII Scene!", `${cfg.herName || "She"} watched ASCII art: ${currentAscii.title}`);
    }
  }

  if (asciiNextBtn) {
    asciiNextBtn.addEventListener("click", () => startRandomAsciiScene(true));
  }

  if (asciiFullscreenBtn && asciiStageEl) {
    asciiFullscreenBtn.addEventListener("click", () => {
      const isFs = asciiStageEl.classList.toggle("fullscreen");
      asciiFullscreenBtn.innerHTML = isFs
        ? `<i data-lucide="minimize-2" class="icon-xs"></i><span>Exit Full Screen</span>`
        : `<i data-lucide="maximize-2" class="icon-xs"></i><span>Full Screen</span>`;
      refreshIcons();
      playPop();
    });
  }

  // ============================================================
  // INTERFACE 10: Scratch-Off Love Card (20+ Random Promises)
  // ============================================================
  const scratchPromises = [
    "Promise: I will always listen to every tiny detail of your day, mera cutu.",
    "Promise: Anytime you need a late-night call to fall asleep, I am right there.",
    "Promise: Unlimited patience, unlimited affection, zero expiration date.",
    "Promise: I'll keep surprising my cutiepie on completely ordinary days.",
    "Promise: You never have to overthink alone, my pyara bachha.",
    "Promise: Movie nights are always your pick whenever you want one.",
    "Promise: I'll always hype you up and remind you how amazing you are.",
    "Promise: Counting every mile until I get to hold your hand for real.",
    "Promise: Soft forehead kisses and warm hugs saved just for my sonu.",
    "Promise: Even on my busiest days, you will always have my time, babu.",
    "Promise: I'll never get tired of hearing your laugh on call.",
    "Promise: You are always safe, heard, and adored with me, betu.",
    "Promise: One day we won't have to say goodnight over a phone screen.",
    "Promise: Whenever you miss me, one text and I'm calling you right away.",
    "Promise: I'll always choose my kuchupuchu, on good days and hard days.",
    "Promise: Fresh virtual flowers whenever you need a little sunshine.",
    "Promise: My pookie bachha gets 100% of my loyalty and warmth forever.",
    "Promise: No matter the distance, you will never feel alone.",
    "Promise: I'll always appreciate your cute little smiles and effort.",
    "Promise: Forever cheering the loudest for you, mera cutu."
  ];
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchSecretEl = document.getElementById("scratch-secret");
  const scratchRevealBtn = document.getElementById("scratch-reveal-btn");
  let scratchDone = false;

  if (scratchCanvas && scratchSecretEl) {
    const pickedPromise = pickRandom(scratchPromises, scratchPromises[0]);
    scratchSecretEl.textContent = pickedPromise;
    const sCtx = scratchCanvas.getContext("2d");

    function initScratchFoil() {
      const grad = sCtx.createLinearGradient(0, 0, 320, 170);
      grad.addColorStop(0, "#f7d794");
      grad.addColorStop(0.5, "#f5cd79");
      grad.addColorStop(1, "#f3a683");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 320, 170);
      sCtx.fillStyle = "#3d2c2e";
      sCtx.font = "bold 20px sans-serif";
      sCtx.textAlign = "center";
      sCtx.fillText("Scratch Here!", 160, 92);
    }
    initScratchFoil();

    function finishScratch() {
      if (scratchDone) return;
      scratchDone = true;
      sCtx.clearRect(0, 0, 320, 170);
      scratchCanvas.style.pointerEvents = "none";
      playChime();
      spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 18);
      markPageComplete("view-scratch-card");
      addToKeepsakeBag("Secret Promise Scratched");
      sendUpdate("Scratch Card Revealed!", `${cfg.herName || "She"} scratched: "${pickedPromise}"`);
    }

    let isScratching = false;
    let scratchMoves = 0;

    function scratchAt(clientX, clientY) {
      if (scratchDone) return;
      const rect = scratchCanvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 320;
      const y = ((clientY - rect.top) / rect.height) * 170;
      sCtx.globalCompositeOperation = "destination-out";
      sCtx.beginPath();
      sCtx.arc(x, y, 22, 0, Math.PI * 2);
      sCtx.fill();
      scratchMoves += 1;
      if (scratchMoves >= 26) finishScratch();
    }

    scratchCanvas.addEventListener("pointerdown", (e) => {
      isScratching = true;
      scratchAt(e.clientX, e.clientY);
    });
    scratchCanvas.addEventListener("pointermove", (e) => {
      if (isScratching) scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener("pointerup", () => { isScratching = false; });
    if (scratchRevealBtn) scratchRevealBtn.addEventListener("click", finishScratch);
  }

  // ============================================================
  // INTERFACE 11: Open When Mini Envelopes (20+ Random Letters)
  // ============================================================
  const openWhenLetters = {
    sad: [
      "Hey mera cutu, wrap yourself in a blanket right now and call me. You don't have to carry anything alone.",
      "I wish I could wipe every tear and give my pyara bachha the tightest hug right now. I'm right here.",
      "Bad days are temporary, but my love for my cutiepie is permanent. Let me cheer you up on call.",
      "Take a slow breath for me, babu. Tell me everything or nothing at all, I just want to be with you.",
      "Sending the gentlest forehead kiss to my sonu. You're stronger than you know and so deeply loved."
    ],
    sleepy: [
      "Close those pretty eyes, my sleepy pookie bachha. Imagine I'm right there holding your hand.",
      "Go get cozy, put me on speaker, and fall asleep while I talk softly to you.",
      "Goodnight, mera cutu. Dream of cute things and wake up knowing someone adores you endlessly.",
      "Sleep well, my betu. Tomorrow is another day of me spoiling you with attention.",
      "Rest your head, kuchupuchu. Sending a soft lullaby vibe and a gentle forehead kiss."
    ],
    miss: [
      "I miss you ten times more, mera cutu! Call me right this second so I can see your face.",
      "Every time you miss me, remember I'm probably staring at my phone waiting for your text too.",
      "Distance is only temporary, cutiepie. Until then, let's hop on video call right now.",
      "Missing my sonu's voice so much! Send me a hi or hit call, I'm all yours.",
      "Even miles apart, my heart is sitting right next to my pyara bachha."
    ],
    smile: [
      "YES! Keep that gorgeous smile right there, mera cutu! It literally fixes my entire day.",
      "Seeing my pookie bachha happy makes me happy happy happy!",
      "Hold onto that good mood, babu! Tell me what made you smile so I can smile too.",
      "Your smile is my favorite sight in the whole world, cutiepie. Never stop glowing!",
      "Screenshot that smile in your heart because you deserve all the happiness, betu."
    ]
  };
  const miniEnvBtns = document.querySelectorAll(".mini-env-btn");
  const openWhenLetter = document.getElementById("open-when-letter");
  const openWhenText = document.getElementById("open-when-text");

  miniEnvBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      miniEnvBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.getAttribute("data-open");
      const list = openWhenLetters[key] || openWhenLetters.miss;
      const letter = pickRandom(list, list[0]);
      if (openWhenText) openWhenText.textContent = letter;
      if (openWhenLetter) {
        openWhenLetter.classList.remove("hidden", "pop");
        void openWhenLetter.offsetWidth;
        openWhenLetter.classList.add("pop");
      }
      playChime();
      spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || 220, 14);
      markPageComplete("view-open-when");
      addToKeepsakeBag(`Opened: ${btn.textContent.trim()}`);
      sendUpdate("Open When Envelope!", `${cfg.herName || "She"} opened: ${btn.textContent.trim()}`);
    });
  });

  // ============================================================
  // SEND A MESSAGE BACK TO ME -> DEDICATED MESSAGE SENT PAGE
  // ============================================================
  const replyForm = document.getElementById("reply-form");
  const replySendBtn = document.getElementById("reply-send-btn");
  const replyInput = document.getElementById("reply-input");
  const messageCard = document.getElementById("message-card");
  const messageSentView = document.getElementById("view-message-sent");
  const sentPreview = document.getElementById("sent-preview");
  const sentRomanticMsg = document.getElementById("sent-romantic-msg");
  const sendAnotherBtn = document.getElementById("send-another-btn");

  const sentHeadingEl = document.getElementById("sent-heading");
  const sentHeadings = [
    "Message Sent Straight to My Heart!",
    "Delivered Right to Someone Who Adores You!",
    "Note Received With the Biggest Smile!",
    "Your Sweet Words Just Made My Whole Day!",
    "Saved Forever in My Heart, Mera Cutu!",
    "Instant Happiness Delivered to Me!",
    "Message Landed Safely in My Heart!",
    "Reading This With Heart Eyes Right Now!",
    "Thank You for Making Me Smile, Cutiepie!",
    "Officially My Favorite Notification Today!",
    "Sent Across the Miles Straight to Me!",
    "My Heart Just Did a Little Happy Dance!",
    "Special Note Unlocked by My Pookie Bachha!",
    "Delivered! Now Expect Extra Love Today!",
    "Your Words Mean Everything to Me, Sonu!",
    "Received With 1000x Forehead Kisses!",
    "Best Part of My Day Just Arrived!",
    "Logged Straight Into My Favorite Memories!",
    "Message Caught With Both Hands, Kuchupuchu!",
    "Smiling Like Crazy Reading Your Note!"
  ];

  const romanticReplies = [
    "I miss you so much too, mera cutu! Sending you 1000x forehead and cheek kisses right through the screen.",
    "Aww my pookie bachha! I'm smiling so big right now, missing you a lot and sending a tight hug and forehead kiss.",
    "Got your note, kuchupuchu! Counting down until our next call, missing you tons and sending sweet cheek kisses.",
    "My pyara bachha is the sweetest! Sending forehead kisses, hand kisses, and all my love to you right now.",
    "Read this with the biggest smile on my face, sonu! I miss you endlessly, come hug me on call soon.",
    "You have no idea how much I needed a note from my cutiepie today! Sending gentle cheek kisses and warm hugs.",
    "Mera bachha is literally the cutest! Missing you a little extra right now, sending a soft forehead kiss.",
    "Every single word from my babu makes my heart melt! Missing you so much, call me whenever you're free.",
    "Just saved this note in my heart forever, betu! Sending you soft hand kisses and a million hugs.",
    "Ugh I miss my kuchupuchu's voice so much! Sending a huge forehead kiss right to you.",
    "You always know how to make me happy happy happy, mera cutu! Missing you tons and sending cheek kisses.",
    "Distance is so unfair because I just want to give my pyara bachha a real forehead kiss right now.",
    "Thank you for writing to me, sonu! You're my whole world, missing you like crazy and sending warm hugs.",
    "My pookie bachha deserves all the love and forehead kisses in the universe! Missing you so much.",
    "Got your cute message, babu! Smiling like an idiot over here, sending sweet cheek kisses and counting the hours till we talk.",
    "Every time you write to me, I fall for you all over again, mera cutu! Missing you so much right now.",
    "I wish I could teleport right next to you and give my cutiepie a real forehead kiss.",
    "Counting every single hour until I get to see your smile on video call, pookie bachha.",
    "You are my favorite thought every morning and every night, sonu. Sending warm hugs.",
    "Sending soft hand kisses and a giant cozy hug straight to my kuchupuchu right now.",
    "Nothing in my day compares to getting a sweet note from my betu! Missing you endlessly.",
    "You make all the distance worth it, my pyara bachha. Sending all my love and cheek kisses."
  ];
  let replyQueue = [];
  let activeViewsBeforeSend = [];

  function nextRomanticReply() {
    if (replyQueue.length === 0) {
      replyQueue = [...romanticReplies].sort(() => Math.random() - 0.5);
    }
    return replyQueue.pop();
  }

  async function handleSendNote(e) {
    if (e) e.preventDefault();
    if (!replyInput) return;
    const msg = replyInput.value.trim();
    if (!msg) {
      replyInput.focus();
      return;
    }

    if (replySendBtn) replySendBtn.disabled = true;
    playChime();

    // Remember which surprise views were open, then switch to the dedicated Message Sent page
    activeViewsBeforeSend = VIEW_IDS.filter((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains("hidden");
    });

    activeViewsBeforeSend.forEach((id) => {
      document.getElementById(id).classList.add("hidden");
    });
    if (messageCardEl) messageCardEl.classList.add("hidden");
    if (pageNav) pageNav.classList.add("hidden");

    if (sentHeadingEl) sentHeadingEl.textContent = pickRandom(sentHeadings, sentHeadingEl.textContent);
    if (sentPreview) sentPreview.textContent = `Your note: "${msg}"`;
    if (sentRomanticMsg) sentRomanticMsg.textContent = nextRomanticReply();
    if (messageSentView) messageSentView.classList.remove("hidden");
    replyInput.value = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
    spawnBurst(window.innerWidth / 2, window.innerHeight / 3, 22, ["heart", "sparkles", "flower-2", "star"]);

    const bucketList = keepsakeItems.size > 0 ? [...keepsakeItems].join(", ") : "None yet";
    const fullNotePayload = `${msg}\n\nKeepsake Bucket: ${bucketList}\nHugs: ${hugs} | Bouquets: ${flowers}`;
    await sendUpdate(`Note from ${cfg.herName || "Her"}`, fullNotePayload);
    if (replySendBtn) replySendBtn.disabled = false;
  }

  if (replyForm) replyForm.addEventListener("submit", handleSendNote);
  if (replySendBtn) replySendBtn.addEventListener("click", handleSendNote);

  sendAnotherBtn.addEventListener("click", () => {
    playPop();
    messageSentView.classList.add("hidden");
    showPageById("message-card");
  });
  refreshIcons();
})();
