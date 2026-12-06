/* Lote A4 (auditoría 02, decisión 11): filtros ligeros de la página
   de proyectos, solo del lado del cliente.
   - Sin JS se ven todos los casos (los botones no hacen nada).
   - Con JS, filtrar no recarga la página ni cambia enlaces ni URLs.
   - Las tarjetas llevan data-category en _includes/project-card.html;
     los botones llevan data-filter en projects.md / en/projects.md.
   - Se usa style.display (no el atributo hidden): en escritorio
     .project-card tiene display:flex en main.scss y eso anularía
     la regla [hidden] del navegador. */
(function () {
  var bar = document.querySelector("[data-project-filters]");
  if (!bar) {
    return;
  }
  var buttons = bar.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-category]");

  function apply(filter) {
    cards.forEach(function (card) {
      var show = filter === "all" ||
        card.getAttribute("data-category") === filter;
      card.style.display = show ? "" : "none";
    });
    buttons.forEach(function (button) {
      var active = button.getAttribute("data-filter") === filter;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      apply(button.getAttribute("data-filter"));
    });
  });
})();
