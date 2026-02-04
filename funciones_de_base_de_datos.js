import { iniciar_animacion_de_espera, detener_animacion_de_espera } from "./animacion_de_espera.js"

iniciar_animacion_de_espera();

const solicitud_de_apertura_de_db = window.indexedDB.open("db_de_rutinas", 1);
let base_de_datos_de_app_web = null;

//el evento se activa cuando se crea una nueva db o se actualiza la version
solicitud_de_apertura_de_db.onupgradeneeded = (event) => {
    base_de_datos_de_app_web = event.target.result;

    let rutinas = base_de_datos_de_app_web.createObjectStore("rutinas", {autoIncrement: true});

    let indice_de_rutina = rutinas.createIndex("nombre_de_rutina", "nombre_de_rutina", {unique: true})
}

//se activa el evento si todo sale correctamente y se abrio la db
solicitud_de_apertura_de_db.onsuccess = (event) => {
    base_de_datos_de_app_web = event.target.result; 

    setTimeout(detener_animacion_de_espera, 1500);
}

//se activa el evento si algo salio mal (muy raro de que pase, se activaria talvez si la version de la db no coindice con la guardada en memoria)
solicitud_de_apertura_de_db.onerror = () => {
    alert("Ocurrio un error al intentar abrir la base de datos");
}