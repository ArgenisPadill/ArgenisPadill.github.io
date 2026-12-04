// Interruptor claro / oscuro del portafolio.
// El tema inicial ya lo fijó el script en línea del <head> (antes del
// primer pintado) para evitar el destello: preferencia guardada en
// localStorage, y si no hay ninguna, prefers-color-scheme del sistema.
// Este archivo solo conecta el botón del header.
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-theme";
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  if (!button) {
    return;
  }

  function labelFor(theme) {
    return theme === "dark"
      ? "Cambiar a modo claro"
      : "Cambiar a modo oscuro";
  }

  function syncButton() {
    var theme = root.getAttribute("data-theme") || "light";
    button.setAttribute("aria-label", labelFor(theme));
    button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  button.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Navegación privada o almacenamiento bloqueado: el cambio
      // sigue funcionando en esta visita, solo no se guarda.
    }
    syncButton();
  });

  syncButton();
})();
