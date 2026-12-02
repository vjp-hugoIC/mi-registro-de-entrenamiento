import { Entrenamiento } from "./entrenamiento.js";
import { listarEntrenamientos, filtrarEntrenamientos, contarPorCategoria, ordenar, fechaLegible, diasDesde, } from "./logica.js";
import { GestorEntrenamientos } from "./gestorEntre.js";

/*Variables de estado */
let textoBuscado = "";
let criterio = "ninguno";
let gestor = null;

/*Funcion para crear la tarjeta de un entrenamiento*/
function crearTarjeta(elemento) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const titulo = document.createElement("h3");
    titulo.textContent = `Entrenamiento: ${elemento.tipo}`;

    const info = document.createElement("p");
    info.textContent = elemento.descripcion();

    const velocidad = document.createElement("p");
    velocidad.textContent = `velocidad media: ${elemento.velocidadMedia().toFixed(1)} k/h`;

    const fecha = document.createElement("p");
    fecha.classList.add("fecha");
    fecha.textContent = fechaLegible(elemento.fecha);

    if (diasDesde(elemento.fecha) <= 30) {
        tarjeta.classList.add("reciente");
    }

    tarjeta.append(titulo, info, fecha, velocidad);

    return tarjeta;
}

/*Funcion para pintar toda la lista en el DOM*/
function pintar(lista) {
    const contenedorListado = document.querySelector("#listado");
    contenedorListado.replaceChildren();

    for (const entrenamiento of lista) {
        const tarjeta = crearTarjeta(entrenamiento);
        contenedorListado.append(tarjeta);
    }
}

/*Funcion para pintar las estadisticas*/
function pintarEstadisticas(lista) {
    const panel = document.querySelector("#estadisticas");

    panel.replaceChildren(); //Vacia el panel

    const datos = gestor.estadisticas();

    if (datos === null) {
        panel.textContent = "No hay entrenamientos disponibles";
        return;
    }

    const lineas = [
        `Distancia total: ${datos.total} m`,
        `Distancia media: ${datos.media.toFixed(2)} m`,
        `Distancia máxima: ${datos.maximo} m`,
        `Número de carreras: ${datos.carreras}`
    ];

    for (const linea of lineas) {
        const li = document.createElement("li");
        li.textContent = linea;
        panel.append(li);
    }
}

/*Funcion para pintar el resumen dinamico */
function pintarResumen(mostrados) {
    const resumen = document.querySelector("#resumen");
    if (!resumen) return;

    if (mostrados > 0) {
        resumen.textContent = `Mostrando ${mostrados} de ${gestor.total} entrenamientos`;
    } else {
        resumen.textContent = `No hay entrenamientos que contengan <<${textoBuscado}>>`
    }
}

/*Funcion que filtra. ordena y pinta */
function actualizar() {
    if (gestor === null) {
        return;
    }

    //Filtramos por texto usando la funcion buscarPorTexto
    let resultado = gestor.buscar(textoBuscado);

    //Ordenamos el resultado segun el criterio actual
    resultado = ordenar(resultado, criterio);

    //Pintamos el resultado
    pintar(resultado);

    //Actualizamos el resumen con el numero de elementos mostrados
    pintarResumen(resultado.length)
}


/*Funcion para guardar una coockie*/
function guardarCookie(nombre, valor, dias) {
    const segundos = dias * 24 *60 * 60;
    const texto = encodeURIComponent(valor);
    document.cookie = `${nombre}=${texto}; max-age=${segundos}; path=/`;
}

/*Funcion para leer cookie*/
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

function elegirOrden(nuevo) {
    criterio = nuevo;
    guardarCookie("orden", criterio, 30);
    actualizar();
}

/*Evento input del buscador */
const inputBuscador = document.querySelector("#buscador");
inputBuscador.addEventListener("input", (e) =>{
    textoBuscado = e.target.value;
    actualizar();
})

document.querySelector("#ordenNombre").addEventListener("click", () => elegirOrden("tipo"));
document.querySelector("#ordenTiempo").addEventListener("click", () => elegirOrden("distancia"));
document.querySelector("#ordenFecha").addEventListener("click", () => elegirOrden("fecha"));

/* Configura el evento submit del formulario para añadir entrenamientos */
function configurarFormulario() {
    const formAñadir = document.querySelector("#añadir");

    formAñadir.addEventListener("submit", (e) => { e.preventDefault();

        if (gestor === null) {
            return;
        }

        const codigo = document.querySelector("#codigo").value.trim();
        const spanError = document.querySelector("#errorCodigo");
        const patronCodigo = /^(?:[1-9]\d{0,3})$/;

        if (!patronCodigo.test(codigo)) {
            spanError.textContent = "El código tiene que ser un número del 1 al 9999.";
            return;
        }

        spanError.textContent = "";

        const duracion = Number(document.querySelector("#duracion").value);
        if (Number.isNaN(duracion) || duracion <= 0) {
            return;
        }

        const nuevo = new Entrenamiento({
            id: Number(codigo),
            tipo: document.querySelector("#tipo").value.trim().toLowerCase(),
            fecha: document.querySelector("#fecha").value,
            duracion: duracion,
            distancia: Number(document.querySelector("#distancia").value) || 0,
            sensaciones: "Buenas",
            pulsaciones: Number(document.querySelector("#pulsaciones").value) || 0
        });

        gestor.añadir(nuevo);
        pintarEstadisticas();
        actualizar();
        formAñadir.reset();
    });
}

/*Cargar los usuarios desde la API publica */
function cargarUsuarios() {
    const listaUsuarios = document.querySelector("#usuarios");
    if (!listaUsuarios) return;

    fetch("https://jsonplaceholder.typicode.com/users")
        .then((respuesta) => respuesta.json())
        .then((usuarios) => {
            listaUsuarios.replaceChildren();

            for (const usuario of usuarios) {
                const li = document.createElement("li");
                li.textContent = `${usuario.name} (${usuario.address.city})`;
                listaUsuarios.append(li);
            }
        })
}

/*Carga de datos desde JSON con fetch */
async function cargarEntrenamientos() {
    const respuesta = await fetch("datos/entrenamientos.json");

    if(!respuesta.ok) {
        throw new Error("Error " + respuesta.status);
    }

    return await respuesta.json();
}

async function iniciar() {
    const estadoCarga = document.querySelector("#estadoCarga");
    estadoCarga.textContent = "Cargando...";
    
    try {
        const lista = await cargarEntrenamientos();

        gestor = GestorEntrenamientos.desdeDatos(lista);

        console.log("Todos los entrenamientos");
        listarEntrenamientos(gestor.listar());

        console.log("Cortos e intensos");
        const resultado = filtrarEntrenamientos(gestor.listar(), 60, 160);
        console.log(`Se han encontrado ${resultado} entrenamientos`);

        console.log("Entrenamientos por categorías");
        contarPorCategoria(gestor.listar());

        pintarEstadisticas();
        actualizar();

        estadoCarga.textContent = "";

    
    } catch (error) {
        estadoCarga.textContent = "No se pudieron cargar los entrenamientos";
        console.error(error);
    }
    
}

criterio = leerCookie("orden") ?? "ninguno";
configurarFormulario();
cargarUsuarios();
iniciar();