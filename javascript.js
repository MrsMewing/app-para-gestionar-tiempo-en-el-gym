  document.addEventListener("DOMContentLoaded", () => {
    const home = document.querySelector(".home");
    const otherSections = document.querySelectorAll(
      "header, .timer, .exercise-card, .summary"
    );

    home.classList.remove("hidden");
    otherSections.forEach(section => section.classList.add("hidden"));
  });