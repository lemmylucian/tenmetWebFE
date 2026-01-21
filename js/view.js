// =========================================
// DATA
// =========================================
const RESOURCES = [
  // ANNUAL (3)
  {
    title: "TEN/MET Annual Report 2024",
    description: "Highlights, achievements, partnerships and audited progress for the year 2024.",
    category: "annual",
    year: 2024,
    type: "PDF",
    size: "11.7 MB",
    tags: ["Annual", "Impact", "Finance"],
    url: "https://drive.google.com/file/d/1ekdy5l7UWPRe_pgyi7x-JLp1Zx1AFkJ9/view?usp=drive_link"
  },
  {
    title: "TEN/MET Annual Report 2023",
    description: "Annual achievements, partnerships and progress for the year 2023.",
    category: "annual",
    year: 2023,
    type: "PDF",
    size: "1.91 MB",
    tags: ["Annual", "Impact", "Governance"],
    url: "https://drive.google.com/file/d/1ycX4Uq-hxUgkJ0N5obrwNnglyFsd5lE9/view?usp=drive_link"
  },
  {
    title: "TEN/MET Annual Report 2022",
    description: "Yearly highlights, audited progress and member engagement activities for 2022.",
    category: "annual",
    year: 2022,
    type: "PDF",
    size: "—",
    tags: ["Annual", "Impact", "Members"],
    url: "assets/reports/TENMET-Annual-Report-2022.pdf"
  },

  // IQEC (3)
  {
    title: "IQEC Report 2023",
    description: "Key results, challenges and follow-up actions from 2023 activities.",
    category: "iqec",
    year: 2023,
    type: "PDF",
    size: "10.3",
    tags: ["IQEC", "M&E"],
    url: "https://drive.google.com/file/d/1YsON018IEAssdJ7z_aaeWfytpOh5L2jB/view?usp=drive_link"
  },
  {
    title: "IQEC Report 2024",
    description: "Highlights of stakeholder engagements, coordination and learning from 2024.",
    category: "iqec",
    year: 2024,
    type: "PDF",
    size: "28.1 MB",
    tags: ["IQEC", "Stakeholders"],
    url: "https://drive.google.com/file/d/19YtVEV-lGdQbA0Tv1yb8RdmV_XLwJua7/view?usp=drive_link"
  },
    {
    title: "IQEC Report 2025",
    description: "IQEC report on education quality and stakeholder engagement.",
    category: "iqec",
    year: 2025,
    type: "PDF",
    size: "23.7 MB",
    tags: ["IQEC", "M&E", "impact"],
    url: "https://drive.google.com/file/d/1VQ9SgKKmETVuFzjVVRGP-aIPfiphODbK/view"
  },

  // CSO (3)
  {
    title: "CSO  Report 2022/2023",
    description: "Civil society contributions, sector updates and key recommendations for 2025.",
    category: "CSO",
    year: 2023,
    type: "PDF",
    size: "915 KB",
    tags: ["CSO", "Education", "Advocacy"],
    url: "https://drive.google.com/file/d/1mQ6N1Fh-Q1Cotx4DVCJrRN48jJwSclPn/view?usp=drive_link"
  },
  {
    title: "CSO Contributions Report 2023/2024",
    description: "Monitoring findings on learning outcomes, inclusion and school-level challenges.",
    category: "CSO",
    year: 2024,
    type: "PDF",
    size: "4.16 MB",
    tags: ["CSO", "Education"],
    url: "https://drive.google.com/file/d/1GUQFcV8MrU6_9NwGDrNZnG7jqR5xlVfj/view?usp=drive_link"
  },
  {
    title: "CSO Contributions Report 2024/2025",
    description: "A compilation of CSO policy briefs supporting inclusive and quality education.",
    category: "CSO",
    year: 2025,
    type: "PDF",
    size: "12.6 MB",
    tags: ["CSO", "Policy"],
    url: "https://drive.google.com/file/d/1ep6tHee7xsKgOANmgsIsABbaowz2ZWIN/view?usp=drive_link"
  },

  // NEWSLETTER (3)
  {
    title: "TEN/MET Newsletter — March 2025",
    description: "Stories from the field, member updates, opportunities and upcoming events.",
    category: "newsletter",
    year: 2025,
    type: "PDF",
    size: "7.09 MB",
    tags: ["Newsletter", "Updates"],
    url: "https://drive.google.com/file/d/1QEdxMaHhkBtH2culyoMOWKax9U3Ntxdj/view?usp=drive_link"
  },
  {
    title: "TEN/MET Newsletter — August 2025",
    description: "Quarterly highlights, member stories and key announcements from TEN/MET.",
    category: "newsletter",
    year: 2025,
    type: "PDF",
    size: "9.75 MB",
    tags: ["Newsletter", "Members"],
    url: "https://drive.google.com/file/d/12fYLzawnx96Ehk-xQqX0dBM0lzgSUt0V/view?usp=drive_link"
  },
  {
    title: "TEN/MET Newsletter — November 2025",
    description: "Year-end reflections, achievements and upcoming priorities for the new year.",
    category: "newsletter",
    year: 2024,
    type: "PDF",
    size: "6.88 MB",
    tags: ["Newsletter", "Highlights"],
    url: "https://drive.google.com/file/d/1vOe96aiYNQ_s4MapNVePTtFA9zfs2LXP/view?usp=drive_link"
  },

  // PRESS (3)
  {
  title: "GAWE Report — Global Action Week for Education 2025",
  description: "Campaign activities, advocacy outcomes, media reach and lessons learned from GAWE 2025.",
  category: "gawe",
  year: 2025,
  type: "PDF",
  size: "20.2 MB",
  tags: ["GAWE", "Advocacy", "Campaign"],
  url: "https://drive.google.com/file/d/1Q3g6xSixvkumWNuXrHvgjkE-DWBztaxt/view?usp=drive_link"
},
{
  title: "GAWE Report — Global Action Week for Education 2024",
  description: "Highlights of GAWE 2024: coalition actions, public engagement, media coverage and policy asks.",
  category: "gawe",
  year: 2024,
  type: "PDF",
  size: "3.3 MB",
  tags: ["GAWE", "Advocacy", "Campaign"],
  url: "https://drive.google.com/file/d/1irtUWTBHUB1ZtI6x0_87SrAAM0z5t60K/view?usp=drive_link"
},
{
  title: "GAWE Report — Global Action Week for Education 2025",
  description: "GAWE 2025 report covering activities, stakeholder participation, outcomes and key recommendations.",
  category: "gawe",
  year: 2025,
  type: "PDF",
  size: "—",
  tags: ["GAWE", "Advocacy", "Campaign"],
  url: "assets/reports/GAWE-Report-2025.pdf"
},

  // AGM (3)
  {
    title: "Annual General Meeting Report 2025",
    description: "AGM resolutions, leadership updates, financial summary and action points.",
    category: "agm",
    year: 2025,
    type: "PDF",
    size: "—",
    tags: ["AGM", "Governance"],
    url: "assets/agm/TENMET-AGM-Report-2025.pdf"
  },
  {
    title: "Annual General Meeting Report 2024",
    description: "AGM minutes summary, resolutions and member commitments for 2024.",
    category: "agm",
    year: 2024,
    type: "PDF",
    size: "—",
    tags: ["AGM", "Members"],
    url: "assets/agm/TENMET-AGM-Report-2024.pdf"
  },
  {
    title: "Annual General Meeting Report 2023",
    description: "Highlights from AGM discussions, approvals and strategic direction for 2023.",
    category: "agm",
    year: 2023,
    type: "PDF",
    size: "—",
    tags: ["AGM", "Strategy"],
    url: "assets/agm/TENMET-AGM-Report-2023.pdf"
  }
];

