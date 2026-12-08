// Interruptor claro / oscuro del portafolio.
// El tema inicial ya lo fijó el script en línea del <head> (antes del
// primer pintado) para evitar el destello: preferencia guardada en
// localStorage, con modo oscuro como valor predeterminado.
//
// Al cambiar, el tema nuevo se revela con un barrido circular que se
// expande desde el botón (View Transitions API), como si se prendiera
// o apagara la luz de la página. Sin soporte en el navegador, cae al
// fundido de siempre. Con "reducir movimiento" activado, el cambio
// es instantáneo, sin animación.
(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-theme";
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  if (!button) {
    return;
  }

  // La etiqueta accesible del botón va en el idioma de la página:
  // el <html lang> lo pone el layout según el front matter (en/es).
  var isEnglish = root.getAttribute("lang") === "en";

  function labelFor(theme) {
    if (isEnglish) {
      return theme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode";
    }
    return theme === "dark"
      ? "Cambiar a modo claro"
      : "Cambiar a modo oscuro";
  }

  function syncButton() {
    // R1: el tema por defecto es oscuro; si el atributo no está
    // (no debería pasar: lo fija el script en línea del <head>),
    // el botón refleja oscuro, no claro.
    var theme = root.getAttribute("data-theme") || "dark";
    button.setAttribute("aria-label", labelFor(theme));
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      // Navegación privada o almacenamiento bloqueado: el cambio
      // sigue funcionando en esta visita, solo no se guarda.
    }
  }

  function reducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function applyTheme(next) {
    root.setAttribute("data-theme", next);
    saveTheme(next);
    syncButton();
  }

  function switchTheme(event) {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    // Sin View Transitions, sin botón medible o con movimiento
    // reducido: cambio directo. El fundido CSS de 0.3 s hace el
    // resto, o nada si se pidió reducir el movimiento.
    if (
      !document.startViewTransition ||
      reducedMotion() ||
      !event ||
      !event.currentTarget ||
      !event.currentTarget.getBoundingClientRect
    ) {
      applyTheme(next);
      return;
    }

    // Barrido circular desde el centro del botón: el radio final
    // cubre toda la pantalla desde ese punto.
    var rect = event.currentTarget.getBoundingClientRect();
    var x = rect.left + rect.width / 2;
    var y = rect.top + rect.height / 2;
    var endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // Sin transiciones de color durante el barrido: el fundido CSS
    // pelearía con la instantánea de la transición de vista.
    root.classList.add("vt-wipe");
    var transition;
    try {
      transition = document.startViewTransition(function () {
        applyTheme(next);
      });
    } catch (e) {
      root.classList.remove("vt-wipe");
      applyTheme(next);
      return;
    }

    transition.ready.then(function () {
      try {
        root.animate(
          {
            clipPath: [
              "circle(0px at " + x + "px " + y + "px)",
              "circle(" + endRadius + "px at " + x + "px " + y + "px)"
            ]
          },
          {
            duration: 500,
            easing: "ease-out",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      } catch (e) {
        // Si la animación del recorte no corre, el tema nuevo ya
        // quedó aplicado: se ve el cambio sin barrido.
      }
    }, function () {
      // A skipped transition already applied the theme.
    });

    transition.finished.then(
      function () {
        root.classList.remove("vt-wipe");
      },
      function () {
        root.classList.remove("vt-wipe");
      }
    );
  }

  button.addEventListener("click", switchTheme);

  syncButton();
})();

