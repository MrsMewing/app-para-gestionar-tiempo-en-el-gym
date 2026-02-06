const input_nombre_rutina = document.querySelector(".input-nombre-de-rutina");

const input_nombre_ejercicio = document.querySelector(".input-nombre-de-ejercicio");
const input_cantidad_de_series = document.querySelector(".input-cantidad-de-series");
const input_cantidad_de_reps = document.querySelector(".input-cantidad-de-reps");
const input_cantidad_de_peso = document.querySelector(".input-cantidad-de-peso");
const input_tiempo_de_descanso = document.querySelector(".input-tiempo-de-descanso");

let indice_de_ejercicio = 0;

export const boton_para_añadir_ejercicio_a_rutina = document.getElementById("boton-para-añadir-ejercicio-a-rutina");

export const boton_para_borrar_rutina = document.querySelector(".btn-danger");
export const boton_para_guardar_rutina = document.getElementById("boton-para-crear-rutina");

const lista_de_ejercicios = document.getElementById("contenedor-de-ejercicios");

export let ejercicios_añadidos_a_rutina = [];

function eliminar_ejercicio_de_rutina(evento) {
    const indice_guardado_de_ejercicio = evento.target.parentNode.getAttribute("id");
    ejercicios_añadidos_a_rutina.splice(Number(indice_guardado_de_ejercicio), 1);
    evento.target.parentNode.remove();
}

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
    informacion_del_ejercicio.setAttribute("id", `${indice_de_ejercicio}`);

    const nombre_del_ejercicio = document.createElement("strong");
    nombre_del_ejercicio.innerText = nombre_ejercicio;

    const datos_del_ejercicio = document.createElement("p");
    datos_del_ejercicio.innerText = `${cantidad_de_series} series · ${cantidad_de_reps} reps · ${cantidad_de_peso} lb · ${tiempo_de_descanso}s`;

    const boton_para_eleminar_ejercicio = document.createElement("button");
    boton_para_eleminar_ejercicio.onclick = function(evento){ eliminar_ejercicio_de_rutina(evento)}
    boton_para_eleminar_ejercicio.innerText = "🗑 Eliminar";
    boton_para_eleminar_ejercicio.setAttribute("class", "btn-danger");

    informacion_del_ejercicio.appendChild(nombre_del_ejercicio);
    informacion_del_ejercicio.appendChild(datos_del_ejercicio);
    informacion_del_ejercicio.appendChild(boton_para_eleminar_ejercicio);

    lista_de_ejercicios.appendChild(informacion_del_ejercicio);
    ejercicios_añadidos_a_rutina.push({nombre: nombre_ejercicio, series: cantidad_de_series, repeticiones: cantidad_de_reps, peso: cantidad_de_peso, descanso: tiempo_de_descanso}); 
    indice_de_ejercicio += 1;

    input_nombre_ejercicio.value = "";
    input_cantidad_de_series.value = "";
    input_cantidad_de_reps.value = "";
    input_cantidad_de_peso.value = "";
    input_tiempo_de_descanso.value = "";
}

export function limpiar_seccion_de_rutinas(){
    document.querySelector(".input-nombre-de-rutina").value = "";

    input_nombre_ejercicio.value = "";
    input_cantidad_de_series.value = "";
    input_cantidad_de_reps.value = "";
    input_cantidad_de_peso.value = "";
    input_tiempo_de_descanso.value = "";

    const contenedor_de_ejercicios = document.getElementById("contenedor-de-ejercicios");
    contenedor_de_ejercicios.innerHTML = " ";

    const titulo_de_contenedor_de_ejercicios = document.createElement("h3");
    titulo_de_contenedor_de_ejercicios.innerText = "Ejercicios añadidos";

    contenedor_de_ejercicios.appendChild(titulo_de_contenedor_de_ejercicios);
    
    indice_de_ejercicio = 0;
}