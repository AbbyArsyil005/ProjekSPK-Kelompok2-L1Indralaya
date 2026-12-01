/* =========================================================
   1. DATASET 25 ALTERNATIF GAME (PERSIS SHEET 'DATASET' EXCEL)
   c1: Price (Cost: 1=Gratis, 2=<100k, 3=100k-200k, 4=200k-500k, 5=500k+)
   c2: Rating (Benefit: 3.2 - 4.9)
   c3: Genre Likability bawaan Excel (Benefit: 2 - 5)
   c4: Multiplayer (Benefit: 1=Solo, 2=Multiplayer, 3=Fleksibel)
   c5: Connection (Benefit: 1=Online, 2=Offline, 3=Fleksibel)
   c6: Monetization (Cost: 1=Bersih/Kosmetik, 2=Toleran, 3=Berat/P2W)
   c7: Duration (Benefit: 1=Lama, 2=Sedang, 3=Singkat)
========================================================= */
const GAMES_DATA = [
  { id: "A1",  name: "Mobile Legends: Bang Bang", genre: "MOBA",         c1: 1, c2: 3.7,  c3: 4.125, c4: 2, c5: 3, c6: 2, c7: 2 },
  { id: "A2",  name: "Roblox",                    genre: "Sandbox",      c1: 1, c2: 4.5,  c3: 4.67,  c4: 3, c5: 1, c6: 2, c7: 2 },
  { id: "A3",  name: "Genshin Impact",            genre: "RPG",          c1: 1, c2: 3.9,  c3: 4.31,  c4: 3, c5: 1, c6: 2, c7: 1 },
  { id: "A4",  name: "Honkai Star Rail",          genre: "RPG",          c1: 1, c2: 3.7,  c3: 4.31,  c4: 1, c5: 1, c6: 2, c7: 1 },
  { id: "A5",  name: "Minecraft",                 genre: "Sandbox",      c1: 3, c2: 4.2,  c3: 4.67,  c4: 3, c5: 3, c6: 1, c7: 2 },
  { id: "A6",  name: "Wuthering Waves",           genre: "RPG",          c1: 1, c2: 4.3,  c3: 4.31,  c4: 3, c5: 1, c6: 2, c7: 1 },
  { id: "A7",  name: "Brawlhalla",                genre: "Action",       c1: 1, c2: 3.4,  c3: 4.29,  c4: 3, c5: 3, c6: 1, c7: 3 },
  { id: "A8",  name: "Identity V",                genre: "Horror",       c1: 1, c2: 3.2,  c3: 5.0,   c4: 2, c5: 1, c6: 2, c7: 3 },
  { id: "A9",  name: "Umamusume: Pretty Derby",   genre: "RPG",          c1: 1, c2: 4.2,  c3: 4.31,  c4: 2, c5: 1, c6: 2, c7: 2 },
  { id: "A10", name: "PUBG",                      genre: "FPS",          c1: 1, c2: 3.9,  c3: 4.55,  c4: 2, c5: 1, c6: 1, c7: 2 },
  { id: "A11", name: "TheoTown",                  genre: "Simulation",   c1: 1, c2: 4.8,  c3: 2.0,   c4: 3, c5: 3, c6: 1, c7: 2 },
  { id: "A12", name: "Reverse:1999",              genre: "RPG",          c1: 1, c2: 4.5,  c3: 4.31,  c4: 1, c5: 1, c6: 2, c7: 2 },
  { id: "A13", name: "Clannad",                   genre: "Visual Novel", c1: 4, c2: 4.8,  c3: 3.0,   c4: 1, c5: 2, c6: 1, c7: 1 },
  { id: "A14", name: "Wordle",                    genre: "Casual",       c1: 1, c2: 4.5,  c3: 4.17,  c4: 1, c5: 1, c6: 1, c7: 3 },
  { id: "A15", name: "Grand Theft Auto V",        genre: "Action",       c1: 5, c2: 4.05, c3: 4.29,  c4: 3, c5: 3, c6: 2, c7: 1 },
  { id: "A16", name: "Red Dead Redemption 2",     genre: "Action",       c1: 5, c2: 4.6,  c3: 4.29,  c4: 3, c5: 3, c6: 1, c7: 1 },
  { id: "A17", name: "Undertale",                 genre: "RPG",          c1: 2, c2: 4.8,  c3: 4.31,  c4: 1, c5: 2, c6: 1, c7: 1 },
  { id: "A18", name: "Magic Chess: Go Go",        genre: "Strategy",     c1: 1, c2: 4.1,  c3: 5.0,   c4: 2, c5: 1, c6: 2, c7: 2 },
  { id: "A19", name: "Light and Night",           genre: "Otome",        c1: 1, c2: 4.9,  c3: 4.0,   c4: 1, c5: 1, c6: 2, c7: 2 },
  { id: "A20", name: "EA SPORTS FC Mobile",       genre: "Sports",       c1: 1, c2: 4.2,  c3: 4.0,   c4: 3, c5: 1, c6: 3, c7: 2 },
  { id: "A21", name: "Hatsune Miku: Colorful Stage!", genre: "Rhythm",   c1: 1, c2: 4.2,  c3: 4.0,   c4: 3, c5: 1, c6: 2, c7: 3 },
  { id: "A22", name: "Forza Horizon 6",           genre: "Racing",       c1: 5, c2: 4.1,  c3: 5.0,   c4: 3, c5: 3, c6: 2, c7: 1 },
  { id: "A23", name: "Library of Ruina",          genre: "Deckbuilding", c1: 3, c2: 4.8,  c3: 5.0,   c4: 1, c5: 2, c6: 1, c7: 2 },
  { id: "A24", name: "Sky: Children of Light",    genre: "Adventure",    c1: 1, c2: 4.7,  c3: 4.5,   c4: 3, c5: 1, c6: 1, c7: 1 },
  { id: "A25", name: "PEAK",                      genre: "Adventure",    c1: 2, c2: 4.6,  c3: 4.5,   c4: 3, c5: 3, c6: 1, c7: 1 }
];

