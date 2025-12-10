let numeros = [1, 2, 3, 4];
console.log(numeros); // Imprime el arreglo original

// Función que devuelve un nuevo arreglo con cada número multiplicado por 2
const dobleNum = (numeros) => {
    // IMPORTANTE: map() NO modifica el arreglo original; crea uno nuevo.
    return numeros.map(num => num * 2); // map crea un nuevo arreglo
}

// Imprime el resultado de duplicar los números
console.log(dobleNum(numeros));