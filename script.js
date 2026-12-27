"use strict";

/* ---------- Dữ liệu: chạy được cả khi chưa có file data nào ---------- */
const DATA = window.GT1_DATA || { parts: [], questions: [] };
const PART_IDS = [1, 2, 3, 4, 5];
const TAB_IDS = ["theory", "practice", "exam"];

/* ---------- Lưu trữ an toàn ---------- */
function saveValue(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* trình duyệt chặn lưu trữ */ }
}
function readValue(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

/* ---------- Hiển thị công thức KaTeX ---------- */
function renderMath(element) {
  if (typeof window.renderMathInElement !== "function") return;
  window.renderMathInElement(element, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false
  });
}

/* ---------- Sáng / Tối ---------- */
const themeBtn = document.getElementById("theme-btn");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "Chế độ sáng" : "Chế độ tối";
}

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  saveValue("gt1-theme", next);
});

/* ---------- Chuyển tab ---------- */
const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));

function showTab(name) {
  const active = TAB_IDS.includes(name) ? name : "theory";
  tabButtons.forEach((button) => {
    const selected = button.dataset.tab === active;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    document.getElementById("panel-" + button.dataset.tab).hidden = !selected;
  });
  saveValue("gt1-tab", active);
}

tabButtons.forEach((button, index) => {
  button.addEventListener("click", () => showTab(button.dataset.tab));
  button.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = tabButtons[(index + step + tabButtons.length) % tabButtons.length];
    showTab(next.dataset.tab);
    next.focus();
  });
});

/* ---------- Lý thuyết theo Tập ---------- */
const partChips = document.getElementById("part-chips");
const theoryContent = document.getElementById("theory-content");

function showPart(partId) {
  const part = DATA.parts.find((item) => item.partId === partId);
  if (part) {
    // title và theoryHtml do nhóm dự án tự viết trong data-pX.js
    theoryContent.innerHTML = "<h3>" + part.title + "</h3>" + part.theoryHtml;
    renderMath(theoryContent);
  } else {
    theoryContent.innerHTML =
      "<h3>Tập " + partId + " chưa có dữ liệu</h3>" +
      "<p class=\"muted\">Nội dung sẽ hiện ở đây sau khi thêm file data-p" + partId + ".js.</p>";
  }
  Array.from(partChips.children).forEach((chip) => {
    chip.setAttribute("aria-pressed", String(Number(chip.dataset.part) === partId));
  });
  saveValue("gt1-part", String(partId));
}

PART_IDS.forEach((partId) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "btn";
  chip.dataset.part = String(partId);
  chip.textContent = "Tập " + partId;
  chip.addEventListener("click", () => showPart(partId));
  partChips.appendChild(chip);
});

/* ---------- Hộp thoại bảng công thức ---------- */
const dialog = document.getElementById("formula-dialog");

document.getElementById("formula-btn").addEventListener("click", () => {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
});

document.getElementById("formula-close").addEventListener("click", () => {
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
});

// Bấm ra vùng nền tối để đóng
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

/* ---------- Luyện tập ---------- */
const LEVELS = { "de": "Dễ", "trung-binh": "Trung bình", "kha": "Khá", "kho": "Khó", "rat-kho": "Rất khó" };
const STATUSES = { "new": "Chưa làm", "understood": "Đã hiểu", "review": "Cần xem lại", "star": "Đánh dấu sao" };
const PAGE_SIZE = 20;
const PROGRESS_KEY = "gt1-progress";

const questions = DATA.questions.slice().sort((a, b) => a.id - b.id);
const filterPart = document.getElementById("filter-part");
const filterType = document.getElementById("filter-type");
const filterLevel = document.getElementById("filter-level");
const filterStatus = document.getElementById("filter-status");
const filterSearch = document.getElementById("filter-search");
const practiceList = document.getElementById("practice-list");
const loadMore = document.getElementById("load-more");
let visibleLimit = PAGE_SIZE;

let progress = {};
try {
  const stored = JSON.parse(readValue(PROGRESS_KEY));
  if (stored && typeof stored === "object") progress = stored;
} catch (e) { /* dữ liệu cũ bị hỏng thì bắt đầu lại */ }

function getRecord(id) {
  return progress[id] || { status: "new", star: false, note: "" };
}

function updateRecord(id, changes) {
  progress[id] = Object.assign({}, getRecord(id), changes);
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {
    document.getElementById("storage-warning").hidden = false;
  }
}