// Botón "volver arriba": aparece al bajar de la página y sube con
// desplazamiento suave; con "reducir movimiento" activado, el salto
// es instantáneo. No depende del interruptor de tema.
(function () {
  "use strict";

  var button = document.getElementById("back-to-top");
  if (!button) {
    return;
  }

  // A5 (auditoría 02, 6 dic 2026, decisión 10): visibilidad y
  // tabulación van sincronizadas. El botón solo es tabulable
  // cuando está visible: mientras está oculto (sin .visible, o con
  // .hidden al bajar) lleva tabindex -1, así el foco de teclado
  // nunca cae en un botón invisible. Si llega a tener el foco
  // (por ejemplo, tras pulsarlo), no se oculta hasta que lo pierde.
  function syncTab() {
    var focusable =
      button.classList.contains("visible") &&
      !button.classList.contains("hidden");
    button.tabIndex = focusable ? 0 : -1;
  }

  button.addEventListener("focus", function () {
    button.classList.remove("hidden");
    syncTab();
  });

  button.addEventListener("blur", function () {
    onScroll();
  });

  // Sombra del encabezado al hacer scroll (V33, 5 dic 2026): mismo
  // listener de scroll que el botón, sin duplicarlo. Guarda con
  // nulo: si no hay .site-header, solo no se pone la clase.
  var header = document.querySelector(".site-header");

  // V53 (lote 6): el botón se oculta al bajar y se muestra al subir
  // o al detenerse 1 s. Se guarda la última posición y un temporizador
  // que se reinicia en cada evento de scroll: mientras se baja, el
  // botón lleva .hidden; al subir o al pasar 1 s sin scroll, se quita.
  var lastScrollY = window.scrollY || 0;
  var hideTimer = null;

  function reducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function onScroll() {
    if (header) {
      if (window.scrollY > 8) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // Umbral de 300 px (antes 600 px): en páginas cortas como
    // Contacto, con 600 px el botón no aparecía nunca porque la
    // página apenas hace scroll. En páginas demasiado cortas para
    // hacer scroll, simplemente no aparece, como es debido.
    if (window.scrollY > 300) {
      button.classList.add("visible");
      if (window.scrollY > lastScrollY) {
        // Bajando: ocultar para no tapar la esquina, salvo que el
        // botón tenga el foco: un botón con foco nunca se oculta
        // (A5, decisión 10).
        if (document.activeElement !== button) {
          button.classList.add("hidden");
        }
      } else if (window.scrollY < lastScrollY) {
        // Subiendo: mostrar de inmediato.
        button.classList.remove("hidden");
      }
      // Al detenerse 1 s, volver a mostrar.
      if (hideTimer) {
        window.clearTimeout(hideTimer);
      }
      hideTimer = window.setTimeout(function () {
        button.classList.remove("hidden");
        syncTab();
      }, 1000);
    } else {
      button.classList.remove("visible");
      button.classList.remove("hidden");
      if (hideTimer) {
        window.clearTimeout(hideTimer);
        hideTimer = null;
      }
    }
    lastScrollY = window.scrollY;
    syncTab();
  }

  button.addEventListener("click", function () {
    var main = document.getElementById("main-content");
    if (main) main.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: reducedMotion() ? "auto" : "smooth"
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

// Menú hamburguesa (móvil): abre y cierra el panel de navegación.
// Cierra al tocar un enlace, al pulsar Escape o al tocar fuera del
// encabezado. En escritorio el botón no existe (display: none) y el
// menú va en una fila, así que aquí no hay nada que hacer.
(function () {
  "use strict";

  var button = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!button || !nav) {
    return;
  }

  var isEnglish = document.documentElement.getAttribute("lang") === "en";

  function labelFor(open) {
    if (isEnglish) {
      return open ? "Close menu" : "Open menu";
    }
    return open ? "Cerrar menú" : "Abrir menú";
  }

  function setOpen(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.setAttribute("aria-label", labelFor(open));
  }

  button.addEventListener("click", function () {
    var open = !nav.classList.contains("open");
    setOpen(open);
    if (open) {
      var firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  });

  nav.addEventListener("click", function (event) {
    if (event.target && event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setOpen(false);
      button.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (
      nav.classList.contains("open") &&
      event.target &&
      event.target.closest &&
      !event.target.closest(".site-header")
    ) {
      if (nav.contains(document.activeElement)) button.focus();
      setOpen(false);
    }
  });

  var header = button.closest(".site-header");
  document.addEventListener("focusin", function (event) {
    if (header && nav.classList.contains("open") && !header.contains(event.target)) {
      setOpen(false);
    }
  });
  var mobile = window.matchMedia("(max-width: 800px)");
  function resetMenu() {
    if (!mobile.matches) setOpen(false);
  }
  if (mobile.addEventListener) mobile.addEventListener("change", resetMenu);
  else if (mobile.addListener) mobile.addListener(resetMenu);

  document.documentElement.classList.remove("no-js");
})();