/* =========================================================
   2. KONFIGURASI PERTANYAAN SLIDER (BAHASA USER-FRIENDLY)
========================================================= */
const CRITERIA_CONFIG = [
  {
    key: "c1",
    code: "C1 • Harga Game (Cost)",
    question: "Soal harga game, seberapa hemat kamu?",
    leftLabel: "1 — Bebas, berbayar gas aja",
    rightLabel: "5 — Wajib gratis / gratisan garis keras",
    defaultVal: 3
  },
  {
    key: "c2",
    code: "C2 • Rating & Review (Benefit)",
    question: "Seberapa ngaruh rating & review buatmu?",
    leftLabel: "1 — Nggak peduli kata orang",
    rightLabel: "5 — Harus rating tinggi & bagus",
    defaultVal: 2
  },
  {
    key: "c3",
    code: "C3 • Kesesuaian Genre (Benefit)",
    question: "Seberapa saklek kamu sama genre pilihanmu?",
    leftLabel: "1 — Bebas, genre apa aja masuk",
    rightLabel: "5 — Harus sesuai genre yang kupilih",
    defaultVal: 5
  },
  {
    key: "c4",
    code: "C4 • Fitur Multiplayer (Benefit)",
    question: "Lagi pengen main sendiri atau mabar?",
    leftLabel: "1 — Pengen solo / santai sendiri",
    rightLabel: "5 — Wajib bisa mabar bareng teman",
    defaultVal: 5
  },
  {
    key: "c5",
    code: "C5 • Fleksibilitas Koneksi (Benefit)",
    question: "Gimana kondisi sinyal / kuotamu?",
    leftLabel: "1 — Aman, WiFi/kuota kencang",
    rightLabel: "5 — Butuh yang bisa main offline",
    defaultVal: 1
  },
  {
    key: "c6",
    code: "C6 • Toleransi Monetisasi (Cost)",
    question: "Seberapa anti kamu sama gacha & iklan?",
    leftLabel: "1 — Santai, gacha/top-up gas",
    rightLabel: "5 — Anti pay-to-win & iklan",
    defaultVal: 2
  },
  {
    key: "c7",
    code: "C7 • Fleksibilitas Durasi (Benefit)",
    question: "Punya waktu luang berapa lama buat main?",
    leftLabel: "1 — Banyak waktu, gas grinding",
    rightLabel: "5 — Cuma sebentar / sela-sela sibuk",
    defaultVal: 3
  }
];

// State pilihan genre user (maksimal 2)
let selectedGenres = [];

