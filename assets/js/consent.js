// Consentimiento de Analytics (auditoría 03, 6 dic 2026, decisión 17):
// Google Analytics (G-MZQ6MXT3LG) solo se carga si el visitante
// acepta el aviso de cookies. La preferencia se guarda en
// localStorage ("portfolio-consent": "granted" | "denied"). Sin
// elección guardada se muestra el banner y NO se carga nada de
// Analytics; con "denied" tampoco. Sin JavaScript el banner queda
// oculto (atributo hidden) y Analytics no se carga: el valor por
// defecto es no medir.
//
// El banner vive en _layouts/default.html, antes de </body>.
// Al cerrar, el foco vuelve al elemento que lo tenía antes del
// banner o, si no había ninguno, al contenido principal.
// Escape solo oculta el aviso en esta visita, sin guardar
// preferencia, para no registrar una elección que no se hizo.
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-consent";
  var GA_ID = "G-MZQ6MXT3LG";

  function readConsent() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveConsent(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      // Sin almacenamiento la preferencia solo vale para esta visita.
    }
  }

  function loadAnalytics() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    window.gtag("js", new Date());
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);
    window.gtag("config", GA_ID);
  }

  var consent = readConsent();
  if (consent === "granted") {
    loadAnalytics();
    return;
  }
  if (consent === "denied") {
    return;
  }

  // Sin elección guardada: mostrar el banner, sin cargar Analytics.
  var banner = document.getElementById("consent-banner");
  var acceptBtn = document.getElementById("consent-accept");
  var declineBtn = document.getElementById("consent-decline");
  if (!banner || !acceptBtn || !declineBtn) {
    return;
  }

  var previousFocus = document.activeElement;
  banner.hidden = false;
  acceptBtn.focus();

  function closeBanner() {
    banner.hidden = true;
    if (
      previousFocus &&
      previousFocus !== document.body &&
      document.contains(previousFocus)
    ) {
      previousFocus.focus();
    } else {
      var main = document.getElementById("main-content");
      if (main) {
        main.focus();
      }
    }
  }

  acceptBtn.addEventListener("click", function () {
    saveConsent("granted");
    closeBanner();
    loadAnalytics();
  });

  declineBtn.addEventListener("click", function () {
    saveConsent("denied");
    closeBanner();
  });

  banner.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeBanner();
    }
  });
})();