/* Bỏ dấu tiếng Việt để tìm "dao ham" cũng ra "đạo hàm" */
function plain(text) {
  return String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function fillSelect(select, allLabel, entries) {
  const current = select.value;
  select.textContent = "";
  select.add(new Option(allLabel, ""));
  entries.forEach(([value, label]) => select.add(new Option(label, value)));
  select.value = entries.some(([value]) => String(value) === current) ? current : "";
}

/* Danh sách Dạng bài thay đổi theo Tập đang chọn */
function fillTypes() {
  const names = new Map();
  questions.forEach((q) => {
    if (!filterPart.value || q.partId === Number(filterPart.value)) names.set(q.typeId, q.typeName);
  });
  fillSelect(filterType, "Tất cả các dạng", Array.from(names).sort((a, b) => a[0] - b[0]));
}

function matches(q) {
  const record = getRecord(q.id);
  if (filterPart.value && q.partId !== Number(filterPart.value)) return false;
  if (filterType.value && q.typeId !== Number(filterType.value)) return false;
  if (filterLevel.value && q.difficulty !== filterLevel.value) return false;
  if (filterStatus.value === "star" && !record.star) return false;
  if (filterStatus.value && filterStatus.value !== "star" && record.status !== filterStatus.value) return false;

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
    const row = element("label", "progress-row", "Tập " + partId + ": đã hiểu " + done + "/" + inPart.length + " câu");
    const bar = element("progress");
    bar.max = inPart.length;
    bar.value = done;
    row.appendChild(bar);
    box.appendChild(row);
  });
}

function createCard(q) {
  const card = element("article", "sheet card");

  const head = element("div", "card-head");
  head.appendChild(element("h3", "", "Câu " + q.id));
  head.appendChild(element("span", "level level-" + q.difficulty, LEVELS[q.difficulty] || q.difficulty));
  card.appendChild(head);
  card.appendChild(element("p", "muted type-name", "Tập " + q.partId + ". " + q.typeName));

  /* Dùng textContent để dấu < > trong công thức không bị hiểu nhầm thành HTML */
  card.appendChild(element("div", "math-text", q.question));

  const actions = element("div", "card-actions");
  const toggle = element("button", "btn primary", "Xem lời giải");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  actions.appendChild(toggle);

  const statusButtons = ["understood", "review", "star"].map((key) => {
    const button = element("button", "btn", STATUSES[key]);
    button.type = "button";
    const isOn = () => (key === "star" ? getRecord(q.id).star : getRecord(q.id).status === key);
    button.setAttribute("aria-pressed", String(isOn()));
    button.addEventListener("click", () => {
      if (key === "star") updateRecord(q.id, { star: !isOn() });
      else updateRecord(q.id, { status: isOn() ? "new" : key });
      statusButtons.forEach((item) => item.refresh());
      renderProgress();
      if (filterStatus.value) renderList();
    });
    button.refresh = () => button.setAttribute("aria-pressed", String(isOn()));
    actions.appendChild(button);
    return button;
  });
  card.appendChild(actions);

  const solution = element("div", "solution math-text", q.solution);
  solution.hidden = true;
  card.appendChild(solution);
  let rendered = false;
  toggle.addEventListener("click", () => {
    solution.hidden = !solution.hidden;
    toggle.textContent = solution.hidden ? "Xem lời giải" : "Ẩn lời giải";
    toggle.setAttribute("aria-expanded", String(!solution.hidden));
    if (!rendered) { renderMath(solution); rendered = true; }
  });

  const noteLabel = element("label", "note", "Ghi chú / nháp của bạn");
  const note = element("textarea");
  note.rows = 3;
  note.value = getRecord(q.id).note;
  note.addEventListener("input", () => updateRecord(q.id, { note: note.value }));
  noteLabel.appendChild(note);
  card.appendChild(noteLabel);

  return card;
}

