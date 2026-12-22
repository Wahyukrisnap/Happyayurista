(() => {
  "use strict";

  const DEFAULT_RECIPIENT = "Ayurista";
  const DEFAULT_SENDER = "Wahyukrisna";
  const WHATSAPP_NUMBER = "6285792731714";

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }
  const STORAGE_KEYS = {
    theme: "taman_romantis_theme_v1",
    favorites: "taman_romantis_favs_v1",
    wishes: "taman_romantis_wishes_v1",
    letterOpen: "taman_romantis_letter_open_v1"
  };

  /* Koleksi 18 gombalan asli berbahasa Indonesia (manis, lucu, bikin salting) */
  const GOMBALAN_LIST = [
    {
      id: "g1",
      category: "manis",
      label: "Manis",
      quote: "Kamu tahu bedanya kamu sama taman bunga di halaman ini website ini bong?",
      punchline: "Kalau taman bunga mekar cuma di musim tertentu, kalau senyum bubong mekar di hatiku setiap hari. walaupun ada badainya tapi taman ini tetap terjagaaa deyymnnn"
    },
    {
      id: "g2",
      category: "salting",
      label: "Bikin Salting",
      quote: "Aku sebenarnya tidak jago membaca maps, apalagi arah mata angin.",
      punchline: "Anehnya, mau sejauh apa pun aku pergi, arah pulangku selalu ketemu pas melihat kamu."
    },
    {
      id: "g3",
      category: "lucu",
      label: "Lucu",
      quote: "Hati-hati ya, aku mau lapor ke petugas taman dulu.",
      punchline: "Soalnya kupu-kupu di sini pada bingung mondar mandir, mana bunga beneran dan mana kamu."
    },
    {
      id: "g4",
      category: "manis",
      label: "Manis",
      quote: "Tahun 2026 memang segera selesai, dan 2027 sudah menunggu di depan pintu.",
      punchline: "Satu-satunya hal yang tidak mau aku ganti di tahun baru cuma satu: orang yang aku genggam tangannya, yaitu kamu aseeeggg be nyak pesu bungo jit ne."
    },
    {
      id: "g5",
      category: "salting",
      label: "Bikin Salting",
      quote: "Coba cek cermin sebentar deh, bongg.",
      punchline: "Nah, itu alasan kenapa aku senyum-senyum sendiri tiap kali notifikasi HP-ku bunyi. apalagi alarm pagi mati dan kamu nelpon pagi pagi bair aku ga lambart kejra kek mekeber jantungku."
    },
    {
      id: "g6",
      category: "lucu",
      label: "Lucu",
      quote: "Katanya kopi bisa bikin orang melek semalaman.",
      punchline: "Padahal cuma baca chat 'udah makan belum?' dari kamu aja, mataku sama hatiku langsung seger. apalagi chatnya singkat, blm, by, y, mls"
    },
    {
      id: "g7",
      category: "manis",
      label: "Manis",
      quote: "Burung-burung di taman ini butuh ranting yang kuat buat istirahat.",
      punchline: "Sama kayak aku, selelah apa pun hari ini, bahumu tetap tempat singgah paling tenang."
    },
    {
      id: "g8",
      category: "salting",
      label: "Bikin Salting",
      quote: "Kalau aku disuruh pilih antara keliling dunia atau duduk berdua sama kamu sambil ngobrol gajelass...",
      punchline: "Aku pilih duduk berdua sama kamu, soalnya duniaku ya lagi duduk di sebelahku."
    },
    {
      id: "g9",
      category: "lucu",
      label: "Lucu",
      quote: "Kamu punya sertifikat tukang parkir tidak sih?",
      punchline: "Soalnya kamu jago banget bikin hatiku berhenti di satu tempat dan tidak mau pindah lagi. yen care bali e metegulll"
    },
    {
      id: "g10",
      category: "manis",
      label: "Manis",
      quote: "Orang bilang bertemu ladybug di taman itu pertanda bakal dapat keberuntungan besar.",
      punchline: "Berarti keberuntunganku sudah cair duluan sejak pertama kali aku kenal kamu."
    },
    {
      id: "g11",
      category: "salting",
      label: "Bikin Salting",
      quote: "Jangan terlalu sering senyum ke kamera ya.",
      punchline: "Nanti galeri HP-ku penuh sama alasan kenapa aku makin jatuh cinta tiap hari."
    },
    {
      id: "g12",
      category: "lucu",
      label: "Lucu",
      quote: "Menurut prakiraan cuaca malam Tahun Baru nanti bakal dingin.",
      punchline: "Untungnya ada kamu, baru ingat namamu aja hatiku sudah langsung hangat.AYURISTA"
    },
    {
      id: "g13",
      category: "manis",
      label: "Manis",
      quote: "Kalau bunga di taman ini butuh matahari supaya tetap tumbuh indah,",
      punchline: "Aku cuma butuh kabarmu setiap pagi supaya semangatku tidak pernah layu."
    },
    {
      id: "g14",
      category: "salting",
      label: "Bikin Salting",
      quote: "Aku sudah menyiapkan daftar resolusi Tahun Baru 2027 yang panjang banget.",
      punchline: "Isinya NGANTENNNN"
    },
    {
      id: "g15",
      category: "lucu",
      label: "Lucu",
      quote: "Kamu tahu tidak kenapa kalender cuma punya 12 bulan?",
      punchline: "Karena kalau ditambah satu bulan lagi, takutnya aku makin kehabisan kata buat bilang betapa cantiknya kamu."
    },
    {
      id: "g16",
      category: "manis",
      label: "Manis",
      quote: "Tidak ada kembang api di malam Tahun Baru yang lebih indah dari caramu tertawa lepas.",
      punchline: "Kembang api cuma menyala beberapa detik, sementara bahagiamu ingin aku jaga selamanya astungkaraaa."
    },
    {
      id: "g17",
      category: "salting",
      label: "Bikin Salting",
      quote: "Maaf ya kalau akhir-akhir ini aku kelihatan sering melamun.",
      punchline: "Habisnya aku lagi sibuk merencanakan banyak hari bahagia bareng kamu di 2027 nanti."
    },
    {
      id: "g18",
      category: "lucu",
      label: "Lucu",
      quote: "Kalau cinta itu ada pajak tahunannya, kayaknya aku bakal jadi wajib pajak paling taat.",
      punchline: "Soalnya tiap hari rasa sayangku ke kamu bunganya naik terus."
    }
  ];

  /* Safe storage wrapper untuk mode privat browser (R-27) */
  let storageAvailable = true;
  const memoryFallback = {};

  function readStore(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      storageAvailable = false;
      return key in memoryFallback ? memoryFallback[key] : fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      storageAvailable = false;
      memoryFallback[key] = value;
      const notice = document.getElementById("storage-notice");
      if (notice) notice.hidden = false;
    }
  }

  /* Personalisasi nama (default Ayurista & Wahyukrisna, opsional via ?untuk=&dari=) */
  function sanitizeName(value, fallback) {
    if (!value) return fallback;
    const cleaned = value.trim().replace(/[<>]/g, "").slice(0, 32);
    return cleaned || fallback;
  }

  const params = new URLSearchParams(window.location.search);
  const recipientName = sanitizeName(params.get("untuk"), DEFAULT_RECIPIENT);
  const senderName = sanitizeName(params.get("dari"), DEFAULT_SENDER);

  function applyPersonalization() {
    document.querySelectorAll("[data-recipient]").forEach((el) => {
      el.textContent = recipientName;
    });
    document.querySelectorAll("[data-sender]").forEach((el) => {
      el.textContent = senderName;
    });
    document.title = `Untuk ${recipientName}, dari ${senderName} | Taman Kecil & Tahun Baru 2027`;

    const waBtn = document.getElementById("btn-wa-reply");
    if (waBtn) {
      const msg = `Hai ${senderName}, aku (${recipientName}) sudah buka taman romantisnya! Bagus banget, terima kasih ya Sayang. Selamat menyambut Tahun Baru 2027!`;
      waBtn.href = buildWhatsAppUrl(msg);
    }
  }

  /* ========================================================================
     Suasana Taman Hidup: Burung Terbang, Kupu-Kupu, Kelopak & Bunga Sentuh
     ======================================================================== */
  const skyLayer = document.getElementById("sky-creatures");
  const petalLayer = document.getElementById("petal-layer");
  const tapBloomLayer = document.getElementById("tap-bloom-layer");

  function createBirdSvg(accentColor, bodyColor) {
    return `
      <svg viewBox="0 0 60 36" width="52" height="32" aria-hidden="true">
        <path d="M8 20 C18 14, 34 14, 46 19 C36 24, 22 25, 8 20 Z" fill="${bodyColor}"/>
        <path d="M44 17 L54 19.5 L44 21 Z" fill="var(--gold)"/>
        <path d="M12 19 L2 14 L5 23 Z" fill="${bodyColor}"/>
        <path class="wing-flap" d="M22 17 C24 3, 35 2, 36 16 C31 19, 25 19, 22 17 Z" fill="${accentColor}"/>
        <circle cx="42" cy="17.8" r="1.3" fill="#1D1A18"/>
      </svg>
    `;
  }

  function createButterflySvg(primaryColor, secondaryColor) {
    return `
      <svg viewBox="0 0 40 36" width="34" height="30" aria-hidden="true">
        <g class="bf-wing-l">
          <path d="M20 17 C11 5, 1 8, 5 18 C7 24, 15 22, 20 19 Z" fill="${primaryColor}"/>
          <path d="M20 19 C13 22, 8 29, 14 31 C18 32, 20 25, 20 21 Z" fill="${secondaryColor}"/>
        </g>
        <g class="bf-wing-r">
          <path d="M20 17 C29 5, 39 8, 35 18 C33 24, 25 22, 20 19 Z" fill="${primaryColor}"/>
          <path d="M20 19 C27 22, 32 29, 26 31 C22 32, 20 25, 20 21 Z" fill="${secondaryColor}"/>
        </g>
        <ellipse cx="20" cy="20" rx="1.6" ry="6.5" fill="var(--ink)"/>
      </svg>
    `;
  }

  function createBloomFlowerSvg(petalColor, innerColor) {
    return `
      <svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
        <circle cx="28" cy="16" r="9.5" fill="${petalColor}"/>
        <circle cx="39" cy="24" r="9.5" fill="${innerColor}"/>
        <circle cx="35" cy="37" r="9.5" fill="${petalColor}"/>
        <circle cx="21" cy="37" r="9.5" fill="${innerColor}"/>
        <circle cx="17" cy="24" r="9.5" fill="${petalColor}"/>
        <circle cx="28" cy="28" r="6" fill="var(--gold)"/>
      </svg>
    `;
  }

  function populateGardenCreatures() {
    if (!skyLayer || !petalLayer) return;

    const birds = [
      { top: "10%", dur: "20s", delay: "-2s", scale: 0.95, reverse: false, accent: "var(--accent)", body: "var(--bird-body)" },
      { top: "22%", dur: "25s", delay: "-11s", scale: 0.82, reverse: true, accent: "var(--gold)", body: "var(--bird-mate)" },
      { top: "16%", dur: "23s", delay: "-17s", scale: 0.78, reverse: false, accent: "var(--petal-pink)", body: "var(--forest)" }
    ];

    birds.forEach((b) => {
      const wrap = document.createElement("div");
      wrap.className = b.reverse ? "flying-bird reverse" : "flying-bird";
      wrap.style.top = b.top;
      wrap.style.setProperty("--dur", b.dur);
      wrap.style.setProperty("--delay", b.delay);
      wrap.style.setProperty("--scale", String(b.scale));
      wrap.innerHTML = createBirdSvg(b.accent, b.body);
      skyLayer.appendChild(wrap);
    });

    const butterflies = [
      { top: "30%", dur: "16s", delay: "-3s", c1: "var(--gold)", c2: "var(--accent-soft)" },
      { top: "54%", dur: "19s", delay: "-9s", c1: "var(--petal-pink)", c2: "var(--gold)" },
      { top: "74%", dur: "21s", delay: "-14s", c1: "var(--gold-soft)", c2: "var(--accent)" }
    ];

    butterflies.forEach((bf) => {
      const wrap = document.createElement("div");
      wrap.className = "flying-butterfly";
      wrap.style.top = bf.top;
      wrap.style.setProperty("--dur", bf.dur);
      wrap.style.setProperty("--delay", bf.delay);
      wrap.innerHTML = createButterflySvg(bf.c1, bf.c2);
      skyLayer.appendChild(wrap);
    });

    /* Kelopak bunga jatuh lembut (berubah jadi kunang-kunang di Mode Senja) */
    for (let i = 0; i < 12; i += 1) {
      const petal = document.createElement("div");
      petal.className = i % 3 === 0 ? "drifting-petal is-cream" : "drifting-petal";
      petal.style.left = `${(i * 8.5 + 3) % 96}%`;
      petal.style.setProperty("--dur", `${9 + (i % 5) * 2.2}s`);
      petal.style.setProperty("--delay", `${-i * 1.1}s`);
      petalLayer.appendChild(petal);
    }
  }

  let bloomCount = 0;
  function spawnBloomAt(clientX, clientY) {
    if (!tapBloomLayer || document.body.classList.contains("motion-paused")) return;
    const palettes = [
      ["var(--accent)", "var(--petal-pink)"],
      ["var(--petal-cream)", "var(--petal-pink)"],
      ["var(--gold-soft)", "var(--accent-soft)"]
    ];
    const [p1, p2] = palettes[bloomCount % palettes.length];
    bloomCount += 1;

    const el = document.createElement("div");
    el.className = "tap-bloom";
    el.style.left = `${clientX}px`;
    el.style.top = `${clientY}px`;
    el.innerHTML = createBloomFlowerSvg(p1, p2);
    tapBloomLayer.appendChild(el);

    window.setTimeout(() => {
      el.remove();
    }, 2900);
  }

  function spawnSkyLanterns(count = 3) {
    if (!tapBloomLayer || document.body.classList.contains("motion-paused")) return;
    for (let i = 0; i < count; i += 1) {
      const lantern = document.createElement("div");
      lantern.className = "floating-lantern";
      lantern.style.left = `${18 + Math.random() * 64}%`;
      lantern.style.animationDelay = `${i * 0.35}s`;
      lantern.innerHTML = `
        <svg viewBox="0 0 34 44" width="34" height="44" aria-hidden="true">
          <path d="M7 10 C7 4, 27 4, 27 10 L25 32 C25 36, 9 36, 9 32 Z" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.5"/>
          <ellipse cx="17" cy="28" rx="5" ry="4" fill="#FFF8EB" opacity="0.85"/>
          <rect x="13" y="34" width="8" height="3" rx="1" fill="var(--bark)"/>
        </svg>
      `;
      tapBloomLayer.appendChild(lantern);
      window.setTimeout(() => lantern.remove(), 7500);
    }
  }

  /* ========================================================================
     Kontrol Tema (Taman Pagi <-> Senja Tahun Baru) & Jeda Animasi (R-39)
     ======================================================================== */
  const btnTheme = document.getElementById("btn-toggle-theme");
  const themeLabel = document.getElementById("theme-label");
  const btnSwitchTwilight = document.getElementById("btn-switch-twilight");
  const metaThemeColor = document.getElementById("meta-theme-color");

  function setTheme(theme) {
    const isTwilight = theme === "twilight";
    document.documentElement.setAttribute("data-theme", isTwilight ? "twilight" : "day");
    writeStore(STORAGE_KEYS.theme, isTwilight ? "twilight" : "day");

    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", isTwilight ? "#111A16" : "#FAF6EE");
    }

    if (btnTheme) {
      btnTheme.setAttribute("aria-pressed", String(isTwilight));
      btnTheme.setAttribute(
        "aria-label",
        isTwilight ? "Kembali ke suasana Taman Pagi" : "Ganti suasana ke Senja Tahun Baru"
      );
      const moonIcon = btnTheme.querySelector(".icon-moon");
      const sunIcon = btnTheme.querySelector(".icon-sun");
      if (moonIcon) moonIcon.toggleAttribute("hidden", isTwilight);
      if (sunIcon) sunIcon.toggleAttribute("hidden", !isTwilight);
    }

    if (themeLabel) {
      themeLabel.textContent = isTwilight ? "Pagi" : "Senja";
    }

    if (btnSwitchTwilight) {
      btnSwitchTwilight.textContent = isTwilight
        ? "Kembali ke Suasana Taman Pagi"
        : "Lihat Suasana Senja Tahun Baru";
    }
  }

  const btnMotion = document.getElementById("btn-toggle-motion");
  const motionLabel = document.getElementById("motion-label");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setMotionPaused(paused) {
    document.body.classList.toggle("motion-paused", paused);
    if (btnMotion) {
      btnMotion.setAttribute("aria-pressed", String(paused));
      btnMotion.setAttribute(
        "aria-label",
        paused ? "Putar kembali animasi taman" : "Jeda animasi taman"
      );
      const pauseIcon = btnMotion.querySelector(".icon-pause");
      const playIcon = btnMotion.querySelector(".icon-play");
      if (pauseIcon) pauseIcon.toggleAttribute("hidden", paused);
      if (playIcon) playIcon.toggleAttribute("hidden", !paused);
    }
    if (motionLabel) {
      motionLabel.textContent = paused ? "Putar" : "Jeda";
    }
  }

  /* ========================================================================
     Interaksi Hero & Surat Cinta
     ======================================================================== */
  const btnOpenEnvelope = document.getElementById("btn-open-envelope");
  const btnPlantFlower = document.getElementById("btn-plant-flower");
  const gardenHint = document.getElementById("garden-hint");
  const btnBreakSeal = document.getElementById("btn-break-seal");
  const letterCover = document.getElementById("letter-envelope-cover");
  const letterBody = document.getElementById("letter-body");
  const btnSendHug = document.getElementById("btn-send-hug");
  const hugFeedback = document.getElementById("hug-feedback");

  function openLoveLetter(shouldScroll) {
    if (letterCover && letterBody) {
      letterCover.hidden = true;
      letterBody.hidden = false;
      letterBody.classList.add("is-revealed");
      writeStore(STORAGE_KEYS.letterOpen, true);
    }
    if (shouldScroll) {
      const target = document.getElementById("surat");
      if (target) target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  }

  let plantedCount = 0;
  function plantGardenBurst() {
    plantedCount += 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 4; i += 1) {
      const x = Math.round(w * (0.15 + Math.random() * 0.7));
      const y = Math.round(h * (0.2 + Math.random() * 0.55));
      window.setTimeout(() => spawnBloomAt(x, y), i * 140);
    }
    if (gardenHint) {
      gardenHint.textContent = `Bunga baru mekar di taman! Sudah ${plantedCount} kali kamu menumbuhkan bunga hari ini.`;
    }
  }

  let hugCount = 0;
  function triggerHugBurst() {
    hugCount += 1;
    plantGardenBurst();
    if (hugFeedback) {
      hugFeedback.textContent = `Peluk hangat terkirim untuk ${senderName} (${hugCount}x). Taman ikut mekar merayakannya!`;
    }
  }

  /* ========================================================================
     Interaksi Kotak Gombalan (Filter, Favorit, Empty State, Copy WhatsApp)
     ======================================================================== */
  let activeFilter = "semua";
  let currentIndex = 0;
  let favoriteIds = new Set(readStore(STORAGE_KEYS.favorites, []));

  const favCountEl = document.getElementById("fav-count");
  const cardWrap = document.getElementById("gombalan-card-wrap");
  const emptyBox = document.getElementById("gombalan-empty");
  const navBar = document.getElementById("gombalan-nav");
  const tagEl = document.getElementById("gombalan-tag");
  const counterEl = document.getElementById("gombalan-counter");
  const quoteEl = document.getElementById("gombalan-quote");
  const punchlineEl = document.getElementById("gombalan-punchline");
  const btnFav = document.getElementById("btn-toggle-fav");
  const favBtnText = document.getElementById("fav-btn-text");
  const btnCopy = document.getElementById("btn-copy-gombal");
  const btnWaGombal = document.getElementById("btn-wa-gombal");
  const copyStatus = document.getElementById("copy-status");
  const btnPrev = document.getElementById("btn-prev-gombal");
  const btnNext = document.getElementById("btn-next-gombal");
  const btnBackToAll = document.getElementById("btn-back-to-all");
  const filterChips = document.querySelectorAll(".filter-chip");

  function getFilteredGombalan() {
    if (activeFilter === "semua") return GOMBALAN_LIST;
    if (activeFilter === "favorit") {
      return GOMBALAN_LIST.filter((item) => favoriteIds.has(item.id));
    }
    return GOMBALAN_LIST.filter((item) => item.category === activeFilter);
  }

  function renderGombalan() {
    if (favCountEl) favCountEl.textContent = String(favoriteIds.size);

    const list = getFilteredGombalan();
    if (list.length === 0) {
      if (cardWrap) cardWrap.hidden = true;
      if (navBar) navBar.hidden = true;
      if (emptyBox) emptyBox.hidden = false;
      return;
    }

    if (cardWrap) cardWrap.hidden = false;
    if (navBar) navBar.hidden = false;
    if (emptyBox) emptyBox.hidden = true;

    if (currentIndex >= list.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = list.length - 1;

    const item = list[currentIndex];
    const isFav = favoriteIds.has(item.id);

    if (tagEl) tagEl.textContent = item.label;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${list.length}`;
    if (quoteEl) quoteEl.textContent = `"${item.quote}"`;
    if (punchlineEl) punchlineEl.textContent = item.punchline;

    if (btnFav) btnFav.setAttribute("aria-pressed", String(isFav));
    if (favBtnText) favBtnText.textContent = isFav ? "Tersimpan di Favorit" : "Simpan Favorit";
    if (btnWaGombal) {
      const waMsg = `Hai ${senderName}, aku suka gombalan ini dari taman kita:\n"${item.quote}"\n${item.punchline}`;
      btnWaGombal.href = buildWhatsAppUrl(waMsg);
    }
  }

  function setFilter(filter) {
    activeFilter = filter;
    currentIndex = 0;
    filterChips.forEach((chip) => {
      const match = chip.dataset.filter === filter;
      chip.classList.toggle("is-active", match);
      chip.setAttribute("aria-selected", String(match));
    });
    renderGombalan();
  }

  async function copyCurrentGombalan() {
    const list = getFilteredGombalan();
    const item = list[currentIndex];
    if (!item || !copyStatus) return;

    const text = `${item.quote}\n${item.punchline}\n(Dari taman kecil ${senderName} untuk ${recipientName})`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copyStatus.textContent = "Gombalan berhasil disalin! Tinggal tempel di chat WhatsApp.";
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "absolute";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      copyStatus.textContent = "Gombalan sudah disalin ke papan klip untuk WhatsApp.";
    }
  }

  /* ========================================================================
     Hitung Mundur Waktu Nyata Menyambut Tahun Baru 2027 (R-17: real clock)
     ======================================================================== */
  const TARGET_NEW_YEAR = new Date("2027-01-01T00:00:00");
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const countdownBox = document.getElementById("countdown-box");
  const celebrationBox = document.getElementById("newyear-celebration");

  function padTwo(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const now = new Date();
    const diff = TARGET_NEW_YEAR.getTime() - now.getTime();

    if (diff <= 0) {
      if (countdownBox) countdownBox.hidden = true;
      if (celebrationBox) celebrationBox.hidden = false;
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    if (cdDays) cdDays.textContent = padTwo(days);
    if (cdHours) cdHours.textContent = padTwo(hours);
    if (cdMins) cdMins.textContent = padTwo(mins);
    if (cdSecs) cdSecs.textContent = padTwo(secs);
  }

  /* ========================================================================
     Formulir Harapan Tahun Baru 2027 (Empty, Loading, Error States - R-27)
     ======================================================================== */
  let savedWishes = readStore(STORAGE_KEYS.wishes, []);
  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const wishError = document.getElementById("wish-error");
  const btnSubmitWish = document.getElementById("btn-submit-wish");
  const wishesEmpty = document.getElementById("wishes-empty");
  const wishesList = document.getElementById("saved-wishes-list");
  const btnWaWishes = document.getElementById("btn-wa-wishes");

  function renderWishes() {
    if (!wishesList || !wishesEmpty) return;
    wishesList.innerHTML = "";

    if (!Array.isArray(savedWishes) || savedWishes.length === 0) {
      wishesEmpty.hidden = false;
      if (btnWaWishes) btnWaWishes.hidden = true;
      return;
    }

    wishesEmpty.hidden = true;
    savedWishes.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "wish-item";

      const p = document.createElement("p");
      p.className = "wish-text";
      p.textContent = entry.text;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-delete-wish";
      delBtn.textContent = "Hapus";
      delBtn.setAttribute("aria-label", `Hapus harapan: ${entry.text.slice(0, 30)}`);
      delBtn.addEventListener("click", () => {
        savedWishes = savedWishes.filter((w) => w.id !== entry.id);
        writeStore(STORAGE_KEYS.wishes, savedWishes);
        renderWishes();
      });

      li.appendChild(p);
      li.appendChild(delBtn);
      wishesList.appendChild(li);
    });

    if (btnWaWishes) {
      const lines = savedWishes.map((w, idx) => `${idx + 1}. ${w.text}`).join("\n");
      const msg = `Hai ${senderName}, ini harapan Tahun Baru 2027 dari ${recipientName}:\n${lines}`;
      btnWaWishes.href = buildWhatsAppUrl(msg);
      btnWaWishes.textContent = `Kirim Harapan ke WhatsApp ${senderName}`;
      btnWaWishes.hidden = false;
    }
  }

  function handleWishSubmit(event) {
    event.preventDefault();
    if (!wishInput || !wishError || !btnSubmitWish) return;

    const value = wishInput.value.trim();
    if (value.length < 4) {
      wishError.textContent = "Tulis harapanmu minimal 4 huruf dulu ya, Sayang.";
      wishError.hidden = false;
      wishInput.setAttribute("aria-invalid", "true");
      wishInput.focus();
      return;
    }

    wishError.hidden = true;
    wishInput.removeAttribute("aria-invalid");

    /* State loading singkat saat menerbangkan lentera harapan */
    btnSubmitWish.disabled = true;
    btnSubmitWish.textContent = "Menerbangkan ke langit taman...";

    window.setTimeout(() => {
      const newWish = {
        id: `w_${Date.now()}`,
        text: value
      };
      savedWishes = [newWish, ...savedWishes].slice(0, 12);
      writeStore(STORAGE_KEYS.wishes, savedWishes);
      wishInput.value = "";
      btnSubmitWish.disabled = false;
      btnSubmitWish.textContent = "Terbangkan Harapan 2027";
      renderWishes();
      spawnSkyLanterns(4);
    }, 360);
  }

  /* ========================================================================
     Inisialisasi Event Listeners
     ======================================================================== */
  function init() {
    applyPersonalization();
    populateGardenCreatures();

    /* Terapkan tema tersimpan */
    const savedTheme = readStore(STORAGE_KEYS.theme, "day");
    setTheme(savedTheme === "twilight" ? "twilight" : "day");

    /* Hormati prefers-reduced-motion */
    if (prefersReduced) {
      setMotionPaused(true);
    }

    /* Pulihkan surat jika sebelumnya sudah dibuka */
    if (readStore(STORAGE_KEYS.letterOpen, false)) {
      openLoveLetter(false);
    }

    if (!storageAvailable) {
      const notice = document.getElementById("storage-notice");
      if (notice) notice.hidden = false;
    }

    if (btnTheme) {
      btnTheme.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "twilight" ? "day" : "twilight";
        setTheme(next);
        if (next === "twilight") spawnSkyLanterns(3);
      });
    }

    if (btnSwitchTwilight) {
      btnSwitchTwilight.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "twilight" ? "day" : "twilight";
        setTheme(next);
        if (next === "twilight") spawnSkyLanterns(4);
      });
    }

    if (btnMotion) {
      btnMotion.addEventListener("click", () => {
        const isPaused = document.body.classList.contains("motion-paused");
        setMotionPaused(!isPaused);
      });
    }

    if (btnOpenEnvelope) {
      btnOpenEnvelope.addEventListener("click", () => openLoveLetter(true));
    }

    if (btnBreakSeal) {
      btnBreakSeal.addEventListener("click", () => {
        openLoveLetter(false);
        plantGardenBurst();
      });
    }

    if (btnPlantFlower) {
      btnPlantFlower.addEventListener("click", plantGardenBurst);
    }

    if (btnSendHug) {
      btnSendHug.addEventListener("click", triggerHugBurst);
    }

    /* Sentuh area kosong taman untuk menumbuhkan bunga */
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("button, a, input, textarea, label, .letter-paper, .gombalan-card, .newyear-panel")) {
        return;
      }
      spawnBloomAt(event.clientX, event.clientY);
    });

    /* Filter & navigasi Gombalan */
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        setFilter(chip.dataset.filter || "semua");
      });
    });

    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        currentIndex -= 1;
        renderGombalan();
      });
    }

    if (btnNext) {
      btnNext.addEventListener("click", () => {
        currentIndex += 1;
        renderGombalan();
      });
    }

    if (btnFav) {
      btnFav.addEventListener("click", () => {
        const list = getFilteredGombalan();
        const item = list[currentIndex];
        if (!item) return;
        if (favoriteIds.has(item.id)) {
          favoriteIds.delete(item.id);
        } else {
          favoriteIds.add(item.id);
        }
        writeStore(STORAGE_KEYS.favorites, Array.from(favoriteIds));
        renderGombalan();
      });
    }

    if (btnCopy) {
      btnCopy.addEventListener("click", copyCurrentGombalan);
    }

    if (btnBackToAll) {
      btnBackToAll.addEventListener("click", () => setFilter("semua"));
    }

    /* Form Harapan Tahun Baru 2027 */
    if (wishForm) {
      wishForm.addEventListener("submit", handleWishSubmit);
    }

    renderGombalan();
    renderWishes();
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  init();
})();
