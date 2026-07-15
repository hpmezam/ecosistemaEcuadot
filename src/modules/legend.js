import { ECOSYSTEM_LIST } from "../data/ecosistemas.js";

export function renderEcosystemLegend(container) {
  if (!container) {
    return;
  }

  container.innerHTML = `
    <div class="legend-list">
      ${ECOSYSTEM_LIST.map(
        (ecosystem) => `
          <div class="legend-item">
            <span
              class="legend-color"
              style="background-color: ${ecosystem.color}"
            ></span>

            <span>${escapeHtml(ecosystem.name)}</span>
          </div>
        `,
      ).join("")}
    </div>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}