[1mdiff --git a/main.html b/main.html[m
[1mindex cd9f656..8569a3b 100644[m
[1m--- a/main.html[m
[1m+++ b/main.html[m
[36m@@ -196,7 +196,7 @@[m
       color: #022c22;[m
     }[m
 [m
[31m-    .boton-x {[m
[32m+[m[32m    .boton-x-seccion-para-crear-rutina, .boton-x-seccion-de-rutinas-guardadas{[m
       background: none;[m
       border: none;[m
       font-size: 24px;[m
[36m@@ -318,7 +318,7 @@[m
   <!-- CREAR RUTINA -->[m
   <section class="create-routine hidden">[m
 [m
[31m-    <button class="boton-x">&times;</button>[m
[32m+[m[32m    <button class="boton-x-seccion-para-crear-rutina">&times;</button>[m
 [m
     <h2>➕ Crear rutina</h2>[m
 [m
[36m@@ -365,6 +365,13 @@[m
     </div>[m
   </section>[m
 [m
[32m+[m[32m  <section class="seccion-de-rutinas-guardadas">[m
[32m+[m
[32m+[m[32m    <button class="boton-x-seccion-de-rutinas-guardadas">&times;</button>[m
[32m+[m[41m    [m
[32m+[m[32m    <h1>Selecciona una de las rutinas guardadas</h1>[m
[32m+[m[32m  </section>[m
[32m+[m
   <!-- HEADER ENTRENAMIENTO -->[m
   <header class="hidden">[m
     <h1>GYM TIMER</h1>[m
[1mdiff --git a/manejo_de_eventos.js b/manejo_de_eventos.js[m
[1mindex b654285..6872526 100644[m
[1m--- a/manejo_de_eventos.js[m
[1m+++ b/manejo_de_eventos.js[m
[36m@@ -1,18 +1,27 @@[m
 import { añadir_nuevo_ejercicio_a_rutina, boton_para_añadir_ejercicio_a_rutina, boton_para_guardar_rutina, boton_para_borrar_rutina, ejercicios_añadidos_a_rutina, limpiar_seccion_de_rutinas} from "./funciones-de-crear-rutina.js";[m
 import {guardar_rutina_en_db} from "./funciones_de_base_de_datos.js"[m
 [m
[31m-const boton_para_cerrar_seccion_creacion_de_rutina = document.querySelector(".boton-x");[m
[32m+[m[32mconst boton_para_cerrar_seccion_creacion_de_rutina = document.querySelector(".boton-x-seccion-para-crear-rutina");[m
[32m+[m[32mconst boton_para_cerrar_seccion_de_rutinas_guardadas = document.querySelector(".boton-x-seccion-de-rutinas-guardadas");[m
 [m
 document.addEventListener("DOMContentLoaded", () => {[m
     const home = document.querySelector(".home");[m
     const otherSections = document.querySelectorAll([m
[31m-      "header, .timer, .exercise-card, .summary"[m
[32m+[m[32m      "header, .timer, .exercise-card, .summary, .seccion-de-rutinas-guardadas"[m
     );[m
 [m
     home.classList.remove("hidden");[m
     otherSections.forEach(section => section.classList.add("hidden"));[m
 });[m
 [m
[32m+[m[32mdocument.querySelector(".home-btn.primary").addEventListener("click", () => {[m
[32m+[m[32m  const seccion_principal = document.querySelector(".home");[m
[32m+[m[32m  seccion_principal.classList.add("hidden");[m
[32m+[m
[32m+[m[32m  const seccion_de_rutinas_guadadas = document.querySelector(".seccion-de-rutinas-guardadas");[m
[32m+[m[32m  seccion_de_rutinas_guadadas.classList.remove("hidden");[m
[32m+[m[32m})[m
[32m+[m
 document.querySelector(".home-btn.secondary").addEventListener("click", () => {[m
     const seccion_principal = document.querySelector(".home");[m
     const otras_secciones = document.querySelectorAll([m
[36m@@ -39,6 +48,15 @@[m [mboton_para_cerrar_seccion_creacion_de_rutina.addEventListener("click", () => {[m
   //los demas elementos siguien ocultos, solo quitamos una seccion y mostramos la seccion principal[m
 });[m
 [m
[32m+[m[32mboton_para_cerrar_seccion_de_rutinas_guardadas.addEventListener("click", () => {[m
[32m+[m[32m  const seccion_de_rutinas_guadadas = document.querySelector(".seccion-de-rutinas-guardadas");[m
[32m+[m[32m  seccion_de_rutinas_guadadas.classList.add("hidden");[m
[32m+[m
[32m+[m[32m  const seccion_principal = document.querySelector(".home");[m
[32m+[m[32m  seccion_principal.classList.remove("hidden");[m
[32m+[m[41m  [m
[32m+[m[32m})[m
[32m+[m
 boton_para_añadir_ejercicio_a_rutina.addEventListener("click", () => {[m
   añadir_nuevo_ejercicio_a_rutina();[m
 });[m
