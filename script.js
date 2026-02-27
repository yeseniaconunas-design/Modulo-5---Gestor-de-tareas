/* =========================================
   1. DEFINICIÓN DE MODELOS (CLASES)
========================================= */

class Tarea {
    constructor(id, descripcion, dueDate = null) {
        this.id = id;
        this.descripcion = descripcion;
        this.estado = "pendiente";
        this.fechaCreacion = new Date().toLocaleString();
        this.dueDate = dueDate;
    }

    cambiarEstado() {
        this.estado = this.estado === "pendiente" ? "completada" : "pendiente";
    }
}

class GestorTareas {
    constructor() {
        this.tareas = [];
    }

    agregarTarea(descripcion, dueDate = null) {
        return new Promise(resolve => {
            setTimeout(() => {
                const nueva = new Tarea(Date.now(), descripcion, dueDate);
                this.tareas.push(nueva);
                this.guardarEnLocalStorage();
                resolve(nueva);
            }, 1000);
        });
    }

    eliminarTarea(id) {
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.guardarEnLocalStorage();
    }

    cambiarEstadoTarea(id) {
        const tarea = this.tareas.find(t => t.id === id);
        if (tarea) {
            tarea.cambiarEstado();
            this.guardarEnLocalStorage();
        }
    }

    guardarEnLocalStorage() {
        try {
            const respaldo = this.tareas.map(t => ({ ...t }));
            localStorage.setItem("tareas", JSON.stringify(respaldo));
        } catch (error) {
            mostrarMensaje("🚨 No se pudieron guardar las tareas.", "error");
        }
    }

    cargarDesdeLocalStorage() {
        const datos = JSON.parse(localStorage.getItem("tareas")) || [];
        this.tareas = [...datos].map(({ id, descripcion, estado, fechaCreacion, dueDate }) => {
            const nueva = new Tarea(id, descripcion, dueDate);
            nueva.estado = estado;
            nueva.fechaCreacion = fechaCreacion || nueva.fechaCreacion;
            return nueva;
        });
    }
}


/* =========================================
   2. INICIALIZACIÓN DEL SISTEMA
========================================= */

const gestor = new GestorTareas();
gestor.cargarDesdeLocalStorage();


/* =========================================
   3. REFERENCIAS DEL DOM
========================================= */

const formulario = document.getElementById("formulario");
const tareaInput = document.getElementById("tareaInput");
const fechaLimiteInput = document.getElementById("fechaLimite");
const listaPendientes = document.getElementById("listaPendientes");
const listaCompletadas = document.getElementById("listaCompletadas");
const totalSpan = document.getElementById("total");
const completadasSpan = document.getElementById("completadas");
const pendientesSpan = document.getElementById("pendientes");
const mensajeInfo = document.getElementById("mensajeInfo");


/* =========================================
   4. UTILIDADES DE INTERFAZ
========================================= */

function mostrarMensaje(texto, tipo = "info") {
    mensajeInfo.innerHTML = texto;
    mensajeInfo.className = tipo;
    mensajeInfo.style.opacity = "1";

    setTimeout(() => {
        mensajeInfo.style.opacity = "0";
        setTimeout(() => {
            mensajeInfo.textContent = "";
        }, 500);
    }, 4000);
}

function actualizarEstadisticas() {
    const total = gestor.tareas.length;
    const completadas = gestor.tareas.filter(t => t.estado === "completada").length;

    totalSpan.textContent = total;
    completadasSpan.textContent = completadas;
    pendientesSpan.textContent = total - completadas;
}


/* =========================================
   5. GESTIÓN Y RENDERIZADO DE TAREAS
========================================= */

function mostrarTareas() {
    listaPendientes.innerHTML = "";
    listaCompletadas.innerHTML = "";

    gestor.tareas.forEach(tarea => {
        const { descripcion, estado, dueDate, ...meta } = tarea;

        const li = document.createElement("li");
        li.className = `tarea-item ${estado}`;

        const infoContenedor = document.createElement("div");
        infoContenedor.className = "info-tarea";

        const span = document.createElement("span");
        span.textContent = descripcion;
        infoContenedor.appendChild(span);

        const detalles = document.createElement("small");
        detalles.textContent = dueDate
            ? `Fecha límite: ${new Date(dueDate).toLocaleString()}`
            : "Sin fecha límite";
        infoContenedor.appendChild(detalles);

        const contador = document.createElement("span");
        contador.className = "contador-due";
        contador.dataset.fecha = dueDate || "";
        contador.textContent = calcularTiempoRestante(contador.dataset.fecha);
        infoContenedor.appendChild(contador);

        if (meta.fechaCreacion) {
            const creado = document.createElement("small");
            creado.textContent = `Creada: ${meta.fechaCreacion}`;
            infoContenedor.appendChild(creado);
        }

        li.appendChild(infoContenedor);

        const btnEstado = document.createElement("button");
        btnEstado.textContent = "Cambiar Estado";
        btnEstado.addEventListener("click", () => {
            gestor.cambiarEstadoTarea(tarea.id);
            mostrarTareas();
            mostrarMensaje("🌿 Estado actualizado correctamente.", "success");
        });

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.addEventListener("click", () => {
            editarTarea(tarea.id);
        });

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", () => {
            gestor.eliminarTarea(tarea.id);
            mostrarTareas();
            mostrarMensaje("🗑️ Tarea eliminada.", "warning");
        });

        li.appendChild(btnEstado);
        li.appendChild(btnEditar);
        li.appendChild(btnEliminar);

        if (estado === "pendiente") {
            listaPendientes.appendChild(li);
        } else {
            listaCompletadas.appendChild(li);
        }
    });

    actualizarEstadisticas();
    actualizarContadores();
}