// =========================================
// DOM
// =========================================
const grid = document.getElementById("resourceGrid");
const searchInput = document.getElementById("resourceSearch");
const clearBtn = document.querySelector(".resources__clear");
const chips = Array.from(document.querySelectorAll(".chip"));
const emptyState = document.getElementById("emptyState");
const resetBtn = document.getElementById("resetBtn");
const resourceCount = document.getElementById("resourceCount");
const resultCount = document.getElementById("resultCount");
const activeHint = document.getElementById("activeHint");

// ✅ Add this element in your HTML just below #resourceGrid
// <div class="resources__pagination" id="resourcesPagination"></div>
const paginationEl = document.getElementById("resourcesPagination");

// =========================================
// STATE
// =========================================
let activeFilter = "all";
let query = "";
let currentPage = 1;
const PAGE_SIZE = 6;

// =========================================
// HELPERS
// =========================================
const fmtCategory = (c) =>
({
  annual: "Annual Report",
  gawe: "GAWE",
  iqec: "IQEC",
  newsletter: "Newsletter",
  brief: "Brief",
  cso: "CSO Report",
  press: "Press Release",
  agm: "AGM Report"
}[c] || "Resource");

function fileIcon(type) {
  if (type === "ZIP") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h7l3 3v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M14 3v5h5" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M10 9h1v2h-1V9Zm0 3h1v2h-1v-2Zm0 3h1v2h-1v-2Z" fill="currentColor"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 3h7l3 3v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M14 3v5h5" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M9 14h6M9 17h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

function isProbablyPdf(url = "", type = "") {
  const u = String(url).toLowerCase();
  const t = String(type).toUpperCase();
  if (t === "PDF") return true;
  return u.endsWith(".pdf") || u.includes(".pdf?");
}

function matches(resource) {
  const q = query.trim().toLowerCase();
  const inFilter = activeFilter === "all" || resource.category === activeFilter;
  if (!q) return inFilter;

  const haystack = [
    resource.title,
    resource.description,
    resource.category,
    resource.type,
    resource.year,
    ...(resource.tags || [])
  ].join(" ").toLowerCase();

  return inFilter && haystack.includes(q);
}

function cardTemplate(r) {
  const safeUrl = r.url || "#";
  const pdf = isProbablyPdf(safeUrl, r.type);

  const downloadAttrs = pdf
    ? `target="_blank" rel="noopener" aria-label="Open ${r.title}"`
    : `download aria-label="Download ${r.title}"`;

  const previewAttrs = `target="_blank" rel="noopener" aria-label="Preview ${r.title}"`;

  return `
    <article class="card" data-category="${r.category}">
      <div class="card__top">
        <div class="card__meta">
          <div class="badge" title="Category">${fmtCategory(r.category)}</div>
          <h3 class="card__title">${r.title}</h3>
          <p class="card__desc">${r.description}</p>
        </div>
        <div class="card__icon" aria-hidden="true">${fileIcon(r.type)}</div>
      </div>

      <div class="card__info">
        <span class="pill">${r.type}</span>
        <span class="pill">${r.size}</span>
        <span class="pill">${r.year}</span>
        ${(r.tags || []).slice(0, 2).map((t) => `<span class="pill">${t}</span>`).join("")}
      </div>

      <div class="card__actions">
        <a class="btn btn--primary" href="${safeUrl}" ${downloadAttrs}>
          ${pdf ? "Open / Download" : "Download"} <span aria-hidden="true">⬇</span>
        </a>
        <a class="btn btn--ghost" href="${safeUrl}" ${previewAttrs}>
          Preview <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;
}

function clampPage(page, totalPages) {
  if (totalPages <= 1) return 1;
  return Math.min(Math.max(1, page), totalPages);
}

function buildPagination(totalItems) {
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  currentPage = clampPage(currentPage, totalPages);

  if (!paginationEl) return;

  if (totalPages <= 1) {
    paginationEl.innerHTML = "";
    paginationEl.setAttribute("aria-hidden", "true");
    return;
  }

  paginationEl.setAttribute("aria-hidden", "false");
  paginationEl.innerHTML = `
    <div class="pager" role="navigation" aria-label="Resources pagination">
      <button class="pager__btn" type="button" data-page="prev" ${currentPage === 1 ? "disabled" : ""} aria-label="Previous page">
        ← Prev
      </button>

      <div class="pager__center" aria-live="polite">
        Page <strong>${currentPage}</strong> of <strong>${totalPages}</strong>
      </div>

      <button class="pager__btn" type="button" data-page="next" ${currentPage === totalPages ? "disabled" : ""} aria-label="Next page">
        Next →
      </button>
    </div>
  `;

  paginationEl.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-page");
      if (action === "prev") currentPage -= 1;
      if (action === "next") currentPage += 1;
      currentPage = clampPage(currentPage, totalPages);

      render(); // re-render with new page

      // nice UX: scroll back to top of grid
      grid?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// =========================================
// RENDER (with pagination: 6 cards per view)
// =========================================
function render() {
  resourceCount.textContent = RESOURCES.length.toString();

  const filtered = RESOURCES.filter(matches);
  resultCount.textContent = filtered.length.toString();

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  currentPage = clampPage(currentPage, totalPages);

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  grid.innerHTML = pageItems.map(cardTemplate).join("");
  emptyState.hidden = filtered.length !== 0;

  // Hint line
  const hintParts = [];
  if (activeFilter !== "all") hintParts.push(`Filter: ${fmtCategory(activeFilter)}`);
  if (query.trim()) hintParts.push(`Search: “${query.trim()}”`);
  activeHint.textContent = hintParts.length
    ? hintParts.join(" • ")
    : "Tip: Try searching “2024” or filter by “Annual / IQEC / CSO / Newsletter / Press / AGM”.";

  // Build pagination UI
  buildPagination(filtered.length);
}

// =========================================
// EVENTS
// =========================================
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    activeFilter = chip.dataset.filter;

    // ✅ reset to page 1 after filter change
    currentPage = 1;

    render();
  });
});

const syncClearBtn = () => {
  clearBtn.style.visibility = searchInput.value ? "visible" : "hidden";
};

searchInput.addEventListener("input", (e) => {
  query = e.target.value;

  // ✅ reset to page 1 after search change
  currentPage = 1;

  syncClearBtn();
  render();
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  query = "";

  // ✅ reset to page 1 after clearing
  currentPage = 1;

  syncClearBtn();
  searchInput.focus();
  render();
});

resetBtn?.addEventListener("click", () => {
  query = "";
  activeFilter = "all";
  currentPage = 1;

  searchInput.value = "";
  chips.forEach((c) => c.classList.remove("is-active"));
  chips.find((c) => c.dataset.filter === "all")?.classList.add("is-active");
  syncClearBtn();
  render();
});

// init
syncClearBtn();
render();
