/* Lote B3 (auditoría 03, decisiones 7, 8 y 10): filtros de área y
   alcance de la página de proyectos, solo del lado del cliente.
   - Sin JS la barra de filtros lleva [hidden] y se ven los 6 casos;
     este script no oculta nada antes de inicializarse.
   - Con JS, al inicializarse retira [hidden] de la barra, lee el
     estado de la URL (?area=…&scope=…), lo aplica y lo restaura con
     popstate (volver atrás/adelante). Al filtrar, actualiza la URL
     con history.pushState, sin recargar.
   - area=all / scope=all = sin filtro y no se escriben en la URL
     (se limpian). Valores no válidos en la URL se ignoran (all).
   - Las tarjetas llevan data-categories (áreas separadas por espacio)
     y data-scope en _includes/project-card.html; se ocultan con el
     atributo [hidden], nunca con style.display. El CSS con
     display:none !important lo aporta el coordinador (main.scss).
   - El botón activo de cada grupo lleva aria-pressed="true" y la
     clase is-active. El contador y el mensaje de cero resultados
     llevan aria-live="polite". */
(function () {
  "use strict";

  var VALID_AREAS = ["all", "infraestructura", "datos", "desarrollo"];
  var VALID_SCOPES = ["all", "institucional", "personal"];

  var bar = document.querySelector("[data-project-filters]");
  if (!bar) {
    return;
  }
  var grid = document.querySelector(".projects-grid");
  var cards = grid
    ? grid.querySelectorAll("[data-categories], [data-category]")
    : [];
  var areaButtons = bar.querySelectorAll('[data-filter-group="area"]');
  var scopeButtons = bar.querySelectorAll('[data-filter-group="scope"]');
  var countEl = bar.querySelector("[data-filter-count]");
  var emptyEl = document.querySelector("[data-filter-empty]");
  var resetButton = document.querySelector("[data-filter-reset]");

  var lang = (document.documentElement.lang || "es").slice(0, 2);
  var isEnglish = lang === "en";

  var state = { area: "all", scope: "all" };

  function isValid(value, validValues) {
    return validValues.indexOf(value) !== -1;
  }

  function readStateFromURL() {
    var params = new URLSearchParams(window.location.search);
    var area = params.get("area");
    var scope = params.get("scope");
    return {
      area: isValid(area, VALID_AREAS) ? area : "all",
      scope: isValid(scope, VALID_SCOPES) ? scope : "all"
    };
  }

  function writeStateToURL() {
    var url = new URL(window.location.href);
    ["area", "scope"].forEach(function (group) {
      if (state[group] === "all") {
        url.searchParams.delete(group);
      } else {
        url.searchParams.set(group, state[group]);
      }
    });
    if (url.href !== window.location.href) {
      window.history.pushState(null, "", url.href);
    }
  }

  function cardMatches(card) {
    var categories = (card.getAttribute("data-categories") ||
      card.getAttribute("data-category") || "")
      .split(/\s+/)
      .filter(function (value) { return value !== ""; });
    var scope = card.getAttribute("data-scope") || "";
    var areaOk = state.area === "all" ||
      categories.indexOf(state.area) !== -1;
    var scopeOk = state.scope === "all" || scope === state.scope;
    return areaOk && scopeOk;
  }

  function syncButtons(buttons, activeValue) {
    buttons.forEach(function (button) {
      var active = button.getAttribute("data-filter") === activeValue;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
  }

  function apply() {
    var visible = 0;
    cards.forEach(function (card) {
      var show = cardMatches(card);
      card.hidden = !show;
      if (show) {
        visible += 1;
      }
    });
    syncButtons(areaButtons, state.area);
    syncButtons(scopeButtons, state.scope);
    if (countEl) {
      countEl.textContent = isEnglish
        ? visible + " of " + cards.length + " case studies"
        : visible + " de " + cards.length + " estudios de caso";
    }
    if (emptyEl) {
      emptyEl.hidden = visible !== 0;
    }
  }

  function setFilter(group, value) {
    if (state[group] === value) return;
    if (group === "area" && isValid(value, VALID_AREAS)) {
      state.area = value;
    } else if (group === "scope" && isValid(value, VALID_SCOPES)) {
      state.scope = value;
    } else {
      return;
    }
    apply();
    writeStateToURL();
  }

  areaButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setFilter("area", button.getAttribute("data-filter"));
    });
  });

  scopeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setFilter("scope", button.getAttribute("data-filter"));
    });
  });

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      state.area = "all";
      state.scope = "all";
      apply();
      writeStateToURL();
      if (areaButtons.length) areaButtons[0].focus();
    });
  }

  window.addEventListener("popstate", function () {
    state = readStateFromURL();
    apply();
  });

  /* Inicialización: aplicar el estado de la URL y solo entonces
     mostrar los controles. Sin JS la barra sigue [hidden] y los
     6 casos visibles. */
  state = readStateFromURL();
  apply();
  bar.removeAttribute("hidden");
})();