/* =========================================
   6. EDICIÓN DE TAREAS
========================================= */

function editarTarea(id) {
    const tarea = gestor.tareas.find(t => t.id === id);
    if (!tarea) return;

    const nuevaDescripcion = prompt("Actualiza la descripción de la tarea:", tarea.descripcion);
    if (nuevaDescripcion === null) return;

    const descripcion = nuevaDescripcion.trim();
    if (!descripcion) {
        mostrarMensaje("⚠️ La descripción no puede quedar vacía.", "warning");
        return;
    }

    const fechaActual = tarea.dueDate
        ? new Date(tarea.dueDate).toISOString().slice(0, 16)
        : "";

    const nuevaFecha = prompt(
        "Actualiza la fecha límite (ej. 2026-02-26 14:30) o deja vacío para eliminarla:",
        fechaActual
    );

    if (nuevaFecha === null) return;

    if (nuevaFecha.trim()) {
        const parsed = new Date(nuevaFecha.trim().replace(" ", "T"));
        if (!Number.isNaN(parsed.getTime())) {
            tarea.dueDate = parsed.toISOString();
        } else {
            mostrarMensaje("🚨 Fecha inválida, se mantiene la anterior.", "warning");
        }
    } else {
        tarea.dueDate = null;
    }

    tarea.descripcion = descripcion;
    gestor.guardarEnLocalStorage();
    guardarTareaAPI(tarea);
    mostrarTareas();
    mostrarMensaje("✅ Tarea editada correctamente.", "success");
}


/* =========================================
   7. EVENTOS DEL FORMULARIO
========================================= */

formulario.addEventListener("submit", async e => {
    e.preventDefault();

    const descripcion = tareaInput.value.trim();
    if (!descripcion) {
        mostrarMensaje("🚨 Debe ingresar una descripción válida.", "warning");
        return;
    }

    if (descripcion.length > 100) {
        mostrarMensaje("🚨 La tarea no puede superar los 100 caracteres.", "warning");
        return;
    }

    const fechaLimite = fechaLimiteInput.value
        ? new Date(fechaLimiteInput.value).toISOString()
        : null;

    listaPendientes.innerHTML = "<li>Registrando tarea...</li>";
    tareaInput.disabled = true;
    fechaLimiteInput.disabled = true;

    const nuevaTarea = await gestor.agregarTarea(descripcion, fechaLimite);
    guardarTareaAPI(nuevaTarea);

    tareaInput.disabled = false;
    fechaLimiteInput.disabled = false;
    formulario.reset();

    mostrarTareas();
    mostrarMensaje("✨ Tarea registrada correctamente.", "success");
});

tareaInput.addEventListener("keyup", e => {
    if (e.key === "Enter") {
        formulario.dispatchEvent(new Event("submit"));
    }
});


/* =========================================
   8. CONTADOR DE TIEMPO RESTANTE
========================================= */

function calcularTiempoRestante(fecha) {
    if (!fecha) return "Sin fecha límite";

    const fechaDestino = new Date(fecha);
    if (Number.isNaN(fechaDestino.getTime())) return "Fecha inválida";

    let diff = fechaDestino - Date.now();
    if (diff <= 0) return "Fecha límite vencida";

    const dias = Math.floor(diff / 86400000);
    diff %= 86400000;
    const horas = Math.floor(diff / 3600000);
    diff %= 3600000;
    const minutos = Math.floor(diff / 60000);
    const segundos = Math.floor((diff % 60000) / 1000);

    const partes = [];
    if (dias) partes.push(`${dias}d`);
    if (horas) partes.push(`${horas}h`);
    if (minutos) partes.push(`${minutos}m`);
    partes.push(`${segundos}s`);

    return partes.join(" ");
}

function actualizarContadores() {
    document.querySelectorAll(".contador-due").forEach(element => {
        element.textContent = calcularTiempoRestante(element.dataset.fecha);
    });
}

setInterval(actualizarContadores, 1000);


/* =========================================
   9. INTEGRACIÓN CON API EXTERNA
========================================= */

async function guardarTareaAPI(tarea) {
    if (!tarea) return;

    try {
        const payload = {
            title: tarea.descripcion,
            completed: tarea.estado === "completada",
            dueDate: tarea.dueDate
        };

        const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error("Error al guardar tarea en la API");
        }

        const data = await response.json();
        console.log("Tarea enviada a la API externa:", data);

    } catch (error) {
        console.error("Error al guardar tarea en la API externa:", error);
    }
}

async function recuperarTareasAPI() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");

        if (!response.ok) {
            throw new Error("Error en la respuesta del servidor");
        }

        const data = await response.json();
        console.log("Datos obtenidos desde API:", data);

    } catch (error) {
        mostrarMensaje("🚨 Error al conectar con la API externa.", "error");
        console.error(error);
    }
}

recuperarTareasAPI();


/* =========================================
   10. EJECUCIÓN INICIAL
========================================= */

setTimeout(() => {
    mostrarMensaje("🔔 Recuerda revisar tus tareas pendientes.", "warning");
}, 2000);

setInterval(() => {
    console.log("Total tareas:", gestor.tareas.length);
}, 5000);

mostrarTareas();
