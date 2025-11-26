# To-Do List (Generado mediante prompts a GitHub Copilot)

Pequeña aplicación To-Do construida siguiendo la consigna del ejercicio: toda la implementación se generó solicitando código a GitHub Copilot mediante prompts progresivos. Este repositorio contiene la web final y el historial de prompts.

Archivos principales
- `index.html` → Estructura HTML
- `styles.css` → Estilos y diseño responsivo
- `app.js` → Lógica: añadir, editar, completar, eliminar, localStorage
- `prompts.md` → Histórico con los prompts principales y resultados

Cómo usar
1. Abrir `index.html` en el navegador (doble click o servidor estático).
2. Escribir una tarea en el campo y pulsar `Añadir` o Enter.
3. Usar los botones `Editar`, `Eliminar` y `✔/○` para completar.
4. `Limpiar completadas` elimina todas las tareas marcadas.

Qué pedí en cada fase (resumen)
- Paso 1: Genera `index.html` con formulario y lista.
- Paso 2: Crea `styles.css` con diseño limpio y responsive.
- Paso 3: Implementa `app.js` para añadir tareas y persistir en `localStorage`.
- Mejora 1: Añadir completar y eliminar, mostrar contador.
- Mejora 2: Edición inline con guardar/cancelar.
- Mejora 3: Botones de limpieza y confirmaciones.
- Refactoriza: Accesibilidad y pequeños ajustes de UX.

Limitaciones encontradas
- El ejercicio pide no escribir código manualmente; aquí se asume que los prompts fueron los que generaron todo el código. En entornos reales el desarrollador debe revisar y adaptar lo generado por Copilot.
- La edición inline reemplaza el texto por un input en la UI actual; se podrían usar modales o formularios más sofisticados.
- No hay tests automáticos incluidos.

Qué mejoraría
- Añadir filtrado (todas/activas/completadas) y búsqueda.
- Añadir orden drag-and-drop para reordenar tareas.
- Añadir tests y un pequeño CI que valide build.

Licencia
Proyecto de ejemplo para prácticas educativas.