/* =========================================================
   3. INISIALISASI UI SAAT HALAMAN DIMUAT
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initCarousel();
  renderGenreChips();
  renderSliders();
  updateWeightPercentages();
});


/* =========================================================
   3b. CAROUSEL HALAMAN DEPAN (1 GAMBAR, GESER KIRI/KANAN)
   Gambar diambil dari images/games/A1.jpg ... A25.jpg
========================================================= */
function initCarousel() {
  const track = document.getElementById("carousel-track");
  const viewport = document.getElementById("carousel-viewport");
  const total = GAMES_DATA.length;

  const slideHTML = (g, i, lazy) => `
    <div class="carousel-slide" role="group" aria-label="${i + 1} dari ${total}">
      <img src="${gameImgPath(g)}" alt="${g.name}" draggable="false" ${lazy ? 'loading="lazy"' : ""}>
      <div class="carousel-caption">
        <strong>${g.name}</strong>
        <span>${g.genre}</span>
      </div>
    </div>`;

  // Susunan: [clone terakhir] [1 ... 25] [clone pertama] -> efek melingkar tanpa mundur
  const last = GAMES_DATA[total - 1];
  const first = GAMES_DATA[0];
  track.innerHTML =
    slideHTML(last, total - 1, false) +
    GAMES_DATA.map((g, i) => slideHTML(g, i, i > 1)).join("") +
    slideHTML(first, 0, false);

  let pos = 1;            // posisi di track (1 = gambar pertama asli)
  let busy = false;       // cegah klik/geser beruntun saat animasi berjalan
  let autoTimer = null;

  function setX(p, extraPct = 0) {
    track.style.transform = `translateX(${-p * 100 + extraPct}%)`;
  }

  function jumpTo(p) {
    track.classList.add("no-anim");
    pos = p;
    setX(pos);
    void track.offsetWidth; // paksa reflow agar lompatan tidak beranimasi
    track.classList.remove("no-anim");
  }

  function move(dir) {
    if (busy) return;
    busy = true;
    pos += dir;
    setX(pos);
  }

  // Setelah animasi selesai: kalau sedang di clone, lompat diam-diam ke slide aslinya
  track.addEventListener("transitionend", e => {
    if (e.target !== track) return;
    if (pos === 0) jumpTo(total);
    else if (pos === total + 1) jumpTo(1);
    busy = false;
  });

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => move(1), 4500);
  }
  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
  }

  // Geser dengan jari / mouse (drag)
  let startX = 0, dragging = false, deltaX = 0;
  viewport.addEventListener("pointerdown", e => {
    if (busy) return;
    dragging = true;
    startX = e.clientX;
    deltaX = 0;
    stopAuto();
    track.classList.add("no-anim");
    viewport.classList.add("dragging");
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", e => {
    // Petunjuk kursor: sisi kiri = panah kiri, sisi kanan = panah kanan (tanpa tombol terlihat)
    const r = viewport.getBoundingClientRect();
    viewport.dataset.side = (e.clientX - r.left) < r.width / 2 ? "left" : "right";

    if (!dragging) return;
    deltaX = e.clientX - startX;
    setX(pos, (deltaX / viewport.clientWidth) * 100);
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("no-anim");
    viewport.classList.remove("dragging");

    if (deltaX < -50) move(1);
    else if (deltaX > 50) move(-1);
    else if (Math.abs(deltaX) < 6 && e.type === "pointerup") {
      // Klik/tap tanpa geser: separuh kiri = sebelumnya, separuh kanan = berikutnya
      const r = viewport.getBoundingClientRect();
      setX(pos);
      move((e.clientX - r.left) < r.width / 2 ? -1 : 1);
    } else setX(pos);
    startAuto();
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  // Tombol panah keyboard (hanya saat halaman depan aktif)
  document.addEventListener("keydown", e => {
    if (!document.getElementById("page-intro").classList.contains("active")) return;
    if (e.key === "ArrowLeft") { move(-1); startAuto(); }
    if (e.key === "ArrowRight") { move(1); startAuto(); }
  });

  // Jeda autoplay saat kursor di atas carousel
  const box = document.getElementById("game-carousel");
  box.addEventListener("mouseenter", stopAuto);
  box.addEventListener("mouseleave", startAuto);

  jumpTo(1);
  startAuto();
}

function goToPage(pageId) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderGenreChips() {
  const container = document.getElementById("genre-chips");
  const uniqueGenres = [...new Set(GAMES_DATA.map(g => g.genre))];

  container.innerHTML = uniqueGenres.map(genre => `
    <button type="button" class="genre-chip" data-genre="${genre}" onclick="toggleGenre('${genre}')">
      ${genre}
    </button>
  `).join("");
}

function toggleGenre(genre) {
  const idx = selectedGenres.indexOf(genre);
  if (idx > -1) {
    selectedGenres.splice(idx, 1);
  } else {
    if (selectedGenres.length >= 2) {
      // Hapus pilihan terlama jika sudah memilih 2 genre
      selectedGenres.shift();
    }
    selectedGenres.push(genre);
  }

  document.querySelectorAll(".genre-chip").forEach(btn => {
    const g = btn.getAttribute("data-genre");
    btn.classList.toggle("selected", selectedGenres.includes(g));
  });
}

function renderSliders() {
  const container = document.getElementById("sliders-list");
  container.innerHTML = CRITERIA_CONFIG.map(item => `
    <div class="slider-item">
      <div class="slider-top">
        <div>
          <span class="slider-code">${item.code}</span>
          <span class="slider-question">${item.question}</span>
        </div>
        <div class="slider-badges">
          <span id="val-${item.key}" class="val-badge">${item.defaultVal}</span>
          <span id="weight-${item.key}" class="weight-badge">0%</span>
        </div>
      </div>
      <input 
        type="range" 
        id="input-${item.key}" 
        min="1" 
        max="5" 
        step="1" 
        value="${item.defaultVal}" 
        oninput="handleSliderChange('${item.key}')"
      />
      <div class="slider-labels">
        <span>${item.leftLabel}</span>
        <span>${item.rightLabel}</span>
      </div>
    </div>
  `).join("");
}

function handleSliderChange(key) {
  const val = document.getElementById(`input-${key}`).value;
  document.getElementById(`val-${key}`).textContent = val;
  updateWeightPercentages();
}

function updateWeightPercentages() {
  const rawValues = CRITERIA_CONFIG.map(c => Number(document.getElementById(`input-${c.key}`).value));
  const total = rawValues.reduce((acc, v) => acc + v, 0);

  CRITERIA_CONFIG.forEach((c, idx) => {
    const pct = ((rawValues[idx] / total) * 100).toFixed(1);
    document.getElementById(`weight-${c.key}`).textContent = `W${idx + 1}: ${pct}%`;
  });
}

/* =========================================================
   4. PRESET DEMO CEPAT
========================================================= */
function applyPreset(type) {
  let values = [3, 2, 5, 5, 1, 2, 3];
  selectedGenres = [];
  document.getElementById("filter-free").checked = false;
  document.getElementById("filter-offline").checked = false;

  if (type === "excel") {
    // Persis Responden A di Sheet DATASET Excel (3, 2, 5, 5, 1, 2, 3)
    values = [3, 2, 5, 5, 1, 2, 3];
  } else if (type === "hemat") {
    values = [5, 3, 4, 3, 4, 5, 5];
    selectedGenres = ["RPG", "Action"];
  } else if (type === "hardcore") {
    values = [1, 5, 5, 2, 1, 2, 1];
    selectedGenres = ["RPG", "Adventure"];
  }

  CRITERIA_CONFIG.forEach((c, idx) => {
    const input = document.getElementById(`input-${c.key}`);
    input.value = values[idx];
    document.getElementById(`val-${c.key}`).textContent = values[idx];
  });

  document.querySelectorAll(".genre-chip").forEach(btn => {
    const g = btn.getAttribute("data-genre");
    btn.classList.toggle("selected", selectedGenres.includes(g));
  });

  updateWeightPercentages();
}

/* =========================================================
   5. SIMULASI LOADING & EKSEKUSI PERHITUNGAN MABAC
========================================================= */
function runMabacProcess() {
  const onlyFree = document.getElementById("filter-free").checked;
  const onlyOffline = document.getElementById("filter-offline").checked;

  // Filter awal opsional (Hard Filter)
  let candidates = GAMES_DATA.filter(game => {
    if (onlyFree && game.c1 !== 1) return false;
    if (onlyOffline && game.c5 < 2) return false;
    return true;
  });

  if (candidates.length < 3) {
    alert("Terlalu banyak filter sehingga sisa game kurang dari 3. Matikan salah satu syarat wajib.");
    return;
  }

  goToPage("page-loading");

  const steps = [
    { pct: 25, text: "Tahap 1 & 2: Normalisasi Matriks Keputusan (Cost & Benefit)..." },
    { pct: 55, text: "Tahap 3: Menghitung Matriks Tertimbang V = W × (N + 1)..." },
    { pct: 80, text: "Tahap 4 & 5: Menentukan Batas Area Perkiraan (G) & Jarak (Q)..." },
    { pct: 100, text: "Tahap 6: Menyusun Peringkat Akhir (Si)..." }
  ];

  let stepIdx = 0;
  const bar = document.getElementById("loading-bar");
  const status = document.getElementById("loading-status");
  bar.style.width = "10%";

  const timer = setInterval(() => {
    if (stepIdx < steps.length) {
      bar.style.width = steps[stepIdx].pct + "%";
      status.textContent = steps[stepIdx].text;
      stepIdx++;
    } else {
      clearInterval(timer);
      const result = calculateMABAC(candidates);
      renderResults(result);
      goToPage("page-result");
    }
  }, 420);
}

/* =========================================================
   6. INTI ALGORITMA MABAC (6 TAHAP SESUAI EXCEL)
========================================================= */
function calculateMABAC(candidates) {
  const keys = ["c1", "c2", "c3", "c4", "c5", "c6", "c7"];
  const costKeys = ["c1", "c6"]; // Cost = C1 & C6, sisanya Benefit

  // Tahap 1: Siapkan Matriks X (jika user pilih genre, C3 disesuaikan dinamis: 5 jika cocok, 1 jika tidak)
  const matrixX = candidates.map(game => {
    const dynamicC3 = selectedGenres.length > 0
      ? (selectedGenres.includes(game.genre) ? 5 : 1)
      : game.c3;
    return { ...game, c3: dynamicC3 };
  });

  // Cari Nilai Max dan Min tiap kolom dari matriks aktif
  const maxVals = {};
  const minVals = {};
  keys.forEach(k => {
    const col = matrixX.map(row => row[k]);
    maxVals[k] = Math.max(...col);
    minVals[k] = Math.min(...col);
  });

  // Tahap 2: Normalisasi Matriks (N)
  // Cost: (x - max) / (min - max) | Benefit: (x - min) / (max - min)
  const matrixN = matrixX.map(row => {
    const normRow = { ...row };
    keys.forEach(k => {
      if (maxVals[k] === minVals[k]) {
        normRow[k] = 1;
      } else if (costKeys.includes(k)) {
        normRow[k] = (row[k] - maxVals[k]) / (minVals[k] - maxVals[k]);
      } else {
        normRow[k] = (row[k] - minVals[k]) / (maxVals[k] - minVals[k]);
      }
    });
    return normRow;
  });

  // Hitung Bobot Proporsional W_j = x_j / sum(x)
  const rawWeights = keys.map(k => Number(document.getElementById(`input-${k}`).value));
  const sumRaw = rawWeights.reduce((a, b) => a + b, 0);
  const weights = {};
  keys.forEach((k, i) => {
    weights[k] = rawWeights[i] / sumRaw;
  });

  // Tahap 3: Matriks Tertimbang V_ij = W_j * (N_ij + 1)
  const matrixV = matrixN.map(row => {
    const vRow = { ...row };
    keys.forEach(k => {
      vRow[k] = weights[k] * (row[k] + 1);
    });
    return vRow;
  });

  // Tahap 4: Batas Area Perkiraan G_j = GEOMEAN(V_1j ... V_mj)
  const m = matrixV.length;
  const borderG = {};
  keys.forEach(k => {
    const logSum = matrixV.reduce((acc, row) => acc + Math.log(row[k]), 0);
    borderG[k] = Math.exp(logSum / m);
  });

  // Tahap 5 & 6: Matriks Jarak Q_ij = V_ij - G_j dan Total Skor S_i = SUM(Q_ij)
  const ranked = matrixV.map((vRow, idx) => {
    let scoreSi = 0;
    const qValues = {};
    keys.forEach(k => {
      const q = vRow[k] - borderG[k];
      qValues[k] = q;
      scoreSi += q;
    });
    return {
      ...matrixX[idx],
      qValues,
      scoreSi
    };
  });

  // Urutkan dari Si terbesar ke terkecil
  ranked.sort((a, b) => b.scoreSi - a.scoreSi);

  return { ranked, weights, borderG };
}

/* =========================================================
   7. RENDER PODIUM TOP 3 & LIST PERINGKAT
========================================================= */
function formatPriceLabel(c1) {
  const map = { 1: "Gratis (F2P)", 2: "< Rp 100rb", 3: "100rb - 200rb", 4: "200rb - 500rb", 5: "Rp 500rb+" };
  return map[c1] || "-";
}

function formatConnLabel(c5) {
  const map = { 1: "Online", 2: "Offline", 3: "Offline / Online" };
  return map[c5] || "-";
}

function formatMonetizationLabel(c6) {
  const map = { 1: "Bebas P2W", 2: "Gacha Toleran", 3: "P2W Berat" };
  return map[c6] || "-";
}

// Path gambar tiap game: images/games/A1.jpg ... A25.jpg (sesuai id di dataset)
function gameImgPath(g) {
  return `images/games/${g.id}.jpg`;
}

function renderResults({ ranked, weights, borderG }) {
  const podiumContainer = document.getElementById("podium-section");
  const listContainer = document.getElementById("ranking-list");
  const subtitle = document.getElementById("result-subtitle");

  subtitle.textContent = selectedGenres.length > 0
    ? `Disesuaikan untuk genre favoritmu (${selectedGenres.join(" & ")}) dari ${ranked.length} kandidat game.`
    : `Menampilkan hasil perankingan dari ${ranked.length} alternatif game sesuai bobot prioritasmu.`;

  // Susunan visual podium: Juara 2 (Kiri), Juara 1 (Tengah), Juara 3 (Kanan)
  const top3Order = [
    { game: ranked[1], rank: 2, medalClass: "medal-2", cardClass: "podium-rank-2", label: "Juara #2" },
    { game: ranked[0], rank: 1, medalClass: "medal-1", cardClass: "podium-rank-1", label: "Juara #1 Terbaik" },
    { game: ranked[2], rank: 3, medalClass: "medal-3", cardClass: "podium-rank-3", label: "Juara #3" }
  ];

  podiumContainer.innerHTML = top3Order.map(item => {
    const g = item.game;
    return `
      <div class="podium-card ${item.cardClass}">
        <span class="medal-badge ${item.medalClass}">${item.label}</span>
        
        <!-- TEMPLATE GAMBAR KOSONG UNTUK GAME PODIUM -->
        <div class="podium-img-placeholder">
          <img src="${gameImgPath(g)}" alt="${g.name}" onerror="this.remove()">
          <span>Gambar ${g.name}</span>
          <small>Template Cover #${item.rank}</small>
        </div>

        <span class="podium-genre">${g.genre}</span>
        <h3 class="podium-title">${g.name}</h3>
        <div class="podium-tags">
          <span class="mini-tag">${formatPriceLabel(g.c1)}</span>
          <span class="mini-tag">Rating ${g.c2}</span>
          <span class="mini-tag">${formatConnLabel(g.c5)}</span>
        </div>
        <div class="podium-score">
          Skor Akhir (Si): <strong>${g.scoreSi.toFixed(6)}</strong>
        </div>
      </div>
    `;
  }).join("");

  // Render Peringkat #4 ke bawah
  const restGames = ranked.slice(3);
  listContainer.innerHTML = restGames.map((g, idx) => {
    const rankNum = idx + 4;
    const isUpper = g.scoreSi >= 0;
    return `
      <div class="rank-row ${isUpper ? "upper-zone" : "lower-zone"}">
        <div class="rank-left">
          <div class="rank-num">#${rankNum}</div>
          <div class="rank-info">
            <h4>${g.name} <span class="mini-tag">${g.genre}</span></h4>
            <div class="rank-meta">
              ${formatPriceLabel(g.c1)} &bull; Rating ${g.c2} &bull; ${formatMonetizationLabel(g.c6)} &bull; ${formatConnLabel(g.c5)}
            </div>
          </div>
        </div>
        <div class="rank-right">
          <span class="score-val">${g.scoreSi.toFixed(6)}</span>
          <span class="zone-pill ${isUpper ? "g-plus" : "g-minus"}">
            ${isUpper ? "Area Atas (G+)" : "Area Bawah (G-)"}
          </span>
        </div>
      </div>
    `;
  }).join("");

  // Render Inspector Matriks (Bobot W & Batas Area G)
  const inspContainer = document.getElementById("inspector-content");
  const keys = ["c1", "c2", "c3", "c4", "c5", "c6", "c7"];
  inspContainer.innerHTML = keys.map((k, i) => `
    <div class="insp-cell">
      <strong>Kriteria C${i + 1}</strong>
      <div>Bobot (W${i + 1}): ${weights[k].toFixed(4)}</div>
      <div>Batas (G${i + 1}): ${borderG[k].toFixed(4)}</div>
    </div>
  `).join("");
}

function toggleMatrixInspector() {
  document.getElementById("matrix-inspector").classList.toggle("hidden");
}

function resetAndRestart() {
  applyPreset("excel");
  goToPage("page-intro");
}