// ==========================================
// SPRINT 2 - SESIÓN 14
// PARTE B - B2: IMPORTAR LOS MÓDULOS
// ==========================================

// Importamos nuestra clase Receta.
import { Receta } from "./receta.js";

// Importamos nuestra clase gestora.
import { Recetario } from "./recetario.js";

// Importamos las funciones y constantes que necesitamos.
import {
    DIAS_RECIENTE,
    PATRON_NOMBRE,
    fechaLegible,
    ordenar
} from "./logica.js";


/* ==========================================
   SPRINT 2 - SESIÓN 18
   RETO 2 - PARTE B2
   CARGAR LOS DATOS DESDE JSON
========================================== */

// Creamos el recetario cuando lleguen los datos.
let recetario = null;

// Buscamos el elemento donde mostraremos el estado de la carga.
const estadoCarga = document.querySelector("#estadoCarga");


/* ==========================================
   SPRINT 2 - SESIÓN 15
   RETO 2 - PARTE B4
   LA TARJETA UTILIZA LA CLASE
========================================== */


/* ------------------------------------------
   FUNCIONES PARA MOSTRAR LAS RECETAS
------------------------------------------ */

// Creamos una tarjeta para cada receta.
function crearTarjeta(elemento) {

    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    // Creamos el título con el nombre de la receta.
    const titulo = document.createElement("h3");
    titulo.textContent = elemento.nombre;

    // B4: Creamos un párrafo para mostrar la descripción de la receta.
    const datos = document.createElement("p");

    // B4: Utilizamos el método descripcion() de nuestra clase Receta.
    datos.textContent = elemento.descripcion();

    // Añadimos la fecha de última vez.
    const fecha = document.createElement("p");
    fecha.classList.add("fecha");
    fecha.textContent = fechaLegible(elemento.fechaUltimaVez);

    // C: Utilizamos el método de nuestra clase Receta para comprobar si es reciente.
    if (elemento.esReciente(DIAS_RECIENTE)) {

        tarjeta.classList.add("reciente");
    }

    // SPRINT 3 - SESIÓN 21
    // RETO 3 - PARTE C1
    // AÑADIR BOTONES EDITAR Y ELIMINAR

    // Creamos el botón Editar.
    const botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";
    botonEditar.dataset.accion = "editar";
    botonEditar.dataset.id = elemento.id;

    // Creamos el botón Eliminar.
    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.dataset.accion = "eliminar";
    botonEliminar.dataset.id = elemento.id;

    // Añadimos los datos y los botones a la tarjeta.
    tarjeta.append(titulo, datos, fecha, botonEditar, botonEliminar);

    return tarjeta;
}


// Pintamos todas las recetas en la página.
function pintar(lista) {

    const listado = document.querySelector("#listado");

    // Borramos las tarjetas anteriores.
    listado.replaceChildren();

    // Creamos y añadimos una tarjeta por cada receta.
    for (const elemento of lista) {

        const tarjeta = crearTarjeta(elemento);

        listado.append(tarjeta);
    }

    document.querySelector("#resumen").textContent =
        "Hay " + lista.length + " recetas.";
}


/* ==========================================
   SPRINT 2 - SESIÓN 17
   RETO 2 - PARTE B2
   PANEL DE ESTADÍSTICAS
========================================== */

// Mostramos las estadísticas de nuestra colección.
function pintarEstadisticas() {

    // Buscamos el panel de estadísticas.
    const panel = document.querySelector("#estadisticas");

    // Vaciamos el panel.
    panel.replaceChildren();

    // Obtenemos las estadísticas de la clase gestora.
    const datos = recetario.estadisticas();

    // Comprobamos si hay recetas.
    if (datos === null) {

        panel.textContent = "No hay recetas para calcular las estadísticas.";
        return;
    }

    // Preparamos los textos que mostraremos en el panel.
    const lineas = [
        "Tiempo total: " + datos.total + " minutos.",
        "Tiempo medio: " + datos.media.toFixed(1) + " minutos.",
        "Recetas fáciles: " + datos.faciles
    ];

    // Creamos un elemento li por cada estadística.
    for (const linea of lineas) {

        const li = document.createElement("li");

        li.textContent = linea;

        panel.append(li);
    }
}


/* ------------------------------------------
   BUSCADOR Y ORDENACIÓN
------------------------------------------ */

