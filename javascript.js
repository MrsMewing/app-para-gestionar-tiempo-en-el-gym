document.addEventListener("DOMContentLoaded", () => {
    const home = document.querySelector(".home");
    const otherSections = document.querySelectorAll(
      "header, .timer, .exercise-card, .summary"
    );

    home.classList.remove("hidden");
    otherSections.forEach(section => section.classList.add("hidden"));
});

  document.querySelector(".home-btn").addEventListener("click", () => {
    const seccion_principal = document.querySelector(".home");
    const otras_secciones = document.querySelectorAll(
      "header, .timer, .exercise-card, .summary"
    );

    seccion_principal.classList.add("hidden");
    otras_secciones.forEach(section => section.classList.add("hidden"));

    const seccion_añadir_rutina = document.querySelector(".create-routine");
    seccion_añadir_rutina.classList.remove("hidden");
  })