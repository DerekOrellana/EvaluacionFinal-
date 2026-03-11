// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn

let grades = [10, 9, 7, 4, 8, 5];
let teachers = ["T.Emerson", "M.Keiry", "M.Analu"];
let subjects = ["informatica", "Ingles", "valores"];

let gradeInput = document.getElementById("gradeInput");
let output = document.getElementById("output");
let showGradesBtn = document.getElementById("showGradesBtn");
let averageBtn = document.getElementById("averageBtn");
let searchGradeBtn = document.getElementById("searchGradeBtn");
let teachersBtn = document.getElementById("teachersBtn");
let bestGradeBtn = document.getElementById("bestGradeBtn");
//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output

showGradesBtn.onclick = function () {
    output.textContent = "";

    for (let index = 0; index < grades.length; index++) {
        let grade = document.createElement("div");
        grade.textContent = grades[index];
        output.appendChild(grade)
    }
}




//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla
averageBtn.onclick = function () {
    output.textContent = "";

let total = 0;

for (let index = 0; index < grades.length; index++) {
        total += grades[index];

let average = total / grades.length; 
    output.textContent = "Average: " + average;
}
  }



//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

searchBtn.onclick = function () {
    output.textContent = "";

    let value = gradeInput.value;
    let found = false;

    for (let index = 0; index < grades.length; index++) {
        if (grades[index] == value) {
            found = true;
        }
    }

    if (found) {
        output.textContent = "grade found";
    } else {
        output.textContent = "grade not found";
    }
}

//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"

teachersBtn.onclick = function () {
    output.textContent = "";

    for (let index = 0; index < teachers.length; index++) {
        let teacher = document.createElement("div")
        teacher.textContent = "Teacher:" + teachers[index] + " - Materia: " + subjects[index];
        output.appendChild(teacher);

    }
}


//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta

bestGradeBtn.onclick = function () {
    output.textContent = "";

    let highest = grades[0];

    for (let index = 0; index < grades.length; index++) {
        if (grades[index] > highest) {
            highest = grades[index];
        }
    }

    output.textContent = "Highest grade: " + highest;
}
