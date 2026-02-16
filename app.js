// 1. Clase para definir cada Tarea
class Tarea {
    constructor(id, texto, limite = null) {
        this.id = id;
        this.texto = texto;
        this.terminada = false;
        this.fechaCreacion = new Date().toLocaleString(); 
        this.limite = limite ? new Date(limite) : null;
    }

    cambiarEstado() {
        this.terminada = !this.terminada;
    }
}

// 2. CLASE GESTOR DE TAREAS (Solicitada en el PDF)
class GestorTareas {
    constructor() {
        const guardado = JSON.parse(localStorage.getItem('tareas_guardadas')) || [];
        this.tareas = guardado.map(t => {
            const temp = new Tarea(t.id, t.texto, t.limite);
            temp.terminada = t.terminada;
            temp.fechaCreacion = t.fechaCreacion;
            return temp;
        });
    }

    nuevaTarea(texto, fecha) {
        const tarea = new Tarea(Date.now(), texto, fecha);
        this.tareas.push(tarea);
        this.guardarEnMemoria();
        return tarea;
    }

    quitarTarea(id) {
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.guardarEnMemoria();
    }

    guardarEnMemoria() {
        localStorage.setItem('tareas_guardadas', JSON.stringify(this.tareas));
    }

    async avisarAlServidor(tarea) {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(tarea),
            headers: { 'Content-type': 'application/json' }
        });
        return await respuesta.json();
    }
}

// --- CONFIGURACIÓN DE LA APP ---

const gestor = new GestorTareas();
const formulario = document.getElementById('formulario');
const contenedorLista = document.getElementById('lista-tareas');

// Función corregida: Muestra la notificación DESPUÉS de 2 segundos (Punto del PDF)
const darAviso = (mensaje) => {
    const caja = document.getElementById('aviso');
    // Esperamos 2 segundos antes de que el texto aparezca
    setTimeout(() => {
        caja.innerText = mensaje;
        // Opcional: que desaparezca tras 3 segundos más para limpiar la vista
        setTimeout(() => { caja.innerText = ''; }, 3000); 
    }, 2000); 
};

// Función para el reloj de cuenta regresiva
const iniciarReloj = (fechaFinal, idHtml) => {
    const cuenta = setInterval(() => {
        const etiqueta = document.getElementById(idHtml);
        if (!etiqueta) return clearInterval(cuenta);

        const ahora = new Date();
        const final = new Date(fechaFinal);
        const diferencia = final - ahora;

        if (diferencia <= 0) {
            etiqueta.innerHTML = "¡Tiempo agotado!";
            etiqueta.className = "text-danger";
            return clearInterval(cuenta);
        }

        const d = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const h = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diferencia / (1000 * 60)) % 60);
        const s = Math.floor((diferencia / 1000) % 60);

        etiqueta.innerHTML = `Quedan: ${d > 0 ? d + 'd ' : ''}${h}h ${m}m ${s}s`;
    }, 1000);
};

// Función para dibujar las tareas en pantalla
const mostrarTareas = () => {
    contenedorLista.innerHTML = '';
    gestor.tareas.forEach(t => {
        const idReloj = `reloj-${t.id}`;
        const li = document.createElement('li');
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        
        li.innerHTML = `
            <div>
                <span class="${t.terminada ? 'completada' : ''} fw-bold">${t.texto}</span><br>
                <small class="text-muted small">Anotada: ${t.fechaCreacion}</small><br>
                ${t.limite && !t.terminada ? `<small id="${idReloj}" class="text-primary"></small>` : ''}
            </div>
            <div>
                <button class="btn btn-sm btn-outline-success" onclick="marcar(${t.id})">Listo</button>
                <button class="btn btn-sm btn-outline-danger" onclick="borrar(${t.id})">Borrar</button>
            </div>
        `;
        contenedorLista.appendChild(li);
        if (t.limite && !t.terminada) iniciarReloj(t.limite, idReloj);
    });
};

// EVENTO DE ENVÍO
formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const texto = document.getElementById('entrada-tarea').value;
    const fecha = document.getElementById('fecha-tarea').value;

    if (texto.trim() === "") return alert("Escribe algo primero");

    // SIMULACIÓN DE RETARDO: Esperamos 1.5 segundos antes de agregar la tarea (Punto del PDF)
    await new Promise(resolve => setTimeout(resolve, 1500));

    const tareaCreada = gestor.nuevaTarea(texto, fecha);
    mostrarTareas();
    formulario.reset();

    // Intentamos contacto con el servidor
    try {
        await gestor.avisarAlServidor(tareaCreada);
        // La notificación se mostrará TRAS 2 segundos de este momento
        darAviso("✅ ¡Sincronizado con éxito!");
    } catch (e) {
        darAviso("💾 Guardado localmente");
    }
});

// Botones de acción globales
window.borrar = (id) => {
    gestor.quitarTarea(id);
    mostrarTareas();
};

window.marcar = (id) => {
    const t = gestor.tareas.find(x => x.id === id);
    if (t) {
        t.cambiarEstado();
        gestor.guardarEnMemoria();
        mostrarTareas();
    }
};

// Carga inicial
mostrarTareas();