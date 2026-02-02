const input_nombre_rutina = document.querySelector(".input-nombre-de-rutina");

const input_nombre_ejercicio = document.querySelector(".input-nombre-de-ejercicio");
const input_cantidad_de_series = document.querySelector(".input-cantidad-de-series");
const input_cantidad_de_reps = document.querySelector(".input-cantidad-de-reps");
const input_cantidad_de_peso = document.querySelector(".input-cantidad-de-peso");
const input_tiempo_de_descanso = document.querySelector(".input-tiempo-de-descanso");

export const boton_para_añadir_ejercicio_a_rutina = document.getElementById("boton-para-añadir-ejercicio-a-rutina");

const boton_para_borrar_rutina = document.querySelector(".btn-danger");
export const boton_para_crear_rutina = document.getElementById("boton-para-crear-rutina");

const lista_de_ejercicios = document.getElementById("contenedor-de-ejercicios");

export let ejercicios_añadidos_a_rutina = [];

export function añadir_nuevo_ejercicio_a_rutina(){
    const nombre_ejercicio = input_nombre_ejercicio.value.trim();
    const cantidad_de_series = input_cantidad_de_series.value;
    const cantidad_de_reps = input_cantidad_de_reps.value;
    const cantidad_de_peso = input_cantidad_de_peso.value;
    const tiempo_de_descanso = input_tiempo_de_descanso.value;

    if (!nombre_ejercicio || !cantidad_de_series || !cantidad_de_reps || !cantidad_de_peso || !tiempo_de_descanso){
        alert("No puede haber informacion vacia, rellena todo");
        return null;
    }
    
    const informacion_del_ejercicio = document.createElement("div");
    informacion_del_ejercicio.setAttribute("class", "exercise-item");

    const nombre_del_ejercicio = document.createElement("strong");
    nombre_del_ejercicio.innerText = nombre_ejercicio;

    const datos_del_ejercicio = document.createElement("p");
    datos_del_ejercicio.innerText = `${cantidad_de_series} series · ${cantidad_de_reps} reps · ${cantidad_de_peso} lb · ${tiempo_de_descanso}s`;

    const boton_para_eleminar_ejercicio = document.createElement("button");
    boton_para_eleminar_ejercicio.onclick = function(evento){ evento.target.parentNode.remove()}
    boton_para_eleminar_ejercicio.innerText = "🗑 Eliminar";
    boton_para_eleminar_ejercicio.setAttribute("class", "btn-danger");

    informacion_del_ejercicio.appendChild(nombre_del_ejercicio);
    informacion_del_ejercicio.appendChild(datos_del_ejercicio);
    informacion_del_ejercicio.appendChild(boton_para_eleminar_ejercicio);

    lista_de_ejercicios.appendChild(informacion_del_ejercicio);

    input_nombre_ejercicio.value = "";
    input_cantidad_de_series.value = "";
    input_cantidad_de_reps.value = "";
    input_cantidad_de_peso.value = "";
    input_tiempo_de_descanso.value = "";
}