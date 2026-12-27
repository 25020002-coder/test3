/* =========================================================
   Giải Tích 1 v2.0 — Logic ứng dụng (100% JS thuần)
   Tích hợp GT1_DATA (285 câu), GT1_TIPS (21 gợi ý, 25 Flashcard,
   49 công thức 5 tập) và GT1_AUDIO (SFX + tiếng mưa)
   ========================================================= */
"use strict";

(function () {
  /* ---------- Dữ liệu & hằng số ---------- */
  const DATA = window.GT1_DATA || { parts: [], questions: [] };
  const TIPS = window.GT1_TIPS || { typeHints: {}, flashcards: [], formulaGroups: [] };
  const PART_IDS = [1, 2, 3, 4, 5];
  const TAB_IDS = ["dashboard", "theory", "practice", "exam"];
  const LEVELS = {
    "de": "Dễ",
    "trung-binh": "Trung bình",
    "kha": "Khá",
    "kho": "Khó",
    "rat-kho": "Rất khó"
  };
  const LEVEL_XP = {
    "de": 10,
    "trung-binh": 15,
    "kha": 20,
    "kho": 30,
    "rat-kho": 40
  };
  const STATUSES = {
    "new": "Chưa làm",
    "understood": "Đã hiểu",
    "review": "Cần xem lại",
    "star": "Đánh dấu sao",
    "weak": "Hàng đợi câu hay sai"
  };
  const GRADES = [
    [1, "Đúng hoàn toàn (1đ)"],
    [0.5, "Làm được một phần (0,5đ)"],
    [0, "Chưa làm được (0đ)"]
  ];
  const PAGE_SIZE = 20;

  const THEME_KEY = "gt1-theme";
  const TAB_KEY = "gt1-tab";
  const PART_KEY = "gt1-part";
  const PROGRESS_KEY = "gt1-progress";
  const FLASH_KEY = "gt1-flashcards";
  const EXAM_KEY = "gt1-exam";
  const HISTORY_KEY = "gt1-history";
  const WEAK_EXAM_KEY = "gt1-weak-exam";
  const META_KEY = "gt1-meta";
  const MODE_KEY = "gt1-practice-mode";

  const questions = (Array.isArray(DATA.questions) ? DATA.questions : [])
    .slice()
    .sort((a, b) => a.id - b.id);
  const questionMap = new Map(questions.map((q) => [q.id, q]));
  const questionById = (id) => questionMap.get(id);

  /* ---------- Tiện ích chung & Lưu trữ an toàn ---------- */
  function saveValue(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      const warn = document.getElementById("storage-warning");
      if (warn) warn.hidden = false;
      return false;
    }
  }

  function readValue(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function readJson(key, fallback) {
    try {
      const raw = readValue(key);
      if (raw === null) return fallback;
      const parsed = JSON.parse(raw);
      return parsed === null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function playAudio(method, arg) {
    try {
      if (window.GT1_AUDIO && typeof window.GT1_AUDIO[method] === "function") {
        return window.GT1_AUDIO[method](arg);
      }
    } catch (e) { /* bỏ qua nếu trình duyệt chặn âm thanh */ }
    return undefined;
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }

  function plain(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function button(text, className, onClick) {
    const node = element("button", className, text);
    node.type = "button";
    if (onClick) node.addEventListener("click", onClick);
    return node;
  }

  function fillSelect(select, allLabel, entries) {
    const current = select.value;
    select.textContent = "";
    select.add(new Option(allLabel, ""));
    entries.forEach(([value, label]) => select.add(new Option(label, value)));
    select.value = entries.some(([value]) => String(value) === current) ? current : "";
  }

  function formatScore(value) {
    return Number(value || 0).toLocaleString("vi-VN", { maximumFractionDigits: 2 });
  }

  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function getYesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  /* ---------- Toast thông báo ---------- */
  const toastContainer = document.getElementById("toast-container");
  function showToast(message, variant) {
    if (!toastContainer) return;
    const node = element("div", "toast" + (variant ? " toast-" + variant : ""), message);
    toastContainer.appendChild(node);
    setTimeout(() => {
      node.style.opacity = "0";
      node.style.transition = "opacity 0.25s ease";
      setTimeout(() => node.remove(), 260);
    }, 3400);
  }

  /* ---------- Trạng thái lưu trữ chính ---------- */
  let progress = readJson(PROGRESS_KEY, {});
  if (!progress || typeof progress !== "object" || Array.isArray(progress)) progress = {};

  let flashProgress = readJson(FLASH_KEY, {});
  if (!flashProgress || typeof flashProgress !== "object" || Array.isArray(flashProgress)) flashProgress = {};

  let historyList = readJson(HISTORY_KEY, []);
  if (!Array.isArray(historyList)) historyList = [];

  let weakExamMap = readJson(WEAK_EXAM_KEY, {});
  if (!weakExamMap || typeof weakExamMap !== "object" || Array.isArray(weakExamMap)) weakExamMap = {};

  let meta = readJson(META_KEY, { streak: 0, lastDate: "", unlockedBadges: [] });
  if (!meta || typeof meta !== "object") meta = { streak: 0, lastDate: "", unlockedBadges: [] };
  if (!Array.isArray(meta.unlockedBadges)) meta.unlockedBadges = [];

  let currentPartId = Number(readValue(PART_KEY));
  if (!PART_IDS.includes(currentPartId)) currentPartId = 1;

  function getRecord(id) {
    return progress[id] || { status: "new", star: false, note: "" };
  }

  function updateRecord(id, changes) {
    progress[id] = Object.assign({}, getRecord(id), changes);
    saveValue(PROGRESS_KEY, JSON.stringify(progress));
  }

  function getWeakQuestionIds() {
    const set = new Set();
    questions.forEach((q) => {
      const rec = getRecord(q.id);
      if (rec.status === "review") set.add(q.id);
      if (weakExamMap[q.id] !== undefined && weakExamMap[q.id] < 1) set.add(q.id);
    });
    return set;
  }

  function touchActivity() {
    const today = getTodayStr();
    if (meta.lastDate !== today) {
      if (meta.lastDate === getYesterdayStr()) {
        meta.streak = (meta.streak || 0) + 1;
      } else {
        meta.streak = 1;
      }
      meta.lastDate = today;
      saveValue(META_KEY, JSON.stringify(meta));
    }
    checkBadges(true);
  }

  function getEffectiveStreak() {
    if (!meta.lastDate) return 0;
    if (meta.lastDate === getTodayStr() || meta.lastDate === getYesterdayStr()) {
      return meta.streak || 0;
    }
    return 0;
  }

  /* ---------- 3 Giao diện màu (Light / Sepia / Dark) ---------- */
  const themeButtons = Array.from(document.querySelectorAll("[data-theme-set]"));

  function applyTheme(theme) {
    const valid = theme === "dark" || theme === "sepia" ? theme : "light";
    document.documentElement.setAttribute("data-theme", valid);
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeSet === valid));
    });
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.themeSet;
      applyTheme(next);
      saveValue(THEME_KEY, next);
      playAudio("playClick");
    });
  });

  /* ---------- Đồng hồ Pomodoro mini ---------- */
  const pomoModeBtn = document.getElementById("pomo-mode");
  const pomoDisplay = document.getElementById("pomo-display");
  const pomoToggleBtn = document.getElementById("pomo-toggle");
  const pomoResetBtn = document.getElementById("pomo-reset");

  let pomoMode = "work"; /* "work" = 25p, "break" = 5p */
  let pomoSeconds = 25 * 60;
  let pomoTimer = null;

  function renderPomodoro() {
    const mm = String(Math.floor(pomoSeconds / 60)).padStart(2, "0");
    const ss = String(pomoSeconds % 60).padStart(2, "0");
    pomoDisplay.textContent = mm + ":" + ss;
    pomoModeBtn.textContent = pomoMode === "work" ? "Học" : "Nghỉ";
    pomoModeBtn.classList.toggle("break-mode", pomoMode === "break");
    pomoToggleBtn.textContent = pomoTimer ? "⏸" : "▶";
    pomoToggleBtn.setAttribute("aria-label", pomoTimer ? "Tạm dừng Pomodoro" : "Bắt đầu Pomodoro");
  }

  function stopPomodoro() {
    if (pomoTimer) {
      clearInterval(pomoTimer);
      pomoTimer = null;
    }
    renderPomodoro();
  }

  function resetPomodoro() {
    stopPomodoro();
    pomoSeconds = (pomoMode === "work" ? 25 : 5) * 60;
    renderPomodoro();
  }

  pomoModeBtn.addEventListener("click", () => {
    pomoMode = pomoMode === "work" ? "break" : "work";
    resetPomodoro();
    playAudio("playClick");
  });

  pomoToggleBtn.addEventListener("click", () => {
    playAudio("playClick");
    if (pomoTimer) {
      stopPomodoro();
      return;
    }
    pomoTimer = setInterval(() => {
      pomoSeconds = Math.max(0, pomoSeconds - 1);
      renderPomodoro();
      if (pomoSeconds === 0) {
        stopPomodoro();
        playAudio("playBell");
        if (pomoMode === "work") {
          showToast("Hết 25 phút tập trung! Nghỉ ngơi 5 phút nhé 🔔", "ok");
          pomoMode = "break";
        } else {
          showToast("Hết giờ nghỉ! Sẵn sàng quay lại phiên học 25 phút 🚀", "ok");
          pomoMode = "work";
        }
        pomoSeconds = (pomoMode === "work" ? 25 : 5) * 60;
        renderPomodoro();
      }
    }, 1000);
    renderPomodoro();
  });

  pomoResetBtn.addEventListener("click", () => {
    playAudio("playClick");
    resetPomodoro();
  });

  /* ---------- Cụm điều khiển Âm thanh & Tiếng mưa ---------- */
  const sfxToggleBtn = document.getElementById("sfx-toggle");
  const rainToggleBtn = document.getElementById("rain-toggle");
  const rainVolInput = document.getElementById("rain-volume");

  function syncAudioUI() {
    const sfxOn = window.GT1_AUDIO ? window.GT1_AUDIO.isEnabled() : false;
    const rainOn = window.GT1_AUDIO ? window.GT1_AUDIO.isRainPlaying() : false;
    sfxToggleBtn.setAttribute("aria-pressed", String(sfxOn));
    sfxToggleBtn.textContent = sfxOn ? "🔊" : "🔇";
    rainToggleBtn.setAttribute("aria-pressed", String(rainOn));
    rainVolInput.disabled = !window.GT1_AUDIO;
    if (window.GT1_AUDIO) {
      rainVolInput.value = String(Math.round(window.GT1_AUDIO.getRainVolume() * 100));
    }
  }

  sfxToggleBtn.addEventListener("click", () => {
    if (!window.GT1_AUDIO) {
      showToast("Chưa nạp file audio.js", "warn");
      return;
    }
    window.GT1_AUDIO.toggle();
    syncAudioUI();
  });

  rainToggleBtn.addEventListener("click", () => {
    if (!window.GT1_AUDIO) {
      showToast("Chưa nạp file audio.js", "warn");
      return;
    }
    const playing = window.GT1_AUDIO.toggleRain();
    syncAudioUI();
    showToast(playing ? "Đã bật tiếng mưa nền tập trung 🌧️" : "Đã tắt tiếng mưa nền");
  });

  rainVolInput.addEventListener("input", () => {
    if (!window.GT1_AUDIO) return;
    window.GT1_AUDIO.setRainVolume(Number(rainVolInput.value) / 100);
  });

  /* ---------- Điều hướng 4 Tab chính ---------- */
  const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
  let activeTab = "dashboard";

  function showTab(name) {
    const target = TAB_IDS.includes(name) ? name : "dashboard";
    activeTab = target;
    tabButtons.forEach((btn) => {
      const selected = btn.dataset.tab === target;
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById("panel-" + btn.dataset.tab);
      if (panel) panel.hidden = !selected;
    });
    saveValue(TAB_KEY, target);
    if (target === "dashboard") renderDashboard();
    if (target === "practice") {
      renderProgress();
      renderPracticeView();
    }
    if (target === "exam") {
      updateExamWeakBadge();
      updateExamInfo();
      renderHistory();
    }
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      playAudio("playClick");
      showTab(btn.dataset.tab);
    });
    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = tabButtons[(idx + step + tabButtons.length) % tabButtons.length];
      showTab(next.dataset.tab);
      next.focus();
    });
  });

  /* ---------- Tính toán XP, Level & Huy hiệu ---------- */
  const LEVEL_TITLES = [
    "Tân binh Giải Tích",
    "Người tập Đạo hàm",
    "Thợ săn Khai triển",
    "Kỵ sĩ Tiệm cận",
    "Chuyên gia Trung bình",
    "Cao thủ Bất đẳng thức",
    "Bậc thầy Giải Tích 1",
    "Huyền thoại 285 câu"
  ];

  function computeXP() {
    let xp = 0;
    questions.forEach((q) => {
      if (getRecord(q.id).status === "understood") {
        xp += LEVEL_XP[q.difficulty] || 15;
      }
    });
    Object.values(flashProgress).forEach((st) => {
      if (st === "learned") xp += 5;
    });
    historyList.forEach((entry) => {
      xp += 25 + Math.round((entry.score || 0) * 5);
    });
    return xp;
  }

  function getBadgeDefinitions() {
    const understoodIds = new Set(
      questions.filter((q) => getRecord(q.id).status === "understood").map((q) => q.id)
    );
    const partDone = (pid) => {
      const inPart = questions.filter((q) => q.partId === pid);
      return inPart.length > 0 && inPart.every((q) => understoodIds.has(q.id));
    };
    const ratKhoDone = questions.filter(
      (q) => q.difficulty === "rat-kho" && understoodIds.has(q.id)
    ).length;
    const learnedFlash = Object.values(flashProgress).filter((v) => v === "learned").length;
    const bestExam = historyList.reduce((mx, e) => Math.max(mx, Number(e.score || 0)), 0);

    return [
      { id: "first-5", icon: "🌱", title: "Khởi động", desc: "Hiểu ít nhất 5 câu", ok: understoodIds.size >= 5 },
      { id: "done-30", icon: "⚡", title: "Tăng tốc", desc: "Hiểu ít nhất 30 câu", ok: understoodIds.size >= 30 },
      { id: "done-100", icon: "🚀", title: "Vượt mốc 100", desc: "Hiểu ít nhất 100 câu", ok: understoodIds.size >= 100 },
      { id: "streak-3", icon: "🔥", title: "Bền bỉ", desc: "Giữ chuỗi học 3 ngày", ok: getEffectiveStreak() >= 3 },
      { id: "part-1", icon: "📘", title: "Bậc thầy Tập 1", desc: "Hoàn thành 100% Tập 1", ok: partDone(1) },
      { id: "part-2", icon: "📗", title: "Sát thủ Taylor", desc: "Hoàn thành 100% Tập 2", ok: partDone(2) },
      { id: "hard-3", icon: "💎", title: "Chinh phục Rất khó", desc: "Hiểu 3 câu Rất khó", ok: ratKhoDone >= 3 },
      { id: "flash-15", icon: "🧠", title: "Trí nhớ siêu phàm", desc: "Thuộc 15 thẻ Flashcard", ok: learnedFlash >= 15 },
      { id: "exam-8", icon: "🏆", title: "Điểm cao Phòng thi", desc: "Đạt ≥ 8/10 một bài thi", ok: bestExam >= 8 }
    ];
  }

  function checkBadges(notify) {
    const defs = getBadgeDefinitions();
    let changed = false;
    defs.forEach((b) => {
      if (b.ok && !meta.unlockedBadges.includes(b.id)) {
        meta.unlockedBadges.push(b.id);
        changed = true;
        if (notify) {
          showToast("Mở khóa huy hiệu mới: " + b.icon + " " + b.title + "!", "ok");
        }
      }
    });
    if (changed) saveValue(META_KEY, JSON.stringify(meta));
    return defs;
  }

  /* ---------- TAB 1: DASHBOARD (TỔNG QUAN) ---------- */
  let heatmapPart = 0; /* 0 = Tất cả */

  function getDailyQuestion() {
    if (!questions.length) return null;
    const today = getTodayStr();
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
      hash = (hash * 31 + today.charCodeAt(i)) % 1000003;
    }
    return questions[hash % questions.length];
  }

  function jumpToQuestion(qId, useFocus) {
    if (exam && !exam.submitted) {
      showToast("Đang có bài kiểm tra chưa nộp — hãy nộp hoặc hủy bài trước.", "warn");
      showTab("exam");
      return;
    }
    filterPart.value = "";
    fillTypes();
    filterType.value = "";
    filterLevel.value = "";
    filterStatus.value = "";
    filterSearch.value = String(qId);
    visibleLimit = PAGE_SIZE;
    focusIndex = 0;
    if (useFocus) setPracticeMode("focus");
    showTab("practice");
    renderPracticeView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToTypePractice(typeId) {
    if (exam && !exam.submitted) {
      showToast("Đang có bài kiểm tra chưa nộp — hãy nộp hoặc hủy bài trước.", "warn");
      showTab("exam");
      return;
    }
    filterPart.value = "";
    fillTypes();
    filterType.value = String(typeId);
    filterLevel.value = "";
    filterStatus.value = "";
    filterSearch.value = "";
    visibleLimit = PAGE_SIZE;
    focusIndex = 0;
    showTab("practice");
    renderPracticeView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHeatmap() {
    const filterBox = document.getElementById("heatmap-part-filter");
    const grid = document.getElementById("heatmap-grid");
    filterBox.textContent = "";
    grid.textContent = "";

    const opts = [[0, "Tất cả (" + questions.length + ")"]].concat(
      PART_IDS.map((pid) => {
        const cnt = questions.filter((q) => q.partId === pid).length;
        return [pid, "Tập " + pid + " (" + cnt + ")"];
      })
    );
    opts.forEach(([val, label]) => {
      const chip = button(label, "btn btn-sm", () => {
        heatmapPart = val;
        renderHeatmap();
      });
      chip.setAttribute("aria-pressed", String(heatmapPart === val));
      if (heatmapPart === val) chip.classList.add("primary");
      filterBox.appendChild(chip);
    });

    const list = heatmapPart ? questions.filter((q) => q.partId === heatmapPart) : questions;
    if (!list.length) {
      grid.appendChild(element("p", "muted", "Chưa có dữ liệu câu hỏi."));
      return;
    }

    const frag = document.createDocumentFragment();
    list.forEach((q) => {
      const rec = getRecord(q.id);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "hm-cell";
      if (rec.status === "understood") cell.classList.add("st-understood");
      else if (rec.status === "review") cell.classList.add("st-review");
      if (rec.star) cell.classList.add("is-star");
      cell.textContent = String(q.id);
      cell.title = "Câu " + q.id + " • " + q.typeName + " (" + (LEVELS[q.difficulty] || q.difficulty) + ")";
      cell.addEventListener("click", () => {
        playAudio("playClick");
        jumpToQuestion(q.id, false);
      });
      frag.appendChild(cell);
    });
    grid.appendChild(frag);
  }

  function renderWeakTypesDashboard() {
    const box = document.getElementById("dash-weak-types");
    box.textContent = "";

    /* Gom thống kê theo typeId từ lịch sử kiểm tra */
    const typeNameToId = new Map();
    const typeIdToName = new Map();
    questions.forEach((q) => {
      typeNameToId.set(q.typeName, q.typeId);
      typeIdToName.set(q.typeId, q.typeName);
    });

    const examStats = new Map(); /* typeId -> { got, max } */
    historyList.forEach((entry) => {
      if (!entry.types) return;
      Object.entries(entry.types).forEach(([name, st]) => {
        const tid = typeNameToId.get(name);
        if (!tid) return;
        const cur = examStats.get(tid) || { got: 0, max: 0 };
        cur.got += Number(st.got || 0);
        cur.max += Number(st.max || 0);
        examStats.set(tid, cur);
      });
    });

    /* Gom số câu đánh dấu review / yếu theo typeId */
    const weakSet = getWeakQuestionIds();
    const rows = [];
    typeIdToName.forEach((name, tid) => {
      const ex = examStats.get(tid);
      const reviewCount = questions.filter((q) => q.typeId === tid && weakSet.has(q.id)).length;
      if (ex && ex.max > 0) {
        const pct = Math.round((ex.got / ex.max) * 100);
        rows.push({ tid, name, pct, max: ex.max, got: ex.got, reviewCount, hasExam: true });
      } else if (reviewCount > 0) {
        rows.push({ tid, name, pct: -1, max: 0, got: 0, reviewCount, hasExam: false });
      }
    });

    if (!rows.length) {
      box.appendChild(
        element(
          "p",
          "muted",
          "Chưa có dữ liệu điểm yếu. Hãy làm 1 bài ở Phòng Kiểm tra (tự chấm điểm) hoặc đánh dấu \"Cần xem lại\" khi luyện tập để hệ thống phân tích."
        )
      );
      return;
    }

    rows.sort((a, b) => {
      const scoreA = a.hasExam ? a.pct : 50 - a.reviewCount * 5;
      const scoreB = b.hasExam ? b.pct : 50 - b.reviewCount * 5;
      return scoreA - scoreB;
    });

    const table = element("div", "weak-table");
    rows.slice(0, 8).forEach((row) => {
      const item = element("div", "weak-row");
      const info = element("div", "weak-info");
      info.appendChild(element("div", "weak-name", row.name));
      const metaParts = [];
      if (row.hasExam) {
        metaParts.push("Phòng thi: " + formatScore(row.got) + "/" + row.max + " điểm (" + row.max + " câu tự chấm)");
      }
      if (row.reviewCount > 0) {
        metaParts.push(row.reviewCount + " câu đang trong hàng đợi hay sai");
      }
      info.appendChild(element("div", "weak-meta", metaParts.join(" • ")));

      const right = element("div", "weak-right");
      if (row.hasExam) {
        const cls = row.pct >= 75 ? "grade-good" : row.pct >= 50 ? "grade-mid" : "grade-bad";
        const label = row.pct >= 75 ? "Tốt" : row.pct >= 50 ? "Cần ôn" : "Còn yếu";
        right.appendChild(element("span", "grade-pill " + cls, row.pct + "% • " + label));
      } else {
        right.appendChild(element("span", "grade-pill grade-mid", "Cần xem lại"));
      }
      right.appendChild(
        button("Luyện lại dạng này", "btn btn-sm", () => {
          playAudio("playClick");
          jumpToTypePractice(row.tid);
        })
      );

      item.appendChild(info);
      item.appendChild(right);
      table.appendChild(item);
    });
    box.appendChild(table);
  }

  function renderDashboard() {
    const total = questions.length;
    let understood = 0;
    let review = 0;
    let star = 0;
    questions.forEach((q) => {
      const rec = getRecord(q.id);
      if (rec.status === "understood") understood++;
      if (rec.status === "review") review++;
      if (rec.star) star++;
    });

    const pct = total ? Math.round((understood / total) * 100) : 0;
    const circumference = 314.16;
    const ringFg = document.getElementById("dash-ring-fg");
    ringFg.style.strokeDashoffset = String(circumference * (1 - (total ? understood / total : 0)));

    document.getElementById("dash-percent").textContent = pct + "%";
    document.getElementById("dash-ring-text").textContent = "Đã hiểu " + understood + " / " + total + " câu";
    document.getElementById("stat-understood").textContent = understood + " Đã hiểu";
    document.getElementById("stat-review").textContent = review + " Xem lại";
    document.getElementById("stat-star").textContent = star + " Gắn sao";

    /* Streak */
    const streak = getEffectiveStreak();
    document.getElementById("dash-streak").textContent = String(streak);
    document.getElementById("dash-streak-sub").textContent =
      meta.lastDate === getTodayStr()
        ? "Tuyệt vời! Bạn đã điểm danh học hôm nay."
        : "Làm 1 câu hoặc lật Flashcard để giữ chuỗi ngày học.";

    /* XP & Level */
    const xp = computeXP();
    const lv = Math.floor(xp / 150) + 1;
    const title = LEVEL_TITLES[Math.min(lv - 1, LEVEL_TITLES.length - 1)];
    const lvPct = Math.round(((xp % 150) / 150) * 100);
    document.getElementById("dash-xp").textContent = xp.toLocaleString("vi-VN");
    document.getElementById("dash-level-badge").textContent = "Lv." + lv;
    document.getElementById("dash-level-title").textContent = title + " (" + (xp % 150) + "/150 XP lên cấp)";
    document.getElementById("dash-xp-bar").style.width = lvPct + "%";

    /* Câu hỏi của ngày */
    const daily = getDailyQuestion();
    const dailyTitle = document.getElementById("daily-title");
    const dailyMeta = document.getElementById("daily-meta");
    const dailyLevel = document.getElementById("daily-level");
    const dailyQ = document.getElementById("daily-question");
    const dailyOpen = document.getElementById("daily-open");
    if (daily) {
      const doneToday = getRecord(daily.id).status === "understood";
      dailyTitle.textContent = "Câu " + daily.id + (doneToday ? " ✅ (Đã hiểu)" : "");
      dailyMeta.textContent = "Tập " + daily.partId + " • " + daily.typeName;
      dailyLevel.className = "level level-" + daily.difficulty;
      dailyLevel.textContent = LEVELS[daily.difficulty] || daily.difficulty;
      dailyQ.textContent = daily.question;
      renderMath(dailyQ);
      dailyOpen.disabled = false;
      dailyOpen.onclick = () => {
        playAudio("playClick");
        jumpToQuestion(daily.id, true);
      };
    } else {
      dailyTitle.textContent = "Chưa nạp dữ liệu câu hỏi";
      dailyMeta.textContent = "";
      dailyLevel.textContent = "";
      dailyQ.textContent = "";
      dailyOpen.disabled = true;
    }

    /* Biểu đồ 5 Tập */
    const partsBox = document.getElementById("dash-parts-chart");
    partsBox.textContent = "";
    PART_IDS.forEach((pid) => {
      const inPart = questions.filter((q) => q.partId === pid);
      const done = inPart.filter((q) => getRecord(q.id).status === "understood").length;
      const pPct = inPart.length ? Math.round((done / inPart.length) * 100) : 0;
      const row = element("div", "bar-item");
      const lbl = element("div", "bar-label");
      lbl.appendChild(element("span", "", "Tập " + pid));
      lbl.appendChild(element("span", "muted", done + "/" + inPart.length + " (" + pPct + "%)"));
      const track = element("div", "bar-track");
      const fill = element("div", "bar-fill");
      fill.style.width = pPct + "%";
      track.appendChild(fill);
      row.appendChild(lbl);
      row.appendChild(track);
      partsBox.appendChild(row);
    });

    /* Biểu đồ 5 Độ khó */
    const levelsBox = document.getElementById("dash-levels-chart");
    levelsBox.textContent = "";
    Object.entries(LEVELS).forEach(([key, label]) => {
      const inLv = questions.filter((q) => q.difficulty === key);
      const done = inLv.filter((q) => getRecord(q.id).status === "understood").length;
      const lPct = inLv.length ? Math.round((done / inLv.length) * 100) : 0;
      const row = element("div", "bar-item");
      const lbl = element("div", "bar-label");
      lbl.appendChild(element("span", "", label));
      lbl.appendChild(element("span", "muted", done + "/" + inLv.length + " (" + lPct + "%)"));
      const track = element("div", "bar-track");
      const fill = element("div", "bar-fill fill-" + key);
      fill.style.width = lPct + "%";
      track.appendChild(fill);
      row.appendChild(lbl);
      row.appendChild(track);
      levelsBox.appendChild(row);
    });

    renderWeakTypesDashboard();
    renderHeatmap();

    /* Huy hiệu */
    const badgeDefs = checkBadges(false);
    const badgeBox = document.getElementById("dash-badges");
    badgeBox.textContent = "";
    badgeDefs.forEach((b) => {
      const unlocked = b.ok || meta.unlockedBadges.includes(b.id);
      const card = element("div", "badge-card" + (unlocked ? " unlocked" : ""));
      card.appendChild(element("div", "badge-ico", b.icon));
      card.appendChild(element("div", "badge-title", b.title));
      card.appendChild(element("div", "badge-desc", b.desc));
      badgeBox.appendChild(card);
    });
  }

  document.getElementById("dash-weak-queue-btn").addEventListener("click", () => {
    playAudio("playClick");
    if (exam && !exam.submitted) {
      showToast("Đang có bài kiểm tra chưa nộp!", "warn");
      showTab("exam");
      return;
    }
    filterPart.value = "";
    fillTypes();
    filterType.value = "";
    filterLevel.value = "";
    filterSearch.value = "";
    filterStatus.value = "weak";
    visibleLimit = PAGE_SIZE;
    focusIndex = 0;
    showTab("practice");
    renderPracticeView();
  });

  /* ---------- Sao lưu & Khôi phục JSON ---------- */
  document.getElementById("backup-export").addEventListener("click", () => {
    const payload = { app: "gt1-v2", exportedAt: new Date().toISOString(), data: {} };
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("gt1-")) {
          payload.data[k] = localStorage.getItem(k);
        }
      }
    } catch (e) {
      showToast("Không thể đọc dữ liệu lưu trữ để xuất.", "warn");
      return;
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gt1-backup-" + getTodayStr() + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    playAudio("playSuccess");
    showToast("Đã tải file sao lưu tiến độ thành công!", "ok");
  });

  const backupInput = document.getElementById("backup-import-input");
  document.getElementById("backup-import-btn").addEventListener("click", () => backupInput.click());
  backupInput.addEventListener("change", () => {
    const file = backupInput.files && backupInput.files[0];
    backupInput.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const bag = parsed && typeof parsed.data === "object" ? parsed.data : parsed;
        if (!bag || typeof bag !== "object") throw new Error("Định dạng không hợp lệ");
        let count = 0;
        Object.entries(bag).forEach(([k, v]) => {
          if (k.startsWith("gt1-") && typeof v === "string") {
            saveValue(k, v);
            count++;
          }
        });
        if (!count) throw new Error("File không chứa dữ liệu Giải Tích 1");
        progress = readJson(PROGRESS_KEY, {});
        flashProgress = readJson(FLASH_KEY, {});
        historyList = readJson(HISTORY_KEY, []);
        weakExamMap = readJson(WEAK_EXAM_KEY, {});
        meta = readJson(META_KEY, { streak: 0, lastDate: "", unlockedBadges: [] });
        applyTheme(readValue(THEME_KEY) || "light");
        renderDashboard();
        renderProgress();
        renderPracticeView();
        renderHistory();
        buildFlashDeck();
        playAudio("playSuccess");
        showToast("Đã khôi phục thành công " + count + " mục dữ liệu!", "ok");
      } catch (err) {
        showToast("File sao lưu không hợp lệ: " + err.message, "warn");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("backup-reset").addEventListener("click", () => {
    if (!window.confirm("Xóa toàn bộ tiến độ 285 câu, ghi chú, Flashcard, Streak và lịch sử thi? Hành động này không thể hoàn tác.")) {
      return;
    }
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("gt1-") && k !== THEME_KEY) keys.push(k);
      }
      keys.forEach((k) => localStorage.removeItem(k));
    } catch (e) {}
    progress = {};
    flashProgress = {};
    historyList = [];
    weakExamMap = {};
    meta = { streak: 0, lastDate: "", unlockedBadges: [] };
    if (exam) closeExam();
    renderDashboard();
    renderProgress();
    renderPracticeView();
    renderHistory();
    buildFlashDeck();
    showToast("Đã đặt lại toàn bộ dữ liệu học tập.", "warn");
  });

  /* ---------- TAB 2: LÝ THUYẾT & FLASHCARD 3D ---------- */
  const subtabTheoryBtn = document.getElementById("subtab-theory-btn");
  const subtabFlashBtn = document.getElementById("subtab-flash-btn");
  const viewTheory = document.getElementById("view-theory");
  const viewFlashcards = document.getElementById("view-flashcards");

  function showTheorySubtab(which) {
    const isFlash = which === "flashcards";
    subtabTheoryBtn.setAttribute("aria-pressed", String(!isFlash));
    subtabFlashBtn.setAttribute("aria-pressed", String(isFlash));
    viewTheory.hidden = isFlash;
    viewFlashcards.hidden = !isFlash;
    if (isFlash) renderCurrentFlashcard();
  }

  subtabTheoryBtn.addEventListener("click", () => {
    playAudio("playClick");
    showTheorySubtab("theory");
  });
  subtabFlashBtn.addEventListener("click", () => {
    playAudio("playClick");
    showTheorySubtab("flashcards");
  });

  /* Lý thuyết 5 tập */
  const partChips = document.getElementById("part-chips");
  const theoryContent = document.getElementById("theory-content");

  function showPart(partId) {
    currentPartId = PART_IDS.includes(partId) ? partId : 1;
    const part = (DATA.parts || []).find((item) => item.partId === currentPartId);
    if (part) {
      theoryContent.innerHTML = "<h3>" + part.title + "</h3>" + part.theoryHtml;
      renderMath(theoryContent);
    } else {
      theoryContent.innerHTML =
        "<h3>Tập " + currentPartId + " chưa có dữ liệu</h3>" +
        "<p class=\"muted\">Nội dung sẽ hiện sau khi nạp file data-p" + currentPartId + ".js.</p>";
    }
    Array.from(partChips.children).forEach((chip) => {
      chip.setAttribute("aria-pressed", String(Number(chip.dataset.part) === currentPartId));
    });
    saveValue(PART_KEY, String(currentPartId));
  }

  PART_IDS.forEach((partId) => {
    const chip = button("Tập " + partId, "btn btn-sm", () => {
      playAudio("playClick");
      showPart(partId);
    });
    chip.dataset.part = String(partId);
    partChips.appendChild(chip);
  });

  /* Flashcard 3D */
  const allFlashcards = Array.isArray(TIPS.flashcards) ? TIPS.flashcards.slice() : [];
  if (allFlashcards.length) {
    subtabFlashBtn.textContent = "🧠 Ôn nhanh Flashcard (" + allFlashcards.length + " thẻ)";
  }

  const flashPartChips = document.getElementById("flash-part-chips");
  const flashOnlyUnlearned = document.getElementById("flash-only-unlearned");
  const flashCardEl = document.getElementById("flash-card");
  const flashStageWrap = document.getElementById("flash-stage-wrap");
  const flashEmpty = document.getElementById("flash-empty");

  let flashPartFilter = 0; /* 0 = tất cả */
  let flashDeck = [];
  let flashIdx = 0;

  function buildFlashPartChips() {
    flashPartChips.textContent = "";
    const opts = [[0, "Tất cả (" + allFlashcards.length + ")"]].concat(
      PART_IDS.map((pid) => {
        const cnt = allFlashcards.filter((c) => c.partId === pid).length;
        return [pid, "Tập " + pid + " (" + cnt + ")"];
      })
    );
    opts.forEach(([val, label]) => {
      const chip = button(label, "btn btn-sm", () => {
        playAudio("playClick");
        flashPartFilter = val;
        buildFlashPartChips();
        buildFlashDeck();
      });
      chip.setAttribute("aria-pressed", String(flashPartFilter === val));
      flashPartChips.appendChild(chip);
    });
  }

  function buildFlashDeck(doShuffle) {
    let cards = flashPartFilter
      ? allFlashcards.filter((c) => c.partId === flashPartFilter)
      : allFlashcards.slice();

    if (flashOnlyUnlearned.checked) {
      cards = cards.filter((c) => flashProgress[c.id] !== "learned");
    }

    /* Ưu tiên thẻ "unlearned" -> chưa đánh giá -> "learned" */
    const rank = (c) => {
      const st = flashProgress[c.id];
      if (st === "unlearned") return 0;
      if (st === "learned") return 2;
      return 1;
    };

    if (doShuffle) {
      shuffle(cards);
    } else {
      cards.sort((a, b) => rank(a) - rank(b) || a.id - b.id);
    }

    flashDeck = cards;
    flashIdx = 0;
    renderCurrentFlashcard();
  }

  function renderCurrentFlashcard() {
    const scope = flashPartFilter
      ? allFlashcards.filter((c) => c.partId === flashPartFilter)
      : allFlashcards;
    const learnedCount = scope.filter((c) => flashProgress[c.id] === "learned").length;
    const unlearnedCount = scope.filter((c) => flashProgress[c.id] === "unlearned").length;
    document.getElementById("flash-stats").textContent =
      "Đã nhớ " + learnedCount + "/" + scope.length + " thẻ" +
      (unlearnedCount ? " • Cần ôn lại: " + unlearnedCount : "");

    if (!flashDeck.length) {
      flashStageWrap.hidden = true;
      flashEmpty.hidden = false;
      return;
    }
    flashStageWrap.hidden = false;
    flashEmpty.hidden = true;

    if (flashIdx < 0) flashIdx = flashDeck.length - 1;
    if (flashIdx >= flashDeck.length) flashIdx = 0;

    const card = flashDeck[flashIdx];
    flashCardEl.classList.remove("flipped");

    document.getElementById("flash-badge").textContent = "Tập " + card.partId + " • " + card.category;
    document.getElementById("flash-pos").textContent = "Thẻ " + (flashIdx + 1) + " / " + flashDeck.length;
    const st = flashProgress[card.id];
    document.getElementById("flash-status-tag").textContent =
      st === "learned" ? "✅ Đã nhớ" : st === "unlearned" ? "🔁 Ưu tiên ôn lại" : "Chưa đánh giá";

    const frontEl = document.getElementById("flash-front-text");
    const backEl = document.getElementById("flash-back-text");
    frontEl.textContent = card.front;
    backEl.textContent = card.back;
    renderMath(frontEl);
    renderMath(backEl);
  }

  function flipFlashcard() {
    if (!flashDeck.length) return;
    flashCardEl.classList.toggle("flipped");
    playAudio("playFlip");
  }

  flashCardEl.addEventListener("click", flipFlashcard);
  flashCardEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flipFlashcard();
    }
  });

  document.getElementById("flash-prev").addEventListener("click", () => {
    playAudio("playClick");
    flashIdx--;
    renderCurrentFlashcard();
  });
  document.getElementById("flash-next").addEventListener("click", () => {
    playAudio("playClick");
    flashIdx++;
    renderCurrentFlashcard();
  });

  document.getElementById("flash-mark-learned").addEventListener("click", () => {
    if (!flashDeck.length) return;
    const card = flashDeck[flashIdx];
    flashProgress[card.id] = "learned";
    saveValue(FLASH_KEY, JSON.stringify(flashProgress));
    playAudio("playSuccess");
    touchActivity();
    if (flashOnlyUnlearned.checked) {
      flashDeck.splice(flashIdx, 1);
    } else {
      flashIdx++;
    }
    renderCurrentFlashcard();
  });

  document.getElementById("flash-mark-unlearned").addEventListener("click", () => {
    if (!flashDeck.length) return;
    const card = flashDeck[flashIdx];
    flashProgress[card.id] = "unlearned";
    saveValue(FLASH_KEY, JSON.stringify(flashProgress));
    playAudio("playClick");
    touchActivity();
    /* Đưa thẻ chưa nhớ ra phía sau vài vị trí để gặp lại sớm */
    flashDeck.splice(flashIdx, 1);
    const reinsert = Math.min(flashDeck.length, flashIdx + 2);
    flashDeck.splice(reinsert, 0, card);
    renderCurrentFlashcard();
  });

  flashOnlyUnlearned.addEventListener("change", () => buildFlashDeck(false));
  document.getElementById("flash-shuffle").addEventListener("click", () => {
    playAudio("playClick");
    buildFlashDeck(true);
    showToast("Đã trộn thứ tự bộ thẻ Flashcard!");
  });
  document.getElementById("flash-reset").addEventListener("click", () => {
    if (!window.confirm("Đặt lại trạng thái Đã nhớ / Chưa nhớ của toàn bộ Flashcard?")) return;
    flashProgress = {};
    saveValue(FLASH_KEY, "{}");
    flashOnlyUnlearned.checked = false;
    buildFlashDeck(false);
    showToast("Đã đặt lại tiến độ Flashcard.");
  });
  document.getElementById("flash-show-all").addEventListener("click", () => {
    flashOnlyUnlearned.checked = false;
    buildFlashDeck(false);
  });

  /* ---------- HỘP THOẠI BẢNG CÔNG THỨC 5 TẬP ---------- */
  const formulaDialog = document.getElementById("formula-dialog");
  const formulaSearch = document.getElementById("formula-search");
  const formulaBody = document.getElementById("formula-body");

  const FALLBACK_FORMULAS = [
    {
      title: "Tập 1: Đạo hàm cơ bản & Leibniz",
      items: [
        "$(uv)' = u'v + uv'$",
        "$(u/v)' = \\frac{u'v - uv'}{v^2}$ ($v\\ne 0$)",
        "$(uv)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} u^{(k)}v^{(n-k)}$"
      ]
    }
  ];

  function renderFormulaDialog() {
    const groups =
      Array.isArray(TIPS.formulaGroups) && TIPS.formulaGroups.length
        ? TIPS.formulaGroups
        : FALLBACK_FORMULAS;
    const query = plain(formulaSearch.value.trim());
    formulaBody.textContent = "";
    let matchedAny = false;

    groups.forEach((group, idx) => {
      const items = query
        ? group.items.filter((txt) => plain(txt).includes(query) || plain(group.title).includes(query))
        : group.items;
      if (!items.length) return;
      matchedAny = true;

      const det = document.createElement("details");
      det.className = "formula-group";
      /* Tự mở nhóm của Tập đang học, hoặc mở tất cả khi đang tìm kiếm */
      if (query || idx + 1 === currentPartId) det.open = true;

      const sum = element("summary", "", group.title + " (" + items.length + ")");
      det.appendChild(sum);

      const ul = element("ul", "formulas");
      items.forEach((txt) => {
        ul.appendChild(element("li", "", txt));
      });
      det.appendChild(ul);
      formulaBody.appendChild(det);
    });

    if (!matchedAny) {
      formulaBody.appendChild(element("p", "muted empty", "Không tìm thấy công thức khớp từ khóa."));
    } else {
      renderMath(formulaBody);
    }
  }

  function openDialog(dlg) {
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }
  function closeDialog(dlg) {
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
  }

  document.getElementById("formula-btn").addEventListener("click", () => {
    playAudio("playClick");
    renderFormulaDialog();
    openDialog(formulaDialog);
  });
  document.getElementById("formula-close").addEventListener("click", () => closeDialog(formulaDialog));
  formulaDialog.addEventListener("click", (e) => {
    if (e.target === formulaDialog) closeDialog(formulaDialog);
  });
  formulaSearch.addEventListener("input", renderFormulaDialog);

  /* ---------- HỘP THOẠI BẢNG NHÁP VẼ TAY (CANVAS SCRATCHPAD) ---------- */
  const scratchDialog = document.getElementById("scratchpad-dialog");
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchCtx = scratchCanvas.getContext("2d");
  const scratchSizeInput = document.getElementById("scratch-size");
  const scratchEraserBtn = document.getElementById("scratch-eraser");
  const scratchColorBtns = Array.from(document.querySelectorAll(".color-dot"));

  let scratchColor = "ink";
  let scratchErasing = false;
  let scratchDrawing = false;
  let scratchStrokes = []; /* Lưu mảng nét vẽ để Hoàn tác & vẽ lại khi đổi kích thước */
  let currentStroke = null;
  let scratchReady = false;

  function resolveStrokeColor(code) {
    if (code === "ink") {
      return getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#141d31";
    }
    return code;
  }

  function resizeScratchCanvas() {
    const rect = scratchCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    scratchCanvas.width = Math.round(rect.width * dpr);
    scratchCanvas.height = Math.round(rect.height * dpr);
    scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawScratch();
    scratchReady = true;
  }

  function redrawScratch() {
    const rect = scratchCanvas.getBoundingClientRect();
    scratchCtx.clearRect(0, 0, rect.width, rect.height);
    scratchStrokes.forEach((stroke) => {
      if (!stroke.points.length) return;
      scratchCtx.save();
      scratchCtx.lineCap = "round";
      scratchCtx.lineJoin = "round";
      scratchCtx.lineWidth = stroke.size;
      if (stroke.eraser) {
        scratchCtx.globalCompositeOperation = "destination-out";
        scratchCtx.strokeStyle = "rgba(0,0,0,1)";
      } else {
        scratchCtx.globalCompositeOperation = "source-over";
        scratchCtx.strokeStyle = resolveStrokeColor(stroke.color);
      }
      scratchCtx.beginPath();
      scratchCtx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        scratchCtx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      if (stroke.points.length === 1) {
        scratchCtx.lineTo(stroke.points[0].x + 0.1, stroke.points[0].y + 0.1);
      }
      scratchCtx.stroke();
      scratchCtx.restore();
    });
  }

  function getCanvasPoint(event) {
    const rect = scratchCanvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  scratchCanvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    scratchCanvas.setPointerCapture(e.pointerId);
    scratchDrawing = true;
    const pt = getCanvasPoint(e);
    currentStroke = {
      color: scratchColor,
      eraser: scratchErasing,
      size: scratchErasing ? Number(scratchSizeInput.value) * 4 : Number(scratchSizeInput.value),
      points: [pt]
    };
    scratchStrokes.push(currentStroke);
    redrawScratch();
  });

  scratchCanvas.addEventListener("pointermove", (e) => {
    if (!scratchDrawing || !currentStroke) return;
    e.preventDefault();
    currentStroke.points.push(getCanvasPoint(e));
    redrawScratch();
  });

  function endScratchDraw() {
    scratchDrawing = false;
    currentStroke = null;
  }
  scratchCanvas.addEventListener("pointerup", endScratchDraw);
  scratchCanvas.addEventListener("pointercancel", endScratchDraw);

  scratchColorBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      scratchColor = btn.dataset.color;
      scratchErasing = false;
      scratchEraserBtn.setAttribute("aria-pressed", "false");
      scratchColorBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  scratchEraserBtn.addEventListener("click", () => {
    scratchErasing = !scratchErasing;
    scratchEraserBtn.setAttribute("aria-pressed", String(scratchErasing));
  });

  document.getElementById("scratch-undo").addEventListener("click", () => {
    if (!scratchStrokes.length) return;
    scratchStrokes.pop();
    redrawScratch();
  });

  document.getElementById("scratch-clear").addEventListener("click", () => {
    scratchStrokes = [];
    redrawScratch();
  });

  function openScratchpad() {
    playAudio("playClick");
    openDialog(scratchDialog);
    requestAnimationFrame(() => resizeScratchCanvas());
  }

  document.getElementById("scratchpad-btn").addEventListener("click", openScratchpad);
  document.getElementById("practice-scratch").addEventListener("click", openScratchpad);
  document.getElementById("scratch-close").addEventListener("click", () => closeDialog(scratchDialog));
  scratchDialog.addEventListener("click", (e) => {
    if (e.target === scratchDialog) closeDialog(scratchDialog);
  });
  window.addEventListener("resize", () => {
    if (scratchDialog.open && scratchReady) resizeScratchCanvas();
  });

  /* ---------- TAB 3: LUYỆN TẬP PHÂN LOẠI (v2.0 + FOCUS MODE) ---------- */
  const filterPart = document.getElementById("filter-part");
  const filterType = document.getElementById("filter-type");
  const filterLevel = document.getElementById("filter-level");
  const filterStatus = document.getElementById("filter-status");
  const filterSearch = document.getElementById("filter-search");
  const practiceList = document.getElementById("practice-list");
  const practiceListWrap = document.getElementById("practice-list-wrap");
  const practiceFocusWrap = document.getElementById("practice-focus-wrap");
  const focusCardSlot = document.getElementById("focus-card-slot");
  const loadMore = document.getElementById("load-more");
  const modeListBtn = document.getElementById("mode-list-btn");
  const modeFocusBtn = document.getElementById("mode-focus-btn");
  const filterWeakBtn = document.getElementById("filter-weak-btn");

  let visibleLimit = PAGE_SIZE;
  let practiceMode = readValue(MODE_KEY) === "focus" ? "focus" : "list";
  let focusIndex = 0;
  let activeFocusControls = null;

  function setPracticeMode(mode) {
    practiceMode = mode === "focus" ? "focus" : "list";
    saveValue(MODE_KEY, practiceMode);
    modeListBtn.setAttribute("aria-pressed", String(practiceMode === "list"));
    modeFocusBtn.setAttribute("aria-pressed", String(practiceMode === "focus"));
    practiceListWrap.hidden = practiceMode === "focus";
    practiceFocusWrap.hidden = practiceMode !== "focus";
  }

  modeListBtn.addEventListener("click", () => {
    playAudio("playClick");
    setPracticeMode("list");
    renderPracticeView();
  });
  modeFocusBtn.addEventListener("click", () => {
    playAudio("playClick");
    setPracticeMode("focus");
    renderPracticeView();
  });

  function fillTypes() {
    const names = new Map();
    questions.forEach((q) => {
      if (!filterPart.value || q.partId === Number(filterPart.value)) {
        names.set(q.typeId, q.typeName);
      }
    });
    fillSelect(filterType, "Tất cả các dạng", Array.from(names).sort((a, b) => a[0] - b[0]));
  }

  function matchesPractice(q, weakSet) {
    const record = getRecord(q.id);
    if (filterPart.value && q.partId !== Number(filterPart.value)) return false;
    if (filterType.value && q.typeId !== Number(filterType.value)) return false;
    if (filterLevel.value && q.difficulty !== filterLevel.value) return false;

    if (filterStatus.value === "star" && !record.star) return false;
    else if (filterStatus.value === "weak" && !weakSet.has(q.id)) return false;
    else if (
      filterStatus.value &&
      filterStatus.value !== "star" &&
      filterStatus.value !== "weak" &&
      record.status !== filterStatus.value
    ) {
      return false;
    }

    const query = plain(filterSearch.value.trim());
    if (!query) return true;
    const number = query.match(/^(?:cau\s*)?(\d+)$/);
    if (number) return q.id === Number(number[1]);
    return plain(q.typeName + " " + q.question).includes(query);
  }

  function renderProgress() {
    const box = document.getElementById("progress-list");
    box.textContent = "";
    PART_IDS.forEach((partId) => {
      const inPart = questions.filter((q) => q.partId === partId);
      if (!inPart.length) return;
      const done = inPart.filter((q) => getRecord(q.id).status === "understood").length;
      const row = element("label", "progress-row", "Tập " + partId + ": " + done + "/" + inPart.length + " câu");
      const bar = element("progress");
      bar.max = inPart.length;
      bar.value = done;
      row.appendChild(bar);
      box.appendChild(row);
    });
    const weakCount = getWeakQuestionIds().size;
    document.getElementById("weak-count-badge").textContent = String(weakCount);
    filterWeakBtn.setAttribute("aria-pressed", String(filterStatus.value === "weak"));
  }

  function createPracticeCard(q, weakSet, bindFocusRef) {
    const card = element("article", "sheet card");

    const head = element("div", "card-head");
    const titleWrap = element("div", "toolbar-actions");
    titleWrap.appendChild(element("h3", "", "Câu " + q.id));
    if (weakSet.has(q.id)) {
      titleWrap.appendChild(element("span", "grade-pill grade-bad", "Hay sai"));
    }
    head.appendChild(titleWrap);
    head.appendChild(element("span", "level level-" + q.difficulty, LEVELS[q.difficulty] || q.difficulty));
    card.appendChild(head);
    card.appendChild(element("p", "muted type-name", "Tập " + q.partId + " • " + q.typeName));

    const qDiv = element("div", "math-text", q.question);
    card.appendChild(qDiv);

    /* Các nút trợ giúp theo 3 cấp độ: Gợi ý -> Bẫy -> Lời giải */
    const actions = element("div", "card-actions");
    const hintData = TIPS.typeHints ? TIPS.typeHints[q.typeId] : null;

    let toggleHint = null;
    let toggleTrap = null;
    const hintBox = element("div", "help-box hint-box");
    hintBox.hidden = true;
    const trapBox = element("div", "help-box trap-box");
    trapBox.hidden = true;

    if (hintData && hintData.method) {
      const hintBtn = element("button", "btn btn-sm", "💡 Gợi ý hướng làm");
      hintBtn.type = "button";
      hintBtn.setAttribute("aria-expanded", "false");
      hintBox.appendChild(element("div", "help-box-title", "💡 Gợi ý hướng làm (" + q.typeName + ")"));
      const hintText = element("div", "math-text", hintData.method);
      hintBox.appendChild(hintText);
      let hintRendered = false;
      toggleHint = () => {
        hintBox.hidden = !hintBox.hidden;
        hintBtn.setAttribute("aria-expanded", String(!hintBox.hidden));
        hintBtn.setAttribute("aria-pressed", String(!hintBox.hidden));
        if (!hintBox.hidden) {
          playAudio("playHint");
          if (!hintRendered) {
            renderMath(hintText);
            hintRendered = true;
          }
        }
      };
      hintBtn.addEventListener("click", toggleHint);
      actions.appendChild(hintBtn);
    }

    if (hintData && hintData.trap) {
      const trapBtn = element("button", "btn btn-sm btn-warn", "⚠️ Bẫy hay sai");
      trapBtn.type = "button";
      trapBtn.setAttribute("aria-expanded", "false");
      trapBox.appendChild(element("div", "help-box-title", "⚠️ Bẫy hay sai cần tránh"));
      const trapText = element("div", "math-text", hintData.trap);
      trapBox.appendChild(trapText);
      let trapRendered = false;
      toggleTrap = () => {
        trapBox.hidden = !trapBox.hidden;
        trapBtn.setAttribute("aria-expanded", String(!trapBox.hidden));
        trapBtn.setAttribute("aria-pressed", String(!trapBox.hidden));
        if (!trapBox.hidden) {
          playAudio("playHint");
          if (!trapRendered) {
            renderMath(trapText);
            trapRendered = true;
          }
        }
      };
      trapBtn.addEventListener("click", toggleTrap);
      actions.appendChild(trapBtn);
    }

    const solBtn = element("button", "btn primary btn-sm", "📖 Xem lời giải");
    solBtn.type = "button";
    solBtn.setAttribute("aria-expanded", "false");
    actions.appendChild(solBtn);

    const statusMeta = [
      ["understood", "✅ Đã hiểu", "status-understood"],
      ["review", "🔁 Cần xem lại", "status-review"],
      ["star", "⭐ Gắn sao", "status-star"]
    ];

    let starBtnClick = null;
    const statusButtons = statusMeta.map(([key, label, cls]) => {
      const btn = element("button", "btn btn-sm " + cls, label);
      btn.type = "button";
      const isOn = () => (key === "star" ? getRecord(q.id).star : getRecord(q.id).status === key);
      btn.setAttribute("aria-pressed", String(isOn()));
      const onPress = () => {
        const turningOn = !isOn();
        if (key === "star") {
          updateRecord(q.id, { star: turningOn });
          playAudio("playClick");
        } else {
          updateRecord(q.id, { status: turningOn ? key : "new" });
          if (key === "understood" && turningOn) {
            playAudio("playSuccess");
            /* Nếu đã hiểu câu từng yếu ở phòng thi thì giữ nguyên hoặc nhắc nhẹ */
          } else {
            playAudio("playClick");
          }
        }
        touchActivity();
        statusButtons.forEach((b) => b.refresh());
        renderProgress();
        if (filterStatus.value) renderPracticeView();
      };
      if (key === "star") starBtnClick = onPress;
      btn.addEventListener("click", onPress);
      btn.refresh = () => btn.setAttribute("aria-pressed", String(isOn()));
      actions.appendChild(btn);
      return btn;
    });

    card.appendChild(actions);
    card.appendChild(hintBox);
    card.appendChild(trapBox);

    const solution = element("div", "solution math-text", q.solution);
    solution.hidden = true;
    card.appendChild(solution);
    let solRendered = false;

    const toggleSolution = () => {
      solution.hidden = !solution.hidden;
      solBtn.textContent = solution.hidden ? "📖 Xem lời giải" : "🙈 Ẩn lời giải";
      solBtn.setAttribute("aria-expanded", String(!solution.hidden));
      if (!solution.hidden && !solRendered) {
        renderMath(solution);
        solRendered = true;
      }
    };
    solBtn.addEventListener("click", toggleSolution);

    const noteLabel = element("label", "note", "Ghi chú / nháp của bạn");
    const note = element("textarea");
    note.rows = 3;
    note.placeholder = "Ghi chú công thức hay mẹo giải riêng của bạn cho câu này...";
    note.value = getRecord(q.id).note || "";
    note.addEventListener("input", () => updateRecord(q.id, { note: note.value }));
    noteLabel.appendChild(note);
    card.appendChild(noteLabel);

    renderMath(qDiv);

    if (bindFocusRef) {
      activeFocusControls = {
        toggleSolution,
        toggleHint,
        toggleTrap,
        toggleStar: starBtnClick
      };
    }

    return card;
  }

  function renderPracticeView() {
    const weakSet = getWeakQuestionIds();
    const found = questions.filter((q) => matchesPractice(q, weakSet));
    document.getElementById("weak-count-badge").textContent = String(weakSet.size);
    filterWeakBtn.setAttribute("aria-pressed", String(filterStatus.value === "weak"));

    if (practiceMode === "focus") {
      practiceListWrap.hidden = true;
      practiceFocusWrap.hidden = false;
      focusCardSlot.textContent = "";
      activeFocusControls = null;

      if (!found.length) {
        document.getElementById("focus-counter").textContent = "0 / 0 câu";
        document.getElementById("focus-prev").disabled = true;
        document.getElementById("focus-next").disabled = true;
        focusCardSlot.appendChild(
          element(
            "div",
            "sheet empty",
            questions.length
              ? "Không có câu nào khớp bộ lọc. Bấm \"Xóa bộ lọc\" để xem lại tất cả."
              : "Chưa nạp được dữ liệu câu hỏi."
          )
        );
      } else {
        if (focusIndex < 0) focusIndex = found.length - 1;
        if (focusIndex >= found.length) focusIndex = 0;
        document.getElementById("focus-counter").textContent = "Câu " + (focusIndex + 1) + " / " + found.length;
        document.getElementById("focus-prev").disabled = found.length <= 1;
        document.getElementById("focus-next").disabled = found.length <= 1;
        focusCardSlot.appendChild(createPracticeCard(found[focusIndex], weakSet, true));
      }
      document.getElementById("question-count").textContent =
        "Chế độ Tập trung: " + found.length + " câu phù hợp (đã nạp " + questions.length + " câu)";
      return;
    }

    /* Chế độ Danh sách */
    practiceListWrap.hidden = false;
    practiceFocusWrap.hidden = true;
    activeFocusControls = null;
    practiceList.textContent = "";

    found.slice(0, visibleLimit).forEach((q) => {
      practiceList.appendChild(createPracticeCard(q, weakSet, false));
    });
    if (!found.length) {
      practiceList.appendChild(
        element(
          "div",
          "sheet empty",
          questions.length
            ? "Không có câu nào khớp bộ lọc. Bấm \"Xóa bộ lọc\" để xem lại tất cả."
            : "Chưa nạp được dữ liệu. Kiểm tra các file data-p1.js..data-p5.js."
        )
      );
    }
    loadMore.hidden = found.length <= visibleLimit;
    document.getElementById("question-count").textContent =
      "Đang hiện " + Math.min(found.length, visibleLimit) + " / " + found.length +
      " câu phù hợp (đã nạp " + questions.length + " câu)";
  }

  function onFilterChange() {
    visibleLimit = PAGE_SIZE;
    focusIndex = 0;
    renderPracticeView();
  }

  fillSelect(filterPart, "Tất cả các tập", PART_IDS.map((id) => [id, "Tập " + id]));
  fillSelect(filterLevel, "Mọi độ khó", Object.entries(LEVELS));
  fillSelect(filterStatus, "Mọi trạng thái", Object.entries(STATUSES));
  fillTypes();

  filterPart.addEventListener("change", () => {
    fillTypes();
    onFilterChange();
  });
  [filterType, filterLevel, filterStatus].forEach((sel) => sel.addEventListener("change", onFilterChange));
  filterSearch.addEventListener("input", onFilterChange);
  loadMore.addEventListener("click", () => {
    visibleLimit += PAGE_SIZE;
    renderPracticeView();
  });

  filterWeakBtn.addEventListener("click", () => {
    playAudio("playClick");
    filterStatus.value = filterStatus.value === "weak" ? "" : "weak";
    onFilterChange();
  });

  document.getElementById("filter-reset").addEventListener("click", () => {
    playAudio("playClick");
    [filterPart, filterType, filterLevel, filterStatus, filterSearch].forEach((f) => {
      f.value = "";
    });
    fillTypes();
    onFilterChange();
  });

  document.getElementById("practice-formula").addEventListener("click", () => {
    document.getElementById("formula-btn").click();
  });

  document.getElementById("focus-prev").addEventListener("click", () => {
    playAudio("playClick");
    focusIndex--;
    renderPracticeView();
  });
  document.getElementById("focus-next").addEventListener("click", () => {
    playAudio("playClick");
    focusIndex++;
    renderPracticeView();
  });

  /* Phím tắt trong Focus Mode */
  document.addEventListener("keydown", (e) => {
    if (activeTab !== "practice" || practiceMode !== "focus") return;
    if (exam && !exam.submitted) return;
    if (formulaDialog.open || scratchDialog.open || printDialog.open) return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusIndex--;
      renderPracticeView();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusIndex++;
      renderPracticeView();
    } else if (e.key === " " && activeFocusControls) {
      e.preventDefault();
      activeFocusControls.toggleSolution();
    } else if ((e.key === "h" || e.key === "H") && activeFocusControls && activeFocusControls.toggleHint) {
      e.preventDefault();
      activeFocusControls.toggleHint();
    } else if ((e.key === "t" || e.key === "T") && activeFocusControls && activeFocusControls.toggleTrap) {
      e.preventDefault();
      activeFocusControls.toggleTrap();
    } else if ((e.key === "s" || e.key === "S") && activeFocusControls && activeFocusControls.toggleStar) {
      e.preventDefault();
      activeFocusControls.toggleStar();
    }
  });

  /* ---------- TAB 4: PHÒNG KIỂM TRA (v2.0 + IN ĐỀ + PHÁO HOA) ---------- */
  const examSetup = document.getElementById("exam-setup");
  const examRun = document.getElementById("exam-run");
  const examSize = document.getElementById("exam-size");
  const examLevel = document.getElementById("exam-level");
  const examParts = document.getElementById("exam-parts");
  const examStart = document.getElementById("exam-start");
  const examSourceStandard = document.getElementById("exam-source-standard");
  const examSourceWeak = document.getElementById("exam-source-weak");
  const printDialog = document.getElementById("print-dialog");

  let examSource = "standard"; /* "standard" | "weak" */
  let exam = null;
  let timerId = null;
  let lastTickSecond = -1;

  const saveExam = () => saveValue(EXAM_KEY, JSON.stringify(exam));

  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function updateExamWeakBadge() {
    document.getElementById("exam-weak-count").textContent = String(getWeakQuestionIds().size);
  }

  function setExamSource(mode) {
    examSource = mode === "weak" ? "weak" : "standard";
    examSourceStandard.setAttribute("aria-pressed", String(examSource === "standard"));
    examSourceWeak.setAttribute("aria-pressed", String(examSource === "weak"));
    updateExamInfo();
  }

  examSourceStandard.addEventListener("click", () => {
    playAudio("playClick");
    setExamSource("standard");
  });
  examSourceWeak.addEventListener("click", () => {
    playAudio("playClick");
    setExamSource("weak");
  });

  function examPool() {
    const parts = Array.from(examParts.querySelectorAll("input:checked")).map((box) => Number(box.value));
    const weakSet = examSource === "weak" ? getWeakQuestionIds() : null;
    return questions.filter(
      (q) =>
        parts.includes(q.partId) &&
        (!examLevel.value || q.difficulty === examLevel.value) &&
        (!weakSet || weakSet.has(q.id))
    );
  }

  function pickQuestions(pool, size) {
    const order = Object.keys(LEVELS);
    const buckets = order.map((lv) => shuffle(pool.filter((q) => q.difficulty === lv)));
    const picked = [];
    while (picked.length < size && buckets.some((b) => b.length)) {
      buckets.forEach((b) => {
        if (b.length && picked.length < size) picked.push(b.pop());
      });
    }
    return picked.sort((a, b) => order.indexOf(a.difficulty) - order.indexOf(b.difficulty));
  }

  function updateExamInfo() {
    updateExamWeakBadge();
    const available = examPool().length;
    const size = Number(examSize.value);
    examStart.disabled = available === 0;
    const infoEl = document.getElementById("exam-info");
    if (available === 0) {
      infoEl.textContent =
        examSource === "weak"
          ? "Chưa có câu yếu nào trong phạm vi đang chọn. Hãy đánh dấu \"Cần xem lại\" khi luyện tập hoặc tự chấm bài thi trước."
          : "Không có câu nào trong phạm vi này. Hãy chọn thêm Tập hoặc đổi độ khó.";
    } else if (available < size) {
      infoEl.textContent =
        (examSource === "weak" ? "Hàng đợi câu yếu trong phạm vi này " : "Phạm vi này ") +
        "chỉ có " + available + " câu, nên đề sẽ gồm " + available + " câu.";
    } else {
      infoEl.textContent =
        (examSource === "weak" ? "Sẵn sàng rút ngẫu nhiên từ " : "Có ") +
        available + " câu để tạo đề.";
    }
  }

  function setPracticeLock(locked) {
    document.getElementById("practice-locked").hidden = !locked;
    document.getElementById("practice-body").hidden = locked;
  }

  document.getElementById("go-back-exam").addEventListener("click", () => {
    playAudio("playClick");
    showTab("exam");
  });

  function startExam() {
    const picked = pickQuestions(examPool(), Number(examSize.value));
    if (!picked.length) return;
    const now = Date.now();
    lastTickSecond = -1;
    exam = {
      startedAt: now,
      endAt: now + Number(document.getElementById("exam-time").value) * 60000,
      ids: picked.map((q) => q.id),
      source: examSource,
      answers: {},
      grades: {},
      submitted: false,
      celebrated: false
    };
    playAudio("playClick");
    saveExam();
    renderExam();
    examRun.scrollIntoView({ behavior: "smooth" });
  }

  function tick() {
    if (!exam || exam.submitted) return;
    const left = Math.max(0, Math.ceil((exam.endAt - Date.now()) / 1000));
    const status = document.getElementById("exam-status");
    status.textContent =
      "⏳ Còn lại " +
      String(Math.floor(left / 60)).padStart(2, "0") + ":" +
      String(left % 60).padStart(2, "0");
    status.classList.toggle("urgent", left <= 60);
    status.setAttribute("aria-live", left <= 60 ? "polite" : "off");

    if (left <= 10 && left >= 1 && left !== lastTickSecond) {
      lastTickSecond = left;
      playAudio("playTick");
    }
    if (left === 0) submitExam(true);
  }

  function submitExam(auto) {
    if (!exam || exam.submitted) return;
    exam.submitted = true;
    exam.auto = Boolean(auto);
    exam.usedMs = Math.min(Date.now(), exam.endAt) - exam.startedAt;
    saveExam();
    saveHistory();
    touchActivity();
    if (auto) playAudio("playBell");
    else playAudio("playClick");
    renderExam();
    examRun.scrollIntoView({ behavior: "smooth" });
  }

  function closeExam() {
    clearInterval(timerId);
    exam = null;
    try {
      localStorage.removeItem(EXAM_KEY);
    } catch (e) {}
    examRun.hidden = true;
    examSetup.hidden = false;
    setPracticeLock(false);
    updateExamInfo();
    renderHistory();
  }

  function summarizeExam() {
    const types = {};
    let got = 0;
    let graded = 0;
    exam.ids.forEach((id) => {
      const grade = exam.grades[id];
      if (grade === undefined) return;
      const q = questionById(id);
      if (!q) return;
      const name = q.typeName;
      types[name] = types[name] || { got: 0, max: 0 };
      types[name].got += grade;
      types[name].max += 1;
      got += grade;
      graded += 1;
    });
    return {
      types,
      graded,
      total: exam.ids.length,
      score: exam.ids.length ? (got / exam.ids.length) * 10 : 0
    };
  }

  function saveHistory() {
    const entry = Object.assign(
      { id: exam.startedAt, usedMs: exam.usedMs, source: exam.source || "standard" },
      summarizeExam()
    );
    const idx = historyList.findIndex((item) => item.id === entry.id);
    if (idx >= 0) historyList[idx] = entry;
    else historyList.unshift(entry);
    historyList = historyList.slice(0, 50);
    saveValue(HISTORY_KEY, JSON.stringify(historyList));
  }

  function typeTable(types) {
    const list = element("ul", "stats");
    Object.entries(types)
      .sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max)
      .forEach(([name, stat]) => {
        const percent = Math.round((stat.got / stat.max) * 100);
        const item = element(
          "li",
          percent < 50 ? "weak" : "",
          name + ": " + percent + "% (" + formatScore(stat.got) + "/" + stat.max + " câu)" +
          (percent < 50 ? " — cần ôn lại" : "")
        );
        list.appendChild(item);
      });
    return list;
  }

  function renderResult() {
    const box = document.getElementById("exam-result");
    const summary = summarizeExam();
    const minutes = Math.floor((exam.usedMs || 0) / 60000);
    const seconds = Math.floor((exam.usedMs || 0) / 1000) % 60;

    box.textContent = "";
    box.appendChild(element("h3", "", "Điểm tự chấm: " + formatScore(summary.score) + " / 10"));
    box.appendChild(
      element(
        "p",
        "muted",
        (exam.auto ? "Hết giờ, bài đã được nộp tự động. " : "") +
        "Thời gian làm: " + minutes + " phút " + seconds + " giây • Đã chấm " +
        summary.graded + "/" + summary.total + " câu."
      )
    );
    if (summary.graded < summary.total) {
      box.appendChild(
        element("p", "", "Đối chiếu với lời giải chi tiết rồi chọn mức độ cho từng câu. Câu chưa chấm tạm tính 0 điểm.")
      );
    }
    if (summary.graded) box.appendChild(typeTable(summary.types));

    /* Pháo hoa + Fanfare khi đạt >= 8 điểm */
    if (summary.score >= 8 && !exam.celebrated) {
      exam.celebrated = true;
      saveExam();
      playAudio("playFanfare");
      launchConfetti();
      showToast("🎉 Xuất sắc! Bạn đạt " + formatScore(summary.score) + "/10 điểm!", "ok");
      checkBadges(true);
    }
  }

  function updateExamNav() {
    Array.from(document.getElementById("exam-nav").children).forEach((item, idx) => {
      const id = exam.ids[idx];
      const done = exam.submitted
        ? exam.grades[id] !== undefined
        : Boolean((exam.answers[id] || "").trim());
      item.classList.toggle("done", done);
      item.setAttribute(
        "aria-label",
        "Câu " + (idx + 1) + (done ? (exam.submitted ? ", đã chấm" : ", đã làm") : "")
      );
    });
  }

  function createExamCard(q, index) {
    const card = element("article", "sheet card exam-card");
    const head = element("div", "card-head");
    head.appendChild(element("h3", "", "Câu " + (index + 1)));
    head.appendChild(element("span", "level level-" + q.difficulty, LEVELS[q.difficulty] || q.difficulty));
    card.appendChild(head);
    if (exam.submitted) {
      card.appendChild(element("p", "muted type-name", "Câu gốc #" + q.id + " • Tập " + q.partId + " • " + q.typeName));
    }
    card.appendChild(element("div", "math-text", q.question));

    const label = element("label", "note", "Đáp án / nháp của bạn");
    const input = element("textarea");
    input.rows = 4;
    input.value = exam.answers[q.id] || "";
    input.readOnly = exam.submitted;
    input.addEventListener("input", () => {
      exam.answers[q.id] = input.value;
      saveExam();
      updateExamNav();
    });
    label.appendChild(input);
    card.appendChild(label);

    if (exam.submitted) {
      const solWrap = element("div", "exam-solution-wrap");
      solWrap.appendChild(element("h4", "", "Lời giải chi tiết"));
      solWrap.appendChild(element("div", "solution math-text", q.solution));
      card.appendChild(solWrap);

      const group = element("div", "card-actions");
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", "Tự chấm câu " + (index + 1));
      GRADES.forEach(([value, text]) => {
        const choice = button(text, "btn btn-sm", () => {
          exam.grades[q.id] = value;
          /* Cập nhật hàng đợi câu yếu từ phòng thi */
          if (value < 1) {
            weakExamMap[q.id] = value;
          } else {
            delete weakExamMap[q.id];
          }
          saveValue(WEAK_EXAM_KEY, JSON.stringify(weakExamMap));
          saveExam();
          saveHistory();
          touchActivity();
          playAudio(value === 1 ? "playSuccess" : "playClick");
          Array.from(group.children).forEach((item) => {
            item.setAttribute("aria-pressed", String(item === choice));
          });
          renderResult();
          updateExamNav();
        });
        choice.setAttribute("aria-pressed", String(exam.grades[q.id] === value));
        group.appendChild(choice);
      });
      card.appendChild(group);
    }
    return card;
  }

  /* In đề / Xuất PDF */
  function triggerPrint(mode) {
    const titleEl = document.getElementById("print-title");
    const subEl = document.getElementById("print-subtitle");
    const totalQ = exam ? exam.ids.length : 0;
    titleEl.textContent =
      mode === "with-solutions"
        ? "ĐỀ KIỂM TRA GIẢI TÍCH 1 (KÈM LỜI GIẢI)"
        : "ĐỀ KIỂM TRA GIẢI TÍCH 1";
    subEl.textContent =
      "Số câu: " + totalQ + " • Ngày in: " + new Date().toLocaleDateString("vi-VN");

    document.body.classList.remove("print-questions-only", "print-with-solutions");
    document.body.classList.add(mode === "with-solutions" ? "print-with-solutions" : "print-questions-only");
    closeDialog(printDialog);
    setTimeout(() => window.print(), 60);
  }

  window.addEventListener("afterprint", () => {
    document.body.classList.remove("print-questions-only", "print-with-solutions");
  });

  document.getElementById("print-close").addEventListener("click", () => closeDialog(printDialog));
  printDialog.addEventListener("click", (e) => {
    if (e.target === printDialog) closeDialog(printDialog);
  });
  document.getElementById("print-questions-only").addEventListener("click", () => triggerPrint("questions-only"));
  document.getElementById("print-with-solutions").addEventListener("click", () => triggerPrint("with-solutions"));

  function renderExam() {
    clearInterval(timerId);
    examSetup.hidden = true;
    examRun.hidden = false;
    setPracticeLock(!exam.submitted);

    const list = document.getElementById("exam-questions");
    const nav = document.getElementById("exam-nav");
    const actions = document.getElementById("exam-actions");
    list.textContent = "";
    nav.textContent = "";
    actions.textContent = "";

    exam.ids.forEach((id, idx) => {
      const q = questionById(id);
      if (!q) return;
      const card = createExamCard(q, idx);
      list.appendChild(card);
      renderMath(card);
      nav.appendChild(button(String(idx + 1), "btn", () => card.scrollIntoView({ behavior: "smooth", block: "start" })));
    });
    updateExamNav();

    document.getElementById("exam-result").hidden = !exam.submitted;
    const status = document.getElementById("exam-status");
    if (exam.submitted) {
      status.textContent = "✅ Đã nộp bài — Tự chấm điểm";
      status.classList.remove("urgent");
      actions.appendChild(button("🖨️ In đề / PDF", "btn btn-sm", () => openDialog(printDialog)));
      actions.appendChild(button("✏️ Bảng nháp", "btn btn-sm", openScratchpad));
      actions.appendChild(button("Tạo đề mới", "btn primary btn-sm", closeExam));
      renderResult();
    } else {
      actions.appendChild(button("✏️ Bảng nháp", "btn btn-sm", openScratchpad));
      actions.appendChild(button("🖨️ In đề", "btn btn-sm", () => triggerPrint("questions-only")));
      actions.appendChild(
        button("Hủy bài", "btn btn-sm", () => {
          if (window.confirm("Hủy bài thi này? Bài làm sẽ không được lưu.")) closeExam();
        })
      );
      actions.appendChild(
        button("Nộp bài", "btn primary btn-sm", () => {
          const blank = exam.ids.filter((id) => !(exam.answers[id] || "").trim()).length;
          const msg = blank ? "Còn " + blank + " câu chưa nhập nháp/đáp án. Vẫn nộp bài?" : "Nộp bài ngay?";
          if (window.confirm(msg)) submitExam(false);
        })
      );
      timerId = setInterval(tick, 500);
      tick();
    }
  }

  function renderHistory() {
    const box = document.getElementById("exam-history");
    box.textContent = "";
    if (!historyList.length) {
      box.appendChild(element("p", "muted", "Chưa có bài kiểm tra nào. Làm bài đầu tiên để xem điểm và các dạng cần ôn."));
      return;
    }
    const totals = {};
    const list = element("ul", "stats");
    historyList.forEach((entry) => {
      const tag = entry.source === "weak" ? " [Đề câu yếu]" : "";
      list.appendChild(
        element(
          "li",
          "",
          new Date(entry.id).toLocaleString("vi-VN") + tag + ": " +
          formatScore(entry.score) + "/10 (" + entry.total + " câu" +
          (entry.graded < entry.total ? ", mới chấm " + entry.graded : "") + ")"
        )
      );
      Object.entries(entry.types || {}).forEach(([name, stat]) => {
        totals[name] = totals[name] || { got: 0, max: 0 };
        totals[name].got += stat.got;
        totals[name].max += stat.max;
      });
    });
    box.appendChild(list);
    if (Object.keys(totals).length) {
      box.appendChild(element("h3", "", "Tổng hợp theo dạng bài"));
      box.appendChild(typeTable(totals));
    }
    box.appendChild(
      button("Xóa lịch sử kiểm tra", "btn btn-sm btn-danger", () => {
        if (!window.confirm("Xóa toàn bộ lịch sử kiểm tra?")) return;
        historyList = [];
        saveValue(HISTORY_KEY, "[]");
        renderHistory();
      })
    );
  }

  PART_IDS.forEach((partId) => {
    const count = questions.filter((q) => q.partId === partId).length;
    const label = element("label", "check");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.value = String(partId);
    box.checked = count > 0;
    box.disabled = count === 0;
    box.addEventListener("change", updateExamInfo);
    label.appendChild(box);
    label.appendChild(document.createTextNode("Tập " + partId + " (" + count + " câu)"));
    examParts.appendChild(label);
  });

  fillSelect(examLevel, "Trộn từ Dễ đến Rất khó", Object.entries(LEVELS));
  examSize.addEventListener("change", () => {
    document.getElementById("exam-time").value = { "5": "30", "10": "60", "15": "90" }[examSize.value] || "30";
    updateExamInfo();
  });
  examLevel.addEventListener("change", updateExamInfo);
  examStart.addEventListener("click", startExam);

  /* ---------- Hiệu ứng Pháo hoa giấy Canvas ---------- */
  function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const colors = ["#2c52d8", "#10b981", "#f59e0b", "#e11d48", "#8b5cf6", "#06b6d4"];
    const pieces = [];
    for (let i = 0; i < 110; i++) {
      pieces.push({
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.4,
        vx: (Math.random() - 0.5) * 4.5,
        vy: 2.8 + Math.random() * 4.2,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        color: colors[i % colors.length]
      });
    }
    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vrot;
        if (p.y < h + 20) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - elapsed / 3800);
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (alive && elapsed < 3800) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Khởi động toàn bộ ứng dụng ---------- */
  applyTheme(document.documentElement.getAttribute("data-theme") || "light");
  renderPomodoro();
  syncAudioUI();
  setPracticeMode(practiceMode);
  showPart(currentPartId);
  buildFlashPartChips();
  buildFlashDeck(false);
  updateExamInfo();
  renderHistory();

  /* Khôi phục bài kiểm tra đang làm dở */
  const savedExam = readJson(EXAM_KEY, null);
  if (savedExam && Array.isArray(savedExam.ids) && savedExam.ids.length && savedExam.ids.every(questionById)) {
    exam = savedExam;
    renderExam();
  }

  const savedTab = readValue(TAB_KEY);
  showTab(TAB_IDS.includes(savedTab) ? savedTab : "dashboard");
})();
