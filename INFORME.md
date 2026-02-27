📄 INFORME – Gestor de Tareas en JavaScript

1. Introducción

El presente proyecto consiste en el desarrollo de una aplicación web para la gestión de tareas, implementada utilizando JavaScript como lenguaje principal. El objetivo fue integrar los contenidos del módulo en una solución funcional que permitiera aplicar conceptos de Programación Orientada a Objetos, manipulación del DOM, asincronía, persistencia de datos y consumo de APIs externas.
La aplicación permite crear, editar, eliminar y cambiar el estado de tareas, organizándolas dinámicamente en secciones diferenciadas y manteniendo la información almacenada en el navegador mediante LocalStorage.

2. Diseño e Implementación

La estructura del proyecto se organizó en tres archivos principales: index.html, style.css y script.js.
El archivo JavaScript concentra la lógica principal de la aplicación, la cual fue desarrollada siguiendo el paradigma de Programación Orientada a Objetos.

Se definieron dos clases principales:

Tarea, que modela cada tarea con propiedades como identificador, descripción, estado, fecha de creación y fecha límite.

GestorTareas, que administra el conjunto de tareas y contiene los métodos necesarios para agregarlas, eliminarlas, cambiar su estado y almacenarlas en LocalStorage.

Esta separación permitió mantener una estructura clara y organizada, diferenciando la representación de los datos de la lógica de gestión.

3. Manipulación del DOM y Eventos

La aplicación interactúa constantemente con el DOM para reflejar en pantalla los cambios realizados por el usuario. Cada vez que se agrega, edita o elimina una tarea, se vuelve a renderizar la lista correspondiente.

Las tareas se organizan automáticamente en dos secciones:

- Tareas Pendientes

- Tareas Completadas

Cada elemento creado dinámicamente incluye botones para cambiar estado, editar o eliminar, junto con información adicional como la fecha de creación y la fecha límite.

Se implementaron distintos eventos, entre ellos:

- Evento submit para registrar nuevas tareas.

- Eventos click para cambiar estado, editar y eliminar.

- Evento keyup para permitir el envío con la tecla Enter.

- Temporizadores con setTimeout y setInterval para mensajes dinámicos y actualización de contadores.

4. Asincronía y Promesas

La aplicación simula una carga asincrónica al momento de registrar una tarea mediante el uso de Promise y setTimeout. Esto permite representar un escenario más realista donde los datos podrían estar siendo procesados o enviados a un servidor.
Además, se implementaron funciones async/await para el consumo de una API externa utilizando fetch. La aplicación realiza:

- Envío de tareas a una API simulada.

- Recuperación de datos desde la API para visualización en consola.

Se incorporó manejo básico de errores utilizando try/catch, lo que permite controlar fallos en la comunicación con el servidor.

5. Persistencia de Datos

Para asegurar que la información no se pierda al recargar la página, se utilizó LocalStorage como mecanismo de almacenamiento local.
Cada vez que se realiza una modificación en las tareas, los datos se serializan en formato JSON y se guardan en el navegador. Al iniciar la aplicación, se ejecuta un proceso de reconstrucción de objetos para mantener la estructura original de las instancias de la clase Tarea.
Este proceso permitió combinar correctamente la POO con almacenamiento persistente.

6. Funcionalidades Avanzadas

El proyecto incluye funcionalidades adicionales que enriquecen la experiencia del usuario:

- Validación de descripción (campo obligatorio y límite de caracteres).

- Fecha límite opcional.

- Contador regresivo en tiempo real que muestra días, horas, minutos y segundos restantes.

- Mensajes dinámicos informativos con distintos tipos (éxito, advertencia, error).

- Estadísticas actualizadas automáticamente que muestran el total de tareas, completadas y pendientes.

- Separación visual clara entre tareas pendientes y completadas.

Estas características permiten que la aplicación no solo cumpla con los requisitos mínimos, sino que incorpore elementos más dinámicos e interactivos.

7. Conclusión

El desarrollo de este proyecto permitió aplicar de manera práctica los contenidos del módulo, integrando distintos conceptos en una aplicación funcional y estructurada.

Se logró implementar correctamente:

- Programación Orientada a Objetos.

- Manipulación dinámica del DOM.

- Manejo de eventos.

- Asincronía con Promesas y async/await.

- Persistencia de datos con LocalStorage.

- Consumo de API externa mediante Fetch.

El resultado es una aplicación organizada, interactiva y funcional, que demuestra la integración coherente de los contenidos estudiados y evidencia un manejo sólido de JavaScript en el desarrollo front-end.