function renderList() {
  const found = questions.filter(matches);
  practiceList.textContent = "";
  found.slice(0, visibleLimit).forEach((q) => {
    const card = createCard(q);
    practiceList.appendChild(card);
    renderMath(card.querySelector(".math-text"));
  });
  if (!found.length) {
    practiceList.appendChild(element("div", "sheet empty", questions.length
      ? "Không có câu nào khớp bộ lọc. Bấm \"Xóa bộ lọc\" để xem lại tất cả."
      : "Chưa nạp được dữ liệu. Kiểm tra file data-p1.js đã nằm ở thư mục gốc chưa."));
  }
  loadMore.hidden = found.length <= visibleLimit;
  document.getElementById("question-count").textContent =
    "Đang hiện " + Math.min(found.length, visibleLimit) + " / " + found.length +
    " câu phù hợp (đã nạp " + questions.length + " câu)";
}

function onFilterChange() {
  visibleLimit = PAGE_SIZE;
  renderList();
}

fillSelect(filterPart, "Tất cả các tập", PART_IDS.map((id) => [id, "Tập " + id]));
fillSelect(filterLevel, "Mọi độ khó", Object.entries(LEVELS));
fillSelect(filterStatus, "Mọi trạng thái", Object.entries(STATUSES));
fillTypes();

filterPart.addEventListener("change", () => { fillTypes(); onFilterChange(); });
[filterType, filterLevel, filterStatus].forEach((select) => select.addEventListener("change", onFilterChange));
filterSearch.addEventListener("input", onFilterChange);
loadMore.addEventListener("click", () => { visibleLimit += PAGE_SIZE; renderList(); });
document.getElementById("filter-reset").addEventListener("click", () => {
  [filterPart, filterType, filterLevel, filterStatus, filterSearch].forEach((field) => { field.value = ""; });
  fillTypes();
  onFilterChange();
});
document.getElementById("practice-formula").addEventListener("click", () => {
  document.getElementById("formula-btn").click();
});

/* ---------- Phòng Kiểm tra ---------- */
const EXAM_KEY = "gt1-exam";
const HISTORY_KEY = "gt1-history";
const GRADES = [[1, "Đúng hoàn toàn"], [0.5, "Làm được một phần"], [0, "Chưa làm được"]];

const examSetup = document.getElementById("exam-setup");
const examRun = document.getElementById("exam-run");
const examSize = document.getElementById("exam-size");
const examLevel = document.getElementById("exam-level");
const examParts = document.getElementById("exam-parts");
const examStart = document.getElementById("exam-start");
let exam = null;
let timerId = null;

function readJson(key, fallback) {
  try {
    const value = JSON.parse(readValue(key));
    return value === null ? fallback : value;
  } catch (e) { return fallback; }
}

let historyList = readJson(HISTORY_KEY, []);
if (!Array.isArray(historyList)) historyList = [];

const questionById = (id) => questions.find((q) => q.id === id);
const saveExam = () => saveValue(EXAM_KEY, JSON.stringify(exam));
const formatScore = (value) => value.toLocaleString("vi-VN", { maximumFractionDigits: 2 });

