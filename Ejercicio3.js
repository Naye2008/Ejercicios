let numbers = [1, 2, 3, 4];
// Función que calcula suma y multiplicación del arreglo
const sumaMul = (numbers) => {
    const suma = numbers.reduce((acc, num) => acc + num, 0);
    const multiplicacion = numbers.reduce((acc, num) => acc * num, 1);
    return { suma, multiplicacion };// Regresa ambos resultados en un objeto
}

const resultado = sumaMul(numbers);
// Aquí usamos resultado.suma porque "resultado" es un OBJETO,
// y "suma" es una PROPIEDAD dentro de ese objeto.
console.log("La suma es:", resultado.suma);
console.log("La multiplicación es:", resultado.multiplicacion);
