// ----- Código original ------ //

// Usamos el constructor Function (poco común)
// Crea ataques personalizados a partir de texto
const crearAtaque = new Function(
  "pokemon",
  "poder",
  `
  // Esto será el cuerpo de la función creada dinámicamente
  return pokemon + " usa un ataque dinámico y causa " + poder + " de daño.";
  `
);

// Llamamos a la función creada de forma NO estándar
console.log(crearAtaque("Bulbasaur", 55));

// ============================================================ //

// ----- Código modificado ------ //

// Fábrica de ataques: crea funciones nuevas dinámicamente
// sin necesidad de usar cadenas de texto o new Function()
function crearAtaqueSeguro(nombreAtaqueBase) {

  // Retornamos una nueva función personalizada
  return function (pokemon, poder) {

    // Validaciones de parámetros
    if (typeof pokemon !== "string" || pokemon.trim() === "") {
      throw new Error("El nombre del Pokémon debe ser un texto válido.");
    }

    if (typeof poder !== "number" || poder < 0) {
      throw new Error("El poder debe ser un número positivo.");
    }

    // Resultado del ataque
    return `${pokemon} usa ${nombreAtaqueBase} y causa ${poder} puntos de daño.`;
  };
}

// Creamos una función de ataque personalizada
const ataqueLanzaLlamas = crearAtaqueSeguro("Lanzallamas");

// Usamos la función generada
console.log(ataqueLanzaLlamas("Charmander", 90));
