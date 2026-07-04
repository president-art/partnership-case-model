let activeTag = null;

// 7종 고정 제휴 유형 분류 (CLAUDE.md "제휴 유형 분류" 참고). 데이터에서 동적으로 뽑지 않고
// 고정 순서로 표시해, 아직 사례가 없는 유형도 노출한다.
const PARTNERSHIP_TYPES = [
  { name: "기술", desc: "공동 R&D, 기술 라이센싱, 기술 지원 및 컨설팅" },
  { name: "영업마케팅", desc: "공동 영업, 유통망 활용, 공동 마케팅" },
  { name: "신시장진출", desc: "신규 시장 개척, 해외 시장 진출, 규제 대응" },
  { name: "브랜드", desc: "공동 브랜딩, 브랜드 활용, 품질 보증" },
  { name: "자산공유", desc: "생산 설비 공유, 인프라 활용, 원자재 공동 구매" },
  { name: "복합", desc: "기술+브랜드, 기술+영업, 전방위 협업" },
  { name: "경쟁사", desc: "산업 표준화, 감독 규제 공동 대응, 리스크 분담 등" }
];

// --- Theme ---

function updateToggleButton(theme) {
  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const isDark = theme === "dark";
  btn.setAttribute("aria-pressed", String(isDark));
  icon.textContent = isDark ? "☀️" : "🌙";
}

function initTheme() {
  const theme = document.documentElement.getAttribute("data-theme") || "light";
  updateToggleButton(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateToggleButton(next);
}

// --- Helpers ---

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function formatDate(dateStr) {
  return dateStr;
}

// --- Rendering ---

function cardTemplate(c) {
  const typeTag = `<span class="tag-badge type-badge">${escapeHtml(c.partnershipType)}</span>`;
  const participantBadges = c.participants
    .map((p) => `<span class="participant-badge">${escapeHtml(p.name)}</span>`)
    .join("");
  return `
    <article class="case-card" data-id="${escapeHtml(c.id)}" tabindex="0" role="button" aria-label="${escapeHtml(c.title)} 상세보기">
      <div class="card-type-tags">${typeTag}</div>
      <h3>${escapeHtml(c.title)}</h3>
      <p class="summary">${escapeHtml(c.summary)}</p>
      <div class="card-participants">${participantBadges}</div>
      <time class="card-date" datetime="${escapeHtml(c.date)}">${escapeHtml(formatDate(c.date))}</time>
    </article>
  `;
}

function renderCards(cases) {
  const grid = document.getElementById("card-grid");
  grid.innerHTML = cases.map(cardTemplate).join("");
  document.getElementById("empty-state").hidden = cases.length > 0;
  document.getElementById("result-count").textContent = `${cases.length}건`;
}

function renderFilterChips() {
  const container = document.getElementById("filter-chips");
  const allChip = `<button type="button" class="chip" data-tag="" aria-pressed="true">전체</button>`;
  const chips = PARTNERSHIP_TYPES
    .map((t) => `<button type="button" class="chip" data-tag="${escapeHtml(t.name)}" aria-pressed="false" title="${escapeHtml(t.desc)}">${escapeHtml(t.name)}</button>`)
    .join("");
  container.innerHTML = allChip + chips;
  container.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    activeTag = chip.dataset.tag || null;
    container.querySelectorAll(".chip").forEach((c) => {
      c.setAttribute("aria-pressed", String(c === chip));
    });
    applyFilters();
  });
}

// --- Filter + search ---

function applyFilters() {
  const q = document.getElementById("search-input").value.trim().toLowerCase();
  const filtered = CASES.filter((c) => {
    const matchesTag = !activeTag || c.partnershipType === activeTag;
    const haystack = [c.title, c.summary, ...c.tags].join(" ").toLowerCase();
    const matchesQuery = !q || haystack.includes(q);
    return matchesTag && matchesQuery;
  });
  renderCards(filtered);
}

// --- Modal ---

function participantDetailTemplate(p) {
  return `
    <div class="participant-detail">
      <div class="participant-detail-header">${escapeHtml(p.name)} <span class="tag-badge">${escapeHtml(p.type)}</span></div>
      <div class="participant-detail-col">
        <h4>제공 자원</h4>
        <p>${escapeHtml(p.provides)}</p>
      </div>
      <div class="participant-detail-col">
        <h4>기대 효과</h4>
        <p>${escapeHtml(p.expects)}</p>
      </div>
    </div>
  `;
}

function modalTemplate(c) {
  const participants = c.participants.map(participantDetailTemplate).join("");
  const tags = c.tags.map((t) => `<span class="tag-badge">${escapeHtml(t)}</span>`).join("");
  return `
    <h2 id="modal-title">${escapeHtml(c.title)}</h2>
    <p class="modal-meta">${escapeHtml(c.partnershipType)} · ${escapeHtml(c.partnershipSubtype)} · <time datetime="${escapeHtml(c.date)}">${escapeHtml(c.date)}</time></p>
    <p class="modal-summary">${escapeHtml(c.summary)}</p>
    ${participants}
    <div class="modal-tags">${tags}</div>
    <div class="modal-source">
      출처: <a href="${escapeHtml(c.source.url)}" target="_blank" rel="noopener">${escapeHtml(c.source.name)}</a>
      (${escapeHtml(c.source.publishedAt)})
    </div>
  `;
}

function openModal(caseObj) {
  document.getElementById("modal-body").innerHTML = modalTemplate(caseObj);
  const dialog = document.getElementById("case-modal");
  dialog.showModal();
}

function setupModal() {
  const dialog = document.getElementById("case-modal");
  document.getElementById("modal-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });
}

function setupCardGrid() {
  const grid = document.getElementById("card-grid");
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".case-card");
    if (!card) return;
    const caseObj = CASES.find((c) => c.id === card.dataset.id);
    if (caseObj) openModal(caseObj);
  });
  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".case-card");
    if (!card) return;
    e.preventDefault();
    const caseObj = CASES.find((c) => c.id === card.dataset.id);
    if (caseObj) openModal(caseObj);
  });
}

// --- Init ---

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderFilterChips();
  renderCards(CASES);
  setupCardGrid();
  setupModal();
  document.getElementById("search-input").addEventListener("input", applyFilters);
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
});
