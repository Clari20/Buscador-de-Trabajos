// =========================================================
// Filtro de trabajos usando los atributos data- del HTML
// =========================================================
const jobs = document.querySelectorAll(".job");
const filtersBar = document.querySelector("#filters");
const filtersList = document.querySelector("#filters-list");
const clearBtn = document.querySelector("#clear-filters");
const status = document.querySelector("#results-status");

// Filtros activos: { category: "languages", value: "JavaScript" }
let activeFilters = [];

// ¿El trabajo tiene esta etiqueta?
function jobHasTag(job, { category, value }) {
  const values = job.dataset[category].split(" ");
  return values.includes(value.toLowerCase());
}

// Mostrar solo los trabajos que tienen TODAS las etiquetas elegidas
function applyFilters() {
  let visible = 0;
  jobs.forEach((job) => {
    const matches = activeFilters.every((filter) => jobHasTag(job, filter));
    job.hidden = !matches;
    if (matches) visible++;
  });

  // Marcar las etiquetas elegidas en las tarjetas
  document.querySelectorAll(".tag").forEach((tag) => {
    const selected = activeFilters.some((f) => f.value === tag.dataset.value);
    tag.setAttribute("aria-pressed", String(selected));
  });

  renderFilterBar();
  status.textContent = activeFilters.length
    ? `${visible} job${visible === 1 ? "" : "s"} found`
    : "";
}

// Dibujar la barra de filtros activos
function renderFilterBar() {
  filtersBar.hidden = activeFilters.length === 0;
  filtersList.innerHTML = activeFilters
    .map(
      (f) => `
      <li class="filter">
        <span class="filter__name">${f.value}</span>
        <button type="button" class="filter__remove" data-value="${f.value}" aria-label="Remove ${f.value} filter">
          <img src="./images/icon-remove.svg" alt="">
        </button>
      </li>`
    )
    .join("");
}

function addFilter(category, value) {
  if (activeFilters.some((f) => f.value === value)) return;
  activeFilters.push({ category, value });
  applyFilters();
}

function removeFilter(value) {
  activeFilters = activeFilters.filter((f) => f.value !== value);
  applyFilters();
  // Devolver el foco a algo útil para quien navega con teclado
  const next = filtersList.querySelector(".filter__remove");
  (next || document.querySelector(".tag")).focus();
}

// Clic en una etiqueta de un trabajo → agregar filtro
document.querySelector("#jobs").addEventListener("click", (event) => {
  const tag = event.target.closest(".tag");
  if (!tag) return;
  const { category, value } = tag.dataset;
  addFilter(category, value);
});

// Clic en la X de un filtro → sacarlo
filtersList.addEventListener("click", (event) => {
  const btn = event.target.closest(".filter__remove");
  if (btn) removeFilter(btn.dataset.value);
});

// Botón "Clear" → sacar todos
clearBtn.addEventListener("click", () => {
  activeFilters = [];
  applyFilters();
  document.querySelector(".tag").focus();
});
