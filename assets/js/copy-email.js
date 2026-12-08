// Botón "copiar correo" (auditoría 02, 6 dic 2026, decisión 9):
// conecta TODOS los botones .copy-email-btn de la página (los de
// Contacto y los de los casos, que añade el lote A4 en
// _layouts/project.html con la misma clase y data-email) y copia
// el correo con la API del portapapeles. El aviso va en el
// <span class="copy-status" aria-live="polite"> hermano del botón,
// así los lectores de pantalla lo anuncian. Sin JS, el botón no
// hace nada: el correo sigue visible como enlace mailto en la
// página, así que copiarlo a mano siempre es posible.
//
// Alternativa si el portapapeles falla: primero un textarea
// temporal con document.execCommand("copy"); si eso también falla,
// se selecciona el texto visible del enlace mailto de la página
// para que el visitante lo copie con Ctrl/Cmd+C.
(function () {
  "use strict";

  var buttons = document.querySelectorAll(".copy-email-btn");
  if (!buttons.length) {
    return;
  }

  var isEnglish = document.documentElement.getAttribute("lang") === "en";

  var MESSAGES = {
    copied: isEnglish ? "Email copied" : "Correo copiado",
    failed: isEnglish
      ? "Could not copy automatically; select the email address and copy it"
      : "No se pudo copiar automáticamente; selecciona el correo y cópialo"
  };

  function statusElement(button) {
    // El contrato pone el <span class="copy-status"> junto al
    // botón, en el mismo contenedor.
    var parent = button.parentNode;
    if (parent && parent.querySelector) {
      var found = parent.querySelector(".copy-status");
      if (found) {
        return found;
      }
    }
    return null;
  }

  // Temporizador POR AVISO (auditoría 03, 6 dic 2026, decisión 11):
  // cada <span class="copy-status"> guarda su propio temporizador
  // en el elemento, para que el aviso de un botón no borre el de
  // otro cuando hay varios botones en la página.
  function showStatus(button, message) {
    var status = statusElement(button);
    if (!status) {
      return;
    }
    status.textContent = message;
    if (status._clearTimer) {
      window.clearTimeout(status._clearTimer);
    }
    status._clearTimer = window.setTimeout(function () {
      status.textContent = "";
      status._clearTimer = null;
    }, 4000);
  }

  // Último recurso: selecciona el texto visible del correo en la
  // página (el enlace mailto cuya etiqueta es la dirección, no el
  // botón "Escríbeme") para copiarlo a mano.
  function selectVisibleEmail() {
    var links = document.querySelectorAll('a[href^="mailto:"]');
    var link = null;
    for (var i = 0; i < links.length; i++) {
      if (links[i].textContent.indexOf("@") !== -1) {
        link = links[i];
        break;
      }
    }
    if (!link) {
      return false;
    }
    var selection = window.getSelection();
    var range = document.createRange();
    range.selectNodeContents(link);
    selection.removeAllRanges();
    selection.addRange(range);
    link.focus();
    return true;
  }

  function legacyCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function copyEmail(button) {
    var email = button.getAttribute("data-email") || "";
    if (!email) {
      return;
    }

    function done(ok) {
      if (ok) {
        showStatus(button, MESSAGES.copied);
      } else {
        // selectVisibleEmail() ya selecciona el correo visible y le
        // da foco al enlace; si no hay enlace visible, el foco
        // vuelve al botón para no dejarlo perdido.
        if (!selectVisibleEmail()) {
          button.focus();
        }
        showStatus(button, MESSAGES.failed);
      }
    }

    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      var result = navigator.clipboard.writeText(email);
      if (result && typeof result.then === "function") {
        result.then(
          function () {
            done(true);
          },
          function () {
            done(legacyCopy(email));
          }
        );
      } else {
        done(legacyCopy(email));
      }
    } else {
      done(legacyCopy(email));
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function (event) {
      copyEmail(event.currentTarget);
    });
  }
  document.documentElement.classList.add("copy-enabled");
})();
