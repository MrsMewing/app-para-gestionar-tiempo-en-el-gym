import { añadir_nuevo_ejercicio_a_rutina, boton_para_añadir_ejercicio_a_rutina, boton_para_guardar_rutina, boton_para_borrar_rutina, ejercicios_añadidos_a_rutina, limpiar_seccion_de_rutinas} from "./funciones-de-crear-rutina.js";
import {guardar_rutina_en_db, obtener_rutinas_guardadas} from "./funciones_de_base_de_datos.js"

const boton_para_cerrar_seccion_creacion_de_rutina = document.querySelector(".boton-x-seccion-para-crear-rutina");
const boton_para_cerrar_seccion_de_rutinas_guardadas = document.querySelector(".boton-x-seccion-de-rutinas-guardadas");

document.addEventListener("DOMContentLoaded", () => {
    const home = document.querySelector(".home");
    const otherSections = document.querySelectorAll(
      "header, .timer, .exercise-card, .summary, .seccion-de-rutinas-guardadas"
    );

    home.classList.remove("hidden");
    otherSections.forEach(section => section.classList.add("hidden"));
});

document.querySelector(".home-btn.primary").addEventListener("click", () => {
  const seccion_principal = document.querySelector(".home");
  seccion_principal.classList.add("hidden");

  const seccion_de_rutinas_guadadas = document.querySelector(".seccion-de-rutinas-guardadas");
  seccion_de_rutinas_guadadas.classList.remove("hidden");

  const nombre = prompt("Introduce el nombre de la rutina para buscarla: ");

  obtener_rutinas_guardadas(nombre).then((resultado) => {
    console.log(resultado);
  }).catch((error) => {
    console.error(error);
  })
})

document.querySelector(".home-btn.secondary").addEventListener("click", () => {
    const seccion_principal = document.querySelector(".home");
    const otras_secciones = document.querySelectorAll(
      "header, .timer, .exercise-card, .summary"
    );

    seccion_principal.classList.add("hidden");
    otras_secciones.forEach(section => section.classList.add("hidden"));

    const seccion_añadir_rutina = document.querySelector(".create-routine");
    seccion_añadir_rutina.classList.remove("hidden");
})

boton_para_cerrar_seccion_creacion_de_rutina.addEventListener("click", () => {

  limpiar_seccion_de_rutinas();

  const seccion_para_crear_rutina = document.querySelector(".create-routine");
  seccion_para_crear_rutina.classList.add("hidden");

  const seccion_principal = document.querySelector(".home");
  seccion_principal.classList.remove("hidden");

  //los demas elementos siguien ocultos, solo quitamos una seccion y mostramos la seccion principal
});

boton_para_cerrar_seccion_de_rutinas_guardadas.addEventListener("click", () => {
  const seccion_de_rutinas_guadadas = document.querySelector(".seccion-de-rutinas-guardadas");
  seccion_de_rutinas_guadadas.classList.add("hidden");

  const seccion_principal = document.querySelector(".home");
  seccion_principal.classList.remove("hidden");
  
})

boton_para_añadir_ejercicio_a_rutina.addEventListener("click", () => {
  añadir_nuevo_ejercicio_a_rutina();
});

boton_para_guardar_rutina.addEventListener("click",  () => {
  const nombre_de_rutina = document.querySelector(".input-nombre-de-rutina").value.trim();

  if (!nombre_de_rutina) {
    alert("EL nombre de la rutina no puede estar vacia");
    return null;
  };

  if (ejercicios_añadidos_a_rutina.length < 1){
    alert("Añade ejercicios a la rutina, antes de guardarla");
    return null;
  }
  const rutina_completa = {nombre_de_rutina: nombre_de_rutina, ejercicios: ejercicios_añadidos_a_rutina};
  guardar_rutina_en_db(rutina_completa);
})

boton_para_borrar_rutina.addEventListener("click", () => {
  limpiar_seccion_de_rutinas();
})