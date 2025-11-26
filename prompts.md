# Historial de prompts usados con GitHub Copilot

Este archivo documenta los prompts progresivos que se solicitaron a GitHub Copilot para construir la app To-Do. El objetivo del ejercicio fue generar todo el código mediante prompts (el estudiante actúa como Prompt Engineer).

## Paso 1 - Estructura HTML básica
Prompt (español):
"Paso 1: Genera un archivo `index.html` para una aplicación To-Do List simple. Debe incluir un formulario con un campo de texto y botón para añadir tareas, una lista vacía donde se mostrarán las tareas, y enlaces a `styles.css` y `app.js`. Haz la estructura accesible y responsiva." 

Resultado: Se generó `index.html` con un formulario (`#todo-form`), un input (`#todo-input`), botones para acciones y un contenedor `#todo-list`.

---

## Paso 2 - Estilos básicos y responsivos
Prompt (español):
"Paso 2: Crea `styles.css` para una UI limpia y responsiva. Usa variables CSS, estilos para formulario, lista de tareas, botones y estados de tarea completada. Mantén un diseño usable en móvil." 

Resultado: Se generó `styles.css` con variables, layout responsive, estilos para `.todo-item`, `.completed`, botones y acciones.

---

## Paso 3 - Lógica de la aplicación (añadir + persistencia)
Prompt (español):
"Paso 3: Escribe `app.js` que permita añadir tareas desde el formulario y guardarlas en localStorage. Las tareas deben tener id, texto y bandera `done`. Crea funciones `save()` y `load()` para manejar localStorage." 

Resultado: Se generó código que crea tareas con `Date.now()` como id, guarda en `localStorage` bajo la clave `todos_v1` y renderiza la lista.

---

## Mejora 1 - Completar, eliminar y contar
Prompt (español):
"Mejora 1: Añade botones para marcar tarea como completada y eliminar tarea. Actualiza el render para mostrar el estado visual de tareas completadas y un contador de tareas." 

Resultado: Botones de completar y eliminar añadidos; el estilo `.completed` se aplica y el contador se actualiza.

---

## Mejora 2 - Editar tareas inline
Prompt (español):
"Mejora 2: Implementa edición inline: al pulsar 'Editar' la tarea se reemplaza por un input, y aparecen 'Guardar' y 'Cancelar'. Soporta Enter y Escape." 

Resultado: Se implementó `startEdit()` con input inline, botones Guardar/Cancelar y manejo de teclas.

---

## Mejora 3 - Funciones adicionales
Prompt (español):
"Mejora 3: Añade botones 'Limpiar completadas' y 'Borrar todo' con confirmación. Asegúrate de que las acciones actualizan localStorage y la vista." 

Resultado: Implementadas funciones para limpiar completadas y borrar todo (con `confirm`).

---

## Refactoriza - UX y accesibilidad
Prompt (español):
"Refactoriza: Asegura que los botones sean accesibles, añade `aria-live` al contenedor de la lista y que el formulario tenga `autocomplete=off`. Haz pequeños ajustes de UX (focus tras añadir)." 

Resultado: Se añadieron `aria-live="polite"`, focus al input tras añadir, y mejoras menores.

---

Notas finales
- El alumno debe conservar este archivo `prompts.md` como historial.
- Cada prompt puede ser más detallado durante el trabajo con Copilot; aquí se registran las versiones resumidas y su resultado.
