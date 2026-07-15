import "leaflet/dist/leaflet.css";

import "./styles/variables.css";
import "./styles/reset.css";
import "./styles/layout.css";
import "./styles/sidebar.css";
import "./styles/map.css";
import "./styles/panel.css";
import "./styles/responsive.css";

import { initializeApplication } from "./app.js";

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await initializeApplication();
  } catch (error) {
    console.error("Error al iniciar la aplicación:", error);

    document.body.innerHTML = `
      <main style="
        max-width: 700px;
        margin: 80px auto;
        padding: 30px;
        font-family: sans-serif;
      ">
        <h1>No se pudo iniciar la aplicación</h1>
        <p>
          Revisa la consola del navegador para conocer el error.
        </p>
      </main>
    `;
  }
});