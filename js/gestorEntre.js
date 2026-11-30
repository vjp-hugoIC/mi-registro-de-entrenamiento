/**
 * Gestiona una coleccion de entrenamientos
 */
import { Entrenamiento } from "./entrenamiento.js";

/**
 * Crea un gestor de entrenamientos
 * @param {Entrenamiento[]} entrenamientos -Lista de entrenamientos.
 */
export class GestorEntrenamientos {
  constructor(entrenamientos) {
    this._entrenamientos = entrenamientos;
  }

  /**
   * Obtiene el numero total de entrenamientos.
   * @returns {number} Numero de entrenamientos.
   */
  get total() {
    return this._entrenamientos.length;
  }

  /**
   * Devuelve todos los entrenamientos.
   * @returns {Entrenamiento[]} Lista de entrenamientos.
   */
  listar() {
    let resultado = [];

    for (const elemento of this._entrenamientos) {
      resultado.push(elemento);
    }

    return resultado;
  }

  /**
   * Añade un entrenamiento a la coleccion
   * @param {Entrenamiento} entrenamiento - Entrenamientos que se añadira
   * @returns {number} Identificador que se le asigna al entrenamiento.
   */
  añadir(entrenamiento) {
    /* Antes:
    let mayorId = 0;

    for (const elemento of this._entrenamientos) {
        if (elemento.id > mayorId) {
            mayorId = elemento.id;
        }
    }
    */

    const mayorId = this._entrenamientos.reduce((max, elemento) =>
        Math.max(max, elemento.id), 0
    );

    entrenamiento.id = mayorId + 1;
    this._entrenamientos.push(entrenamiento);

    return entrenamiento.id;
  }

  /**
   * Elimina un entrenamiento por su identificador
   * @param {number} id - Identificador del entrenamiento
   * @returns {boolean} True si se elimina y false si no existe
   */
  eliminar(id) {
    for (let i = 0; i < this._entrenamientos.length; i++) {
      if (this._entrenamientos[i].id === id) {
        this._entrenamientos.splice(i, 1);
        return true;
      }
    }

    return false;
  }

  /**
   * Busca entrenamientos por su tipo
   * @param {String} texto - Texto que buscara
   * @returns {Entrenamiento[]} Entrenamientos que coinciden con el texto
   */
  buscar(texto) {

    /* Antes:
    let resultado = [];

    for (const elemento of this._entrenamientos) {
        if (elemento.tipo.toLowerCase().includes(texto.toLowerCase())) {
            resultado.push(elemento);
        }
    }

    return resultado;
    */

    return this._entrenamientos.filter((elemento) =>
        elemento.tipo.toLowerCase().includes(texto.toLowerCase())
    );
  }

  /**
   * Calcula las estadisticas de los entrenamientos.
   * @returns {Object|null} Objeto con la clase estadisticas o null si no hay entrenamientos
   */
  estadisticas() {
    if (this._entrenamientos.length === 0) {
      return null;
    }

    const distancias = this._entrenamientos.map((entrenamiento) => entrenamiento.distancia);

    const total = distancias.reduce((suma, distancia) => suma + distancia, 0);

    const media = total / distancias.length;

    const maximo = distancias.reduce((mayor, distancia) =>
      distancia > mayor ? distancia : mayor
    , 0);

    const carreras = this._entrenamientos.filter((entrenamiento) =>
      entrenamiento.tipo === "correr"
    ).length;

    return {
      total: total,
      media: media,
      maximo: maximo,
      carreras: carreras
    };
  }

  /**
   * Crea un estor a partir de los datos recibidos.
   * @param {Object[]} datos - Datos de los entrenamientos.
   * @returns {GestorEntrenamientos} Nuevo gestor.
   */
  static desdeDatos(datos) {

    /* Antes:
    let entrenamientos = [];

    for (const elemento of datos) {
        let entrenamiento = new Entrenamiento(elemento);
        entrenamientos.push(entrenamiento);
    }

    return new GestorEntrenamientos(entrenamientos);
    */

    const entrenamientos = datos.map((elemento) =>
        new Entrenamiento(elemento)
    );

    return new GestorEntrenamientos(entrenamientos);
  }




}
