import { añadir_nuevo_ejercicio_a_rutina, boton_para_añadir_ejercicio_a_rutina, boton_para_crear_rutina, ejercicios_añadidos_a_rutina} from "./funciones-de-crear-rutina.js";
import {} from "./funciones_de_base_de_datos.js"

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

boton_para_añadir_ejercicio_a_rutina.addEventListener("click", () => {
  añadir_nuevo_ejercicio_a_rutina(); //funcion por defecto que la dependencia expone y se puede acceder directamente a ella
});

boton_para_crear_rutina.addEventListener("click",  () => {
  
})