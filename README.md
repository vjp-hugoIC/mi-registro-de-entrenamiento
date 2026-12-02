¿QUÉ HACE LA APLICACIÓN?
La aplicacion registrara todos los entrenamientos que hagas, el entrenamiento que sea, la fecha, la duracion, la distancia, el tipo, las sensaciones y las pulsaciones medias.
Primero creo una constante con el nombre de la app, ese valor no cambia, luego creo el array de objetos que son las diferentes sesiones (he creado 8 objetos) y por ultimo muestro la informacion del array por consola en forma de tabla

DATOS DE CADA ELEMENTO
{ id: 1, fecha: "1/6/026", tipo: "correr", duracion: 30, distancia: 4000, sensaciones: "Buenas", pulsaciones: 160 },
    { id: 2, fecha: "2/6/2026", tipo: "correr", duracion: 100, distancia: 3500, sensaciones: "Buenas", pulsaciones: 163 },
    { id: 3, fecha: "3/6/2026", tipo: "pesas", duracion: 120, distancia: 0, sensaciones: "Buenas", pulsaciones: 155 },
    { id: 4, fecha: "4/6/2026", tipo: "correr", duracion: 30, distancia: 4000, sensaciones: "Buenas", pulsaciones: 158 },
    { id: 5, fecha: "5/6/2026", tipo: "correr", duracion: 40, distancia: 4500, sensaciones: "Buenas", pulsaciones: 160 },
    { id: 6, fecha: "6/6/2026", tipo: "pesas", duracion: 120, distancia: 0, sensaciones: "Buenas", pulsaciones: 145 },
    { id: 7, fecha: "7/6/2026", tipo: "correr", duracion: 60, distancia: 5000, sensaciones: "Buenas", pulsaciones: 170 },
    { id: 8, fecha: "8/6/2026", tipo: "correr", duracion: 30, distancia: 4000, sensaciones: "Buenas", pulsaciones: 169 }


¿QUÉ SE HA HECHO EN EL SPRINT 0?
He creado la estructura del proyecto y el repositorio, he creado los entrenamientos, luego una funcion para listar todos los elementos, una funcion que filtra por condicion compuesta que devuelva cuantos ha encontrado con ese filtro, un switch que cuente los entrenamientos por categorías, una funcion que busca un tipo de entrenamiento y los muestra añadiendolos a un array, una funcion para añadir entrenamientos sumando 1 al ultimo id que hubiese, otra para eliminarlos y que si lo elimina devuelva true sino false y una funcion que devuelva estadisticas de los entrenamientos del total de metros recorridos, la media de metro con 1 decimal, el entrenamiento con el mayor numero de metros y si le pasamos una lista vacía devuelva un aviso.


¿QUÉ SE HA HECHO EN EL SPRINT 1?
En esta sesión he creado el index.html con un header, con un titulo y un resumen, los controles, estadisticas y un contenedor para el listado y script con defer. El estilos.css enlazado en el head, he creado una funcion pintar(lista) que vacia el contenedor y crea una tarjeta por elemento con createElement,textContent y append. Las estadisticas se calculan con una funcion que devuelve un objeto y se escriben en la pagina.
Se ha añadido un buscador que filtra mientras escribes sin distinguir mayusculas, botones para ordenar que ordena una copia y la original no cambia y un resumen de cuantos se estan mostrando a la vez que avisa si no encuentra nada.
Una cookie que guarda el ultimo orden elegido, las fechas se guardan con formato "AAA-MM-DD" y se muestran con formato legible, tambien se puede ordenar por fecha y lo añadido el ultimo mes destacado, por ultimo un mini formulario con expresion regular.

¿Qué se ha hecho en el sprint 2?
He repartido la funcionalidad en diferentes modulos. 

entrenamientos.js: Tiene una clase Entrenamiento que representa un entrenamiento individual, tiene sus atributos, un getter y setter para controlar la duracion y metodos para almacena los datos, controla que la duracion sea valida y para obtener informacion.

gestorEntre.js: Este modulo se encarga de gestionar todos los entrenamientos, puede listar, añadir, eliminar, buscar y calcular estadisticas, representa todos como una coleccion a diferencia de entrenamientos.js que representa un unico entrenamiento, importamos la clase entrenamiento de entrenamientos.js para crear objetos de este tipo, incluye un metodo estatico desdeDatos() que crea los entrenamientos a partir de los datos que recibe.

interfaz.js: Se encarga de modificar el HTML y mostrar la informacion en la pantalla, crea las tarjetas de los entrenamientos, actualiza las estadisticas y el resumen, gestiona el buscador, los botones de ordenar, el formulario, las cookies y la carga de datos con el fetch y async/await.

logica.js: Tiene las funciones que trabajan con los entrenamientos para listar, filtrar segun la duracion y pulsaciones, contarlos por categoria, buscar por texto, aladirlos, eliminarlos, calcula estadisticas de distancia y fechas y por ultimo los dias transcurridos desde una fecha en concreto, hace todos los calculos necesarios.

Los datos vienen del archivo JSON y de la API externa JSONPlaceholder para los usuarios.