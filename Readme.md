TaskFlow - Gestor de Tareas

Este proyecto es una aplicación de gestión de tareas (To-Do List) desarrollada para cumplir con los requisitos del curso de JavaScript. La aplicación permite organizar actividades diarias, establecer fechas límite y asegurar la persistencia de los datos.

Características y Cumplimiento del Proyecto

El desarrollo se centró en aplicar los conceptos solicitados en la pauta:

* **Programación Orientada a Objetos (POO):** Se utilizó la clase `Tarea` para modelar los datos y la clase `GestorTareas` para administrar la lógica de la aplicación.
* **Propiedades Específicas:** Cada tarea incluye su descripción, estado y la propiedad `fechaCreacion`.
* **Persistencia Local:** Uso de `localStorage` con `JSON.parse` y `JSON.stringify` para que las tareas no se borren al recargar la página.
* **Simulación de Retardo:** Al agregar una tarea, el sistema implementa una pausa intencional de **1.5 segundos** mediante Promesas y `setTimeout` para simular el procesamiento de datos.
* **Notificaciones Asíncronas:** Se implementó una función que muestra una alerta de confirmación en pantalla exactamente **2 segundos después** de completar una acción.
* **Asincronía y API:** Uso de `fetch` con `async/await` para simular la sincronización de tareas con un servidor externo (JSONPlaceholder).
* **Interfaz Dinámica:** Uso de Bootstrap 5 para un diseño responsivo y manipulación del DOM para actualizar la lista y los contadores de tiempo en tiempo real.

Tecnologías utilizadas

* HTML5 / CSS3 (Bootstrap 5)
* JavaScript Moderno (ES6+)
* Fetch API
* LocalStorage

Instrucciones de uso

1.  Escriba la descripción de la tarea en el campo de texto.
2.  (Opcional) Seleccione una fecha y hora límite.
3.  Presione "Anotar Tarea".
4.  Observe el retardo de 1.5s antes de que aparezca en la lista.
5.  Tras la confirmación visual de 2s, la tarea estará guardada.
6.  Puede marcar tareas como "Listas" o eliminarlas según necesite.

---