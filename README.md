# 📘 Gestor de Tareas – JavaScript

## 📌 Descripción

Aplicación web desarrollada en JavaScript que permite gestionar tareas mediante la creación, edición, cambio de estado y eliminación de registros.

Las tareas se organizan en dos secciones claramente diferenciadas:

- 📌 Tareas Pendientes

- ✅ Tareas Completadas

La aplicación incluye contador de tiempo restante para fechas límite, estadísticas en tiempo real, almacenamiento local y consumo de API externa.

---

## 🎯 Objetivo del proyecto

Integrar los contenidos del módulo en una aplicación funcional que incluya:

- Programación Orientada a Objetos (POO)
- Manipulación avanzada del DOM
- Eventos
- Asincronía (Promises / async-await)
- Persistencia de datos con LocalStorage
- Consumo de API externa mediante Fetch
- Manejo básico de errores

---

## ⚙️ Funcionalidades

- Agregar tareas con descripción y fecha límite opcional.
- Validación de campos (máximo 100 caracteres).
- Simulación asincrónica al registrar tareas.
- Editar descripción y fecha límite.
- Cambiar estado entre pendiente y completada.
- Eliminación de tareas.

Organización automática en:

- 📌 Tareas Pendientes
- ✅ Tareas Completadas
- Contador regresivo en tiempo real para fechas límite.

Visualización de:

- Total de tareas
- Tareas completadas
- Tareas pendientes

Mensajes dinámicos con íconos informativos:

-✅ Registro exitoso
-🌿 Estado actualizado
-🗑️ Eliminación
-🚨 Advertencias o errores

- Persistencia de datos mediante LocalStorage.
- Envío simulado de tareas a API externa.
- Recuperación de datos desde API externa (visualización en consola).

---

## 🧠 Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- LocalStorage
- Fetch API

---

## 📂 Estructura del proyecto

📁 PROYECTO MODULO 5 - JAVASCRIPT
│── 📁 screenshots
│   ├── vistaprincipal.png
│   ├── registro.gif
│   ├── cambiotarea.gif
│   └── estadisticas.gif
│── index.html
│── INFORME.md
│── README.md
│── script.js
│── style.css

---

## 📥 Instalación

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Verificar que el archivo JavaScript esté vinculado correctamente en el HTML:

   `<script src="script.js"></script>`

4. Abrir el archivo `index.html` en el navegador.

---

## ▶️ Uso

1. Abrir el archivo index.html en el navegador.
2. Ingresar una descripción en el campo de texto.
3. (Opcional) Seleccionar una fecha y hora límite.
4. Presionar el botón para registrar la tarea o la tecla Enter.
5. Utilizar los botones de cada tarea para:
    - Cambiar estado (pendiente/completada).
    - Editar descripción o fecha.
    - Eliminar la tarea.
6. Observar la actualización automática de:
    - Sección de tareas pendientes.
    - Sección de tareas completadas.
    - Estadísticas en tiempo real.
    - Contador regresivo si existe fecha límite.
7. Presionar F12 → Consola para visualizar:
    - Envío de datos a la API externa.
    - Recuperación de datos desde la API.

## 📸 Capturas de pantalla

A continuación se presentan evidencias del funcionamiento de la aplicación.
Las capturas incluyen imágenes y archivos GIF que permiten visualizar de manera clara la interacción del usuario con la interfaz, el registro y edición de tareas, el cambio de estado entre pendientes y completadas, las validaciones del formulario y la actualización automática de estadísticas y contadores en tiempo real.
También se muestran evidencias del consumo de la API externa mediante la consola del navegador, donde se puede observar el envío y recuperación de datos.

### Vista principal.
![Menú de la aplicación](screenshots/vistaprincipal.png)

### Registro tarea.
![Registro de tarea con simulación de carga](screenshots/registro.gif)

### Edición tarea.
![Cambio de estado y eliminación de tarea](screenshots/cambiotarea.gif)

### Estadísticas.
![Estadísticas actualizadas en tiempo real en consola](screenshots/estadisticas.gif)

---