function button(text, className, onClick) {
  const node = element("button", className, text);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function examPool() {
  const parts = Array.from(examParts.querySelectorAll("input:checked")).map((box) => Number(box.value));
  return questions.filter((q) => parts.includes(q.partId) && (!examLevel.value || q.difficulty === examLevel.value));
}

/* Trộn: lần lượt lấy mỗi độ khó một câu, rồi xếp đề từ Dễ đến Rất khó */
function pickQuestions(pool, size) {
  const order = Object.keys(LEVELS);
  const buckets = order.map((level) => shuffle(pool.filter((q) => q.difficulty === level)));
  const picked = [];
  while (picked.length < size && buckets.some((bucket) => bucket.length)) {
    buckets.forEach((bucket) => {
      if (bucket.length && picked.length < size) picked.push(bucket.pop());
    });
  }
  return picked.sort((a, b) => order.indexOf(a.difficulty) - order.indexOf(b.difficulty));
}

function updateExamInfo() {
  const available = examPool().length;
  const size = Number(examSize.value);
  examStart.disabled = available === 0;
  document.getElementById("exam-info").textContent =
    available === 0 ? "Không có câu nào trong phạm vi này. Hãy chọn thêm Tập hoặc đổi độ khó." :
    available < size ? "Phạm vi này chỉ có " + available + " câu, nên đề sẽ gồm " + available + " câu." :
    "Có " + available + " câu để tạo đề.";
}

function startExam() {
  const picked = pickQuestions(examPool(), Number(examSize.value));
  if (!picked.length) return;
  const now = Date.now();
  exam = {
    startedAt: now,
    endAt: now + Number(document.getElementById("exam-time").value) * 60000,
    ids: picked.map((q) => q.id),
    answers: {},
    grades: {},
    submitted: false
  };
  saveExam();
  renderExam();
  examRun.scrollIntoView();
}

function setPracticeLock(locked) {
  document.getElementById("practice-locked").hidden = !locked;
  document.getElementById("practice-body").hidden = locked;
}

function tick() {
  if (!exam || exam.submitted) return;
  const left = Math.max(0, Math.ceil((exam.endAt - Date.now()) / 1000));
  const status = document.getElementById("exam-status");
  status.textContent = "Còn lại " + String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
  status.classList.toggle("urgent", left <= 60);
  status.setAttribute("aria-live", left <= 60 ? "polite" : "off");
  if (left === 0) submitExam(true);
}

function submitExam(auto) {
  if (!exam || exam.submitted) return;
  exam.submitted = true;
  exam.auto = auto;
  exam.usedMs = Math.min(Date.now(), exam.endAt) - exam.startedAt;
  saveExam();
  saveHistory();
  renderExam();
  examRun.scrollIntoView();
}

function closeExam() {
  clearInterval(timerId);
  exam = null;
  try { localStorage.removeItem(EXAM_KEY); } catch (e) { /* bỏ qua */ }
  examRun.hidden = true;
  examSetup.hidden = false;
  setPracticeLock(false);
  renderHistory();
}

/* Điểm và thống kê theo Dạng bài (chỉ tính câu đã chấm) */
function summarize() {
  const types = {};
  let got = 0;
  let graded = 0;
  exam.ids.forEach((id) => {
    const grade = exam.grades[id];
    if (grade === undefined) return;
    const name = questionById(id).typeName;
    types[name] = types[name] || { got: 0, max: 0 };
    types[name].got += grade;
    types[name].max += 1;
    got += grade;
    graded += 1;
  });
  return { types, graded, total: exam.ids.length, score: (got / exam.ids.length) * 10 };
}

function saveHistory() {
  const entry = Object.assign({ id: exam.startedAt, usedMs: exam.usedMs }, summarize());
  const index = historyList.findIndex((item) => item.id === entry.id);
  if (index >= 0) historyList[index] = entry;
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
      const item = element("li", percent < 50 ? "weak" : "",
        name + ": " + percent + "% (" + formatScore(stat.got) + "/" + stat.max + " câu)" +
        (percent < 50 ? ", cần ôn lại" : ""));
      list.appendChild(item);
    });
  return list;
}

function renderResult() {
  const box = document.getElementById("exam-result");
  const summary = summarize();
  const minutes = Math.floor(exam.usedMs / 60000);
  const seconds = Math.floor(exam.usedMs / 1000) % 60;
  box.textContent = "";
  box.appendChild(element("h3", "", "Điểm: " + formatScore(summary.score) + " / 10"));
  box.appendChild(element("p", "muted",
    (exam.auto ? "Hết giờ, bài đã được nộp tự động. " : "") +
    "Thời gian làm: " + minutes + " phút " + seconds + " giây. Đã chấm " + summary.graded + "/" + summary.total + " câu."));
  if (summary.graded < summary.total) {
    box.appendChild(element("p", "", "So bài với lời giải rồi chọn mức độ cho từng câu. Câu chưa chấm tạm tính 0 điểm."));
  }
  if (summary.graded) box.appendChild(typeTable(summary.types));
}

function updateNav() {
  Array.from(document.getElementById("exam-nav").children).forEach((item, index) => {
    const id = exam.ids[index];
    const done = exam.submitted ? exam.grades[id] !== undefined : Boolean((exam.answers[id] || "").trim());
    item.classList.toggle("done", done);
    item.setAttribute("aria-label", "Câu " + (index + 1) + (done ? (exam.submitted ? ", đã chấm" : ", đã làm") : ""));
  });
}

