let student1Courses = ['Math', 'English', 'Programming'];
let student2Courses = ['Geography', 'Spanish', 'Programming'];
// Función que filtra los cursos que existen en ambos arreglos
const cursosComunes = (cursoA, cursoB) => {
  return cursoA.filter(curso => cursoB.includes(curso)); // Busca coincidencias
};

// Imprime los cursos compartidos
console.log("Cursos en común:", cursosComunes(student1Courses, student2Courses));
