let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];
// Función que realiza las modificaciones solicitadas
const personas = (people) => {

    console.log("Arreglo inicial:", people.join(" - "));

    people.splice(1, 1); // Eliminar "Dani"
    console.log("Arreglo Modificado:", people.join(" - "));

    people.splice(2, 1); // Eliminar "Juan"
    console.log("Arreglo Modificado:", people.join(" - "));

    people.splice(1, 1); // Eliminar la posición donde estaba Luis originalmente
    people.unshift("Luis"); // Mover a Luis al inicio
    console.log("Arreglo Modificado:", people.join(" - "));

    people.push("Nayeli"); // Agregar tu nombre al final

    return people;
};

// Ejecutar función
personas(people);

console.log("Resultados finales:", people.join(" - "));

// Recorrer el arreglo e imprimir índices y valores
for (let i = 0; i < people.length; i++) {
  console.log(i, people[i]); 

  if (people[i] === "Maria") break; // Detener al llegar a Maria
}

// Mostrar índice de Maria
console.log("El índice de Maria es:", people.indexOf("Maria"));