function createExamCard(q, index) {
  const card = element("article", "sheet card exam-card");
  const head = element("div", "card-head");
  head.appendChild(element("h3", "", "Câu " + (index + 1)));
  head.appendChild(element("span", "level level-" + q.difficulty, LEVELS[q.difficulty] || q.difficulty));
  card.appendChild(head);
  if (exam.submitted) card.appendChild(element("p", "muted type-name", "Câu gốc số " + q.id + ". " + q.typeName));
  card.appendChild(element("div", "math-text", q.question));

  const label = element("label", "note", "Đáp án / nháp của bạn");
  const input = element("textarea");
  input.rows = 4;
  input.value = exam.answers[q.id] || "";
  input.readOnly = exam.submitted;
  input.addEventListener("input", () => {
    exam.answers[q.id] = input.value;
    saveExam();
    updateNav();
  });
  label.appendChild(input);
  card.appendChild(label);

  if (exam.submitted) {
    card.appendChild(element("h4", "", "Lời giải"));
    card.appendChild(element("div", "solution math-text", q.solution));
    const group = element("div", "card-actions");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Tự chấm câu " + (index + 1));
    GRADES.forEach(([value, text]) => {
      const choice = button(text, "btn", () => {
        exam.grades[q.id] = value;
        saveExam();
        saveHistory();
        Array.from(group.children).forEach((item) => item.setAttribute("aria-pressed", String(item === choice)));
        renderResult();
        updateNav();
      });
      choice.setAttribute("aria-pressed", String(exam.grades[q.id] === value));
      group.appendChild(choice);
    });
    card.appendChild(group);
  }
  return card;
}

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

  exam.ids.forEach((id, index) => {
    const card = createExamCard(questionById(id), index);
    list.appendChild(card);
    renderMath(card);
    nav.appendChild(button(String(index + 1), "btn", () => card.scrollIntoView({ block: "start" })));
  });
  updateNav();

  document.getElementById("exam-result").hidden = !exam.submitted;
  const status = document.getElementById("exam-status");
  if (exam.submitted) {
    status.textContent = "Đã nộp bài";
    status.classList.remove("urgent");
    actions.appendChild(button("Tạo đề mới", "btn primary", closeExam));
    renderResult();
  } else {
    actions.appendChild(button("Hủy bài", "btn", () => {
      if (window.confirm("Hủy bài thi này? Bài làm sẽ không được lưu.")) closeExam();
    }));
    actions.appendChild(button("Nộp bài", "btn primary", () => {
      const blank = exam.ids.filter((id) => !(exam.answers[id] || "").trim()).length;
      const message = blank ? "Còn " + blank + " câu chưa nhập đáp án. Vẫn nộp bài?" : "Nộp bài ngay?";
      if (window.confirm(message)) submitExam(false);
    }));
    timerId = setInterval(tick, 500);
    tick();
  }
}

function renderHistory() {
  const box = document.getElementById("exam-history");
  box.textContent = "";
  if (!historyList.length) {
    box.appendChild(element("p", "muted", "Chưa có bài nào. Làm bài đầu tiên để xem điểm và các dạng cần ôn."));
    return;
  }
  const totals = {};
  const list = element("ul", "stats");
  historyList.forEach((entry) => {
    list.appendChild(element("li", "",
      new Date(entry.id).toLocaleString("vi-VN") + ": " + formatScore(entry.score) + "/10, " +
      entry.total + " câu" + (entry.graded < entry.total ? " (mới chấm " + entry.graded + ")" : "")));
    Object.entries(entry.types).forEach(([name, stat]) => {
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
  box.appendChild(button("Xóa lịch sử", "btn", () => {
    if (!window.confirm("Xóa toàn bộ lịch sử kiểm tra?")) return;
    historyList = [];
    saveValue(HISTORY_KEY, "[]");
    renderHistory();
  }));
}

PART_IDS.forEach((partId) => {
  const count = questions.filter((q) => q.partId === partId).length;
  const label = element("label", "check");
  const box = element("input");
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
  document.getElementById("exam-time").value = { "5": "30", "10": "60", "15": "90" }[examSize.value];
  updateExamInfo();
});
examLevel.addEventListener("change", updateExamInfo);
examStart.addEventListener("click", startExam);
updateExamInfo();
renderHistory();

/* Khôi phục bài đang làm dở nếu tải lại trang */
const savedExam = readJson(EXAM_KEY, null);
if (savedExam && Array.isArray(savedExam.ids) && savedExam.ids.length && savedExam.ids.every(questionById)) {
  exam = savedExam;
  renderExam();
}

/* ---------- Khởi động ---------- */
applyTheme(document.documentElement.getAttribute("data-theme"));
showTab(readValue("gt1-tab"));
const savedPart = Number(readValue("gt1-part"));
showPart(PART_IDS.includes(savedPart) ? savedPart : 1);
renderMath(dialog);

renderProgress();
renderList();