// Guardamos el texto buscado y el criterio de orden.
let textoBuscado = "";
let criterio = "ninguno";


// Actualizamos las recetas que aparecen en la página.
function actualizar() {

    // B3 Comprobamos si los datos ya han llegado.
    if (recetario === null) {
        return; // Los datos todavía no han llegado.
    }

    // Primero buscamos las recetas que coinciden.
    const encontradas = recetario.buscar(textoBuscado);

    // Después ordenamos los resultados.
    const ordenadas = ordenar(encontradas, criterio);

    // Finalmente mostramos las recetas.
    pintar(ordenadas);

    pintarResumen(ordenadas.length);

    // B3: Actualizamos el panel de estadísticas.
    pintarEstadisticas();
}


// Mostramos cuántas recetas aparecen del total.
function pintarResumen(mostrados) {

    const resumen = document.querySelector("#resumen");

    if (mostrados > 0) {

        resumen.textContent = "Mostrando " + mostrados + " de " + recetario.total + " recetas.";

    } else {

        resumen.textContent = 'No hay recetas que contengan "' + textoBuscado + '".';
    }
}

// ==========================================
// SPRINT 3 - SESIÓN 21
// RETO 3 - PARTE C2
// UN SOLO ESCUCHADOR CON DELEGACIÓN
// ==========================================

// Buscamos el contenedor de las recetas.
const contenedorListado = document.querySelector("#listado");

// Buscamos dónde mostraremos el aviso de edición.
const avisoEdicion = document.querySelector("#avisoEdicion");

// Un único escuchador para todos los botones.
// Aprovechamos el burbujeo para recibir sus clics.
contenedorListado.addEventListener("click", (event) => {

    // Buscamos hacia arriba el primer botón.
    // Si no encuentra ninguno, closest devuelve null.
    const boton = event.target.closest("button");

    // Si el clic no ha sido en un botón, salimos.
    if (boton === null) {
        return;
    }

    // Obtenemos el ID del botón.
    // dataset devuelve texto, por eso usamos Number().
    const id = Number(boton.dataset.id);

    // Comprobamos qué acción tiene el botón.
    if (boton.dataset.accion === "eliminar") {

        // Eliminamos la receta utilizando la clase gestora.
        recetario.eliminar(id);

        // Actualizamos el listado, el resumen y las estadísticas.
        actualizar();

    } else if (boton.dataset.accion === "editar") {

        // Buscamos la receta que tiene el ID del botón.
        const receta = recetario.listar().find((elemento) => elemento.id === id);

        // Mostramos el nombre de la receta que vamos a editar.
        if (receta !== undefined) {
            avisoEdicion.textContent = "Editando... " + receta.nombre;
        }
    }
});

// Escuchamos lo que escribimos en el buscador.
const buscador = document.querySelector("#buscador");

buscador.addEventListener("input", () => {

    textoBuscado = buscador.value;

    actualizar();
});


/* ------------------------------------------
   COOKIES: RECORDAR EL ÚLTIMO ORDEN
------------------------------------------ */

// Guardamos una cookie con el nombre, valor y duración indicados.
function guardarCookie(nombre, valor, dias) {

    const segundos = dias * 24 * 60 * 60;

    const texto = encodeURIComponent(valor);

    document.cookie =
        `${nombre}=${texto}; max-age=${segundos}; path=/`;
}


// Leemos el valor de una cookie.
function leerCookie(nombre) {

    const partes = document.cookie.split("; ");

    for (const parte of partes) {

        const [clave, valor] = parte.split("=");

        if (clave === nombre) {

            return decodeURIComponent(valor);
        }
    }

    return null;
}


// Elegimos un orden, lo guardamos y actualizamos la página.
function elegirOrden(nuevo) {

    criterio = nuevo;

    guardarCookie("orden", criterio, 30);

    actualizar();
}


// Escuchamos el botón para ordenar por nombre.
document.querySelector("#ordenNombre").addEventListener("click", () => {

    elegirOrden("nombre");
});


// Escuchamos el botón para ordenar por tiempo.
document.querySelector("#ordenTiempo").addEventListener("click", () => {

    elegirOrden("tiempo");
});


// Escuchamos el botón para ordenar por fecha.
document.querySelector("#ordenFecha").addEventListener("click", () => {

    elegirOrden("fecha");
});


