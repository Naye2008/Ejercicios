let numeritos = [3, 6, 12, 5, 100, 1];
console.log(numeritos); // Mostrar antes de ordenar

// Función que implementa Bubble Sort
const algoritmoBurbuja = (numeritos) => {

  // Recorrer el arreglo varias veces
  for (let i = 0; i < numeritos.length; i++) {

    // Comparar elementos consecutivos
    for (let j = 0; j < numeritos.length - 1; j++) {

      // Si el elemento actual es mayor que el siguiente, intercambiarlos
      if (numeritos[j] > numeritos[j + 1]) {
        let temporal = numeritos[j];     // Guardar temporalmente
        numeritos[j] = numeritos[j + 1];   // Mover el siguiente hacia atrás
        numeritos[j + 1] = temporal;     // Colocar el mayor adelante
      }
    }
  }

  return numeritos; // Regresar el arreglo ya ordenado
};

// Imprimir el arreglo ordenado
console.log(algoritmoBurbuja(numeritos));
