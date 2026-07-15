import { findEcosystemById } from "../data/ecosistemas.js";
import { findTourismTypeById } from "../data/modalidades.js";

export function createInformationPanel(
  container,
  { onClose = null } = {},
) {
  /*
   * Guardamos el contenido inicial definido en index.html:
   * "Selecciona una provincia".
   */
  const initialContent = container.innerHTML;

  function showProvince(province) {
    if (!province) {
      showUnavailableProvince();
      return;
    }

    const ecosystems = province.ecosystemIds
      .map(findEcosystemById)
      .filter(Boolean);

    const tourismTypes = province.tourismTypeIds
      .map(findTourismTypeById)
      .filter(Boolean);

    container.innerHTML = `
      <div class="panel-header">
        <h2>${escapeHtml(province.name)}</h2>

        <button
          id="close-information-panel"
          class="close-panel-button"
          type="button"
          aria-label="Cerrar panel"
        >
          ×
        </button>
      </div>

      <div class="panel-content">
        <div class="province-summary">
          ${renderSummaryItem("Región", province.region)}
          ${renderSummaryItem("Capital", province.capital)}
          ${renderSummaryItem("Extensión", province.area)}
          ${renderSummaryItem("Población", province.population)}
        </div>

        <section class="panel-section">
          <h3>Ecosistemas presentes</h3>

          <div class="tag-list">
            ${ecosystems
              .map(
                (ecosystem) => `
                  <span
                    class="ecosystem-tag"
                    style="
                      color: white;
                      background-color: ${ecosystem.color};
                    "
                  >
                    ${escapeHtml(ecosystem.name)}
                  </span>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="panel-section">
          <h3>Descripción</h3>
          <p>${escapeHtml(province.description)}</p>
        </section>

        <section class="panel-section">
          <h3>Modalidades turísticas</h3>

          <div class="tourism-grid">
            ${tourismTypes
              .map(
                (tourismType) => `
                  <article class="tourism-card">
                    <span class="tourism-icon">
                      ${tourismType.icon}
                    </span>

                    <span class="tourism-name">
                      ${escapeHtml(tourismType.name)}
                    </span>
                  </article>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="panel-section">
          <h3>Sitios turísticos destacados</h3>

          <ul class="tourist-place-list">
            ${province.highlightedPlaces
              .map(
                (place) => `
                  <li>${escapeHtml(place)}</li>
                `,
              )
              .join("")}
          </ul>
        </section>

        <section class="panel-section">
          <h3>Galería</h3>

          <div class="gallery-grid">
            ${province.images
              .map(
                (image) => `
                  <figure class="gallery-item">
                    <img
                      src="${escapeHtml(image.src)}"
                      alt="${escapeHtml(image.alt)}"
                      loading="lazy"
                      onerror="
                        this.onerror = null;
                        this.src = '/images/placeholder.jpg';
                      "
                    />
                  </figure>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="panel-section">
          <div class="fact-box">
            <strong>¿Sabías que...?</strong>
            <p>${escapeHtml(province.fact)}</p>
          </div>
        </section>
      </div>
    `;

    open();

    container
      .querySelector("#close-information-panel")
      ?.addEventListener("click", close);
  }

  function showUnavailableProvince() {
    container.innerHTML = `
      <div class="panel-header">
        <h2>Información en preparación</h2>

        <button
          id="close-information-panel"
          class="close-panel-button"
          type="button"
          aria-label="Cerrar panel"
        >
          ×
        </button>
      </div>

      <div class="empty-panel">
        <div class="empty-panel-icon">📚</div>

        <h2>Provincia todavía no documentada</h2>

        <p>
          La estructura del mapa está funcionando, pero todavía debemos
          agregar la investigación académica de esta provincia.
        </p>
      </div>
    `;

    open();

    container
      .querySelector("#close-information-panel")
      ?.addEventListener("click", close);
  }

  function open() {
    container.classList.add("is-open");
    container.setAttribute("aria-hidden", "false");
    container.scrollTop = 0;
  }

  function showInitialState() {
    container.innerHTML = initialContent;
    container.classList.remove("is-open");
    container.setAttribute("aria-hidden", "false");
    container.scrollTop = 0;
  }

  function close({ notify = true } = {}) {
    showInitialState();

    if (notify && typeof onClose === "function") {
      onClose();
    }
  }

  return {
    showProvince,
    showInitialState,
    open,
    close,
  };
}

function renderSummaryItem(label, value) {
  return `
    <div class="summary-item">
      <span class="summary-label">${escapeHtml(label)}</span>
      <span class="summary-value">${escapeHtml(value)}</span>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}