// Recuperamos el último orden guardado.
criterio = leerCookie("orden") ?? "ninguno";


/* ==========================================
   SPRINT 2 - SESIÓN 15
   RETO 2 - PARTE B4
   FORMULARIO: CREAR RECETAS CON LA CLASE
========================================== */


/* ------------------------------------------
   FORMULARIO PARA AÑADIR RECETAS
------------------------------------------ */

// Buscamos el botón para añadir una receta.
const botonAnadir = document.querySelector("#anadirReceta");


// Escuchamos el evento click del botón.
botonAnadir.addEventListener("click", () => {

    // B3 Comprobamos si los datos ya han llegado.
    if (recetario === null) {
        return; // Los datos todavía no han llegado.
    }

    // Recogemos los datos escritos en el formulario.
    const nombre = document.querySelector("#nuevoNombre").value.trim();
    const categoria = document.querySelector("#nuevaCategoria").value;
    const tiempo = Number(document.querySelector("#nuevoTiempo").value);
    const dificultad = document.querySelector("#nuevaDificultad").value;
    const raciones = Number(document.querySelector("#nuevasRaciones").value);
    const fecha = document.querySelector("#nuevaFecha").value;

    const aviso = document.querySelector("#avisoNombre");

    // Comprobamos si el nombre cumple nuestro patrón.
    if (!PATRON_NOMBRE.test(nombre)) {

        aviso.textContent =
            "Nombre no válido. Escribe entre 2 y 50 letras.";

        aviso.style.color = "red";

        return;
    }

    // Comprobamos que los demás campos tengan datos correctos.
    if (tiempo <= 0 || raciones <= 0 || fecha === "") {

        aviso.textContent =
            "Completa todos los campos correctamente.";

        aviso.style.color = "red";

        return;
    }

    // B4: Creamos un objeto con los datos de la nueva receta.
    const datosNuevaReceta = {
        nombre: nombre,
        categoria: categoria,
        tiempo: tiempo,
        dificultad: dificultad,
        raciones: raciones,
        fechaUltimaVez: fecha
    };

    // B4: Creamos una instancia de la clase Receta con esos datos.
    const nuevaReceta = new Receta(datosNuevaReceta);

    // B3: Añadimos la receta utilizando la clase gestora.
    const nuevoId = recetario.anadir(nuevaReceta);

    // Mostramos un mensaje de confirmación.
    aviso.textContent =
        "Receta añadida correctamente. ID: " + nuevoId;

    aviso.style.color = "green";

    // Actualizamos las tarjetas y las estadísticas.
    actualizar();

    // Limpiamos los campos del formulario.
    document.querySelector("#nuevoNombre").value = "";
    document.querySelector("#nuevoTiempo").value = "";
    document.querySelector("#nuevasRaciones").value = "";
    document.querySelector("#nuevaFecha").value = "";
});


// ==========================================
// SPRINT 2 - SESIÓN 19
// PARTE B - B2: CARGA CON ASYNC/AWAIT
// ==========================================

// B2 - Carga de recetas con async/await.

// Cargamos las recetas desde el fichero JSON.
async function cargarRecetas() {

    // Solicitamos el fichero JSON y esperamos la respuesta.
    const respuesta = await fetch("datos/recetas.json");

    // Comprobamos si la respuesta ha sido correcta.
    if (!respuesta.ok) {

        // Lanzamos un error si el fichero no se ha podido cargar.
        throw new Error("Error " + respuesta.status);
    }

    // Convertimos la respuesta a JSON y devolvemos los datos.
    return await respuesta.json();
}


// Iniciamos la carga de las recetas.
async function iniciar() {

    // Avisamos al usuario de que estamos cargando las recetas.
    estadoCarga.textContent = "Cargando...";

    try {

        // Esperamos a que se carguen las recetas.
        const lista = await cargarRecetas();

        // Creamos nuestro recetario a partir de los datos recibidos.
        recetario = Recetario.desdeDatos(lista);

        // Quitamos el aviso cuando termina la carga.
        estadoCarga.textContent = "";

        // Actualizamos la página con las recetas.
        actualizar();

    } catch (error) {

        // Mostramos un mensaje si ocurre algún error durante la carga.
        estadoCarga.textContent = "No se pudieron cargar las recetas.";
    }
}

// Ejecutamos la carga inicial.
iniciar();