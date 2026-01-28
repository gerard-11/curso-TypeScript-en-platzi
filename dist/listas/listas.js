"use strict";
let nombres = ['Ger', 'Fer', 'Yessi', 'Poni'];
console.log('nombres:', nombres);
let edades = [5, 5, 6, 8, 47, 59, 65];
console.log('edades:', edades);
let mixto = [1, 2, true, 'Ger'];
console.log(mixto);
let personas = [
    { nombre: 'Ger', edad: 1, esDesarrollador: true },
    { nombre: 'Juan', edad: 6, esDesarrollador: true },
    { nombre: 'Poni', edad: 9, esDesarrollador: true },
];
personas.push({ nombre: 'Poni2', edad: 13, esDesarrollador: false });
console.log('personas:', personas);
//tupla
let personaTupla;
personaTupla = ['Ger', 32, true];
console.log(personaTupla);
//Enumeradores
var DiaDeLaSemana;
(function (DiaDeLaSemana) {
    DiaDeLaSemana[DiaDeLaSemana["lunes"] = 0] = "lunes";
    DiaDeLaSemana[DiaDeLaSemana["martes"] = 1] = "martes";
    DiaDeLaSemana[DiaDeLaSemana["miercoles"] = 2] = "miercoles";
    DiaDeLaSemana[DiaDeLaSemana["jueves"] = 3] = "jueves";
    DiaDeLaSemana[DiaDeLaSemana["viernes"] = 4] = "viernes";
    DiaDeLaSemana[DiaDeLaSemana["sabado"] = 5] = "sabado";
    DiaDeLaSemana[DiaDeLaSemana["domingo"] = 6] = "domingo";
})(DiaDeLaSemana || (DiaDeLaSemana = {}));
let dia = DiaDeLaSemana.lunes;
console.log('dia:', DiaDeLaSemana[dia]);
//# sourceMappingURL=listas.js.map