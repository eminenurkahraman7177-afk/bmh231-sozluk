const searchInput = document.getElementById("searchInput");
const weekFiltersEl = document.getElementById("weekFilters");
const conceptsGridEl = document.getElementById("conceptsGrid");
const resultCountEl = document.getElementById("resultCount");
const courseTitleEl = document.getElementById("courseTitle");
const courseMetaEl = document.getElementById("courseMeta");

let allConcepts = [];
let selectedWeek = "all";
let searchQuery = "";

async function init() {
  try {
    const response = await fetch("./kavramlar.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    allConcepts = Array.isArray(data.kavramlar) ? data.kavramlar : [];

    if (data.ders) {
      courseTitleEl.textContent = `${data.ders} — Kavram Sözlüğü`;
    }

    const metaParts = [];
    if (data.ogretim_uyesi) metaParts.push(data.ogretim_uyesi);
    if (Array.isArray(data.haftalar) && data.haftalar.length > 0) {
      metaParts.push(`Haftalar: ${data.haftalar.join(", ")}`);
    }
    courseMetaEl.textContent = metaParts.join(" • ");

    renderWeekButtons(Array.isArray(data.haftalar) ? data.haftalar : []);
    renderConcepts();
  } catch (err) {
    courseMetaEl.textContent = "Veri yüklenirken bir hata oluştu.";
    conceptsGridEl.innerHTML = `
      <div class="empty-state">
        <strong>kavramlar.json</strong> okunamadı (${err.message}). Dosyanın aynı dizinde olduğundan ve bir yerel/canlı sunucu üzerinden açıldığından emin ol.
      </div>
    `;
  }
}

function renderWeekButtons(weeks) {
  weeks.forEach((week) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "week-btn";
    btn.dataset.week = String(week);
    btn.textContent = `${week}. Hafta`;

    btn.addEventListener("click", () => {
      selectedWeek = String(week);
      updateActiveWeekButton();
      renderConcepts();
    });

    weekFiltersEl.appendChild(btn);
  });

  const allBtn = weekFiltersEl.querySelector('[data-week="all"]');
  allBtn.addEventListener("click", () => {
    selectedWeek = "all";
    updateActiveWeekButton();
    renderConcepts();
  });
}

function updateActiveWeekButton() {
  const buttons = weekFiltersEl.querySelectorAll(".week-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.week === selectedWeek);
  });
}

function renderConcepts() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = allConcepts.filter((item) => {
    const itemWeek = item.hafta !== undefined && item.hafta !== null ? String(item.hafta) : "";
    const weekMatch = selectedWeek === "all" || itemWeek === selectedWeek;

    const searchableText = [
      item.kavram || "",
      item.tanim || "",
      item.ornek || "",
      itemWeek ? `${itemWeek}. hafta` : ""
    ]
      .join(" ")
      .toLowerCase();

    const searchMatch = !normalizedQuery || searchableText.includes(normalizedQuery);
    return weekMatch && searchMatch;
  });

  resultCountEl.textContent = `${filtered.length} kavram gösteriliyor (toplam ${allConcepts.length})`;

  if (filtered.length === 0) {
    conceptsGridEl.innerHTML = `
      <div class="empty-state">
        Seçili filtre veya arama kriterine uygun kavram bulunamadı.
      </div>
    `;
    return;
  }

  conceptsGridEl.innerHTML = filtered
    .map((item) => {
      const weekBadge =
        item.hafta !== undefined && item.hafta !== null
          ? `<span class="week-badge">${item.hafta}. Hafta</span>`
          : "";

      return `
        <article class="card">
          <div class="card-header">
            <h2>${escapeHtml(item.kavram || "")}</h2>
            ${weekBadge}
          </div>
          <div>
            <div class="card-section-label">Tanım</div>
            <p>${escapeHtml(item.tanim || "")}</p>
          </div>
          <div>
            <div class="card-section-label">Örnek</div>
            <div class="example-box">${escapeHtml(item.ornek || "")}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderConcepts();
});

init();
