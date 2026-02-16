import { iniciar_animacion_de_espera, detener_animacion_de_espera } from "./animacion_de_espera.js"
import { limpiar_seccion_de_rutinas } from "./funciones-de-crear-rutina.js"

iniciar_animacion_de_espera();

const solicitud_de_apertura_de_db = window.indexedDB.open("db_de_rutinas", 1);
let base_de_datos_de_app_web = null;

//se activa el evento si algo salio mal (muy raro de que pase, se activaria talvez si la version de la db no coindice con la guardada en memoria)
solicitud_de_apertura_de_db.onerror = () => {
    alert("Ocurrio un error al intentar abrir la base de datos");

    setTimeout(detener_animacion_de_espera, 1500);
}

//el evento se activa cuando se crea una nueva db o se actualiza la version
solicitud_de_apertura_de_db.onupgradeneeded = (event) => {
    base_de_datos_de_app_web = event.target.result;

    let rutinas = base_de_datos_de_app_web.createObjectStore("rutinas", {autoIncrement: true});

    rutinas.createIndex("nombre_de_rutina", "nombre_de_rutina", {unique: true});
}

//se activa el evento si todo sale correctamente y se abrio la db
solicitud_de_apertura_de_db.onsuccess = (event) => {
    base_de_datos_de_app_web = event.target.result; 

    setTimeout(detener_animacion_de_espera, 1500);
}

export function guardar_rutina_en_db(rutina_completa){
    iniciar_animacion_de_espera();

    return new Promise((resolve, reject) => {
    let transaccion = base_de_datos_de_app_web.transaction(["rutinas"], "readwrite",);

    const almacen_de_rutinas = transaccion.objectStore("rutinas");

    const solicitud_para_añadir_datos_a_almacen = almacen_de_rutinas.add(rutina_completa);

    solicitud_para_añadir_datos_a_almacen.onsuccess = (event) => {
        detener_animacion_de_espera();
        limpiar_seccion_de_rutinas();
        resolve("Datos guardados correctamente!");
    }
    solicitud_para_añadir_datos_a_almacen.onerror = (evento) => {
        detener_animacion_de_espera();
        limpiar_seccion_de_rutinas();
        reject(evento);
    }  
    })
}

export function obtener_rutina_guardada(nombre_de_rutina_objetivo){
    return new Promise((resolve, reject) => {

        const transaction = base_de_datos_de_app_web.transaction(["rutinas"]);

        const almacen_de_rutinas = transaction.objectStore("rutinas");

        const solicitud_para_obtener_rutina_guardada = almacen_de_rutinas.index("nombre_de_rutina").get(nombre_de_rutina_objetivo);
        
        solicitud_para_obtener_rutina_guardada.onerror = (event) => {

            reject("Ocurrio un error " + event);
            console.log(event);
        };
        solicitud_para_obtener_rutina_guardada.onsuccess = (event) => {
            const resultado_de_solicitud = event.srcElement.result;

            if (!resultado_de_solicitud){
                reject("No existe esa rutina");
            }

            resolve(resultado_de_solicitud);
        };

    })
    
}