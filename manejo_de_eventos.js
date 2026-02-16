import { añadir_nuevo_ejercicio_a_rutina, boton_para_añadir_ejercicio_a_rutina, boton_para_guardar_rutina, boton_para_borrar_rutina, ejercicios_añadidos_a_rutina, limpiar_seccion_de_rutinas} from "./funciones-de-crear-rutina.js";
import {guardar_rutina_en_db, obtener_rutina_guardada} from "./funciones_de_base_de_datos.js"

const boton_para_cerrar_seccion_creacion_de_rutina = document.querySelector(".boton-x-seccion-para-crear-rutina");
const boton_para_cerrar_seccion_de_rutinas_guardadas = document.querySelector(".boton-x-seccion-de-rutinas-guardadas");

const input_de_busqueda_de_rutina = document.querySelector(".input-de-busqueda-de-rutina");
const boton_para_buscar_rutina = document.querySelector(".btn-buscar");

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

  guardar_rutina_en_db(rutina_completa)
  .then((mensaje_de_base_de_datos) => {
    alert(mensaje_de_base_de_datos);
  }).catch( (informacion_de_error) => {
    alert("La rutina ya existe con ese nombre, elige otro (mas info en la consola)")
    console.error(informacion_de_error);
  });
})

boton_para_borrar_rutina.addEventListener("click", () => {
  limpiar_seccion_de_rutinas();
})

boton_para_buscar_rutina.addEventListener("click", () => {
  if(!input_de_busqueda_de_rutina.value) {
    alert("El input no puede esta vacio");
    return null;
  }

  obtener_rutina_guardada(input_de_busqueda_de_rutina.value)
  .then((rutina) => {
    const carta_de_informacion_de_rutina = document.querySelector(".detalle-rutina .card-body");

    carta_de_informacion_de_rutina.innerHTML = "";

    const nombre_completo_de_rutina = document.createElement("h4");
    nombre_completo_de_rutina.innerHTML = rutina.nombre_de_rutina.toUpperCase();

    carta_de_informacion_de_rutina.appendChild(nombre_completo_de_rutina);
    rutina.ejercicios.forEach((ejercicio) => {
      const informacion_de_ejercicio = document.createElement("div");
      const nombre_de_ejercicio = document.createElement("h4");
      const series_de_ejercicio = document.createElement("p");
      const repeticiones_de_ejercicio= document.createElement("p");
      const peso_para_el_ejercicio = document.createElement("p");
      const tiempo_para_descanso = document.createElement("p");

      informacion_de_ejercicio.setAttribute("class", "ejercicio-detalle");
      nombre_de_ejercicio.innerText = ejercicio.nombre;
      series_de_ejercicio.innerText = "Series: " + ejercicio.series;
      repeticiones_de_ejercicio.innerText = "Reps: " + ejercicio.repeticiones;
      peso_para_el_ejercicio.innerText = "Peso: " + ejercicio.peso + " lb";
      tiempo_para_descanso.innerText = "Descanso: " + ejercicio.descanso + " (minutos)";

      informacion_de_ejercicio.appendChild(nombre_de_ejercicio);
      informacion_de_ejercicio.appendChild(series_de_ejercicio);
      informacion_de_ejercicio.appendChild(repeticiones_de_ejercicio);
      informacion_de_ejercicio.appendChild(peso_para_el_ejercicio);
      informacion_de_ejercicio.appendChild(tiempo_para_descanso);
      carta_de_informacion_de_rutina.appendChild(informacion_de_ejercicio);
    })
  })
  .catch((error) => {
    const mensaje_de_error = document.createElement("h1");
    mensaje_de_error.innerHTML = error;

    console.log("limpinado la entrada");
    document.getElementById("detalle-rutina").innerHTML = "";
    document.getElementById("detalle-rutina").appendChild(mensaje_de_error);
  })
})