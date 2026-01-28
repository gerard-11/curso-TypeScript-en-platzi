"use strict";
let persona = {
    nombre: 'poni',
    edad: 21,
    esDesarrollador: true,
};
console.log(persona);
// @ts-ignore
let personas1 = [
    { nombre: 'Gerado', edad: 1, esDesarrollador: true },
    { nombre: 'juan', edad: 1, esDesarrollador: true },
    { nombre: 'carlos', edad: 21, esDesarrollador: true },
];
console.log(personas1);
let sumar1 = (a, b) => {
    return a + b;
};
console.log(sumar1(3, 9));
const ger = {
    nombre: 'Ger',
    edad: 30,
    esDesarrollador: true,
    saludar() {
        return `Hola, soy ${this.nombre}`;
    },
};
// Typescript al ejecutarse no existe, se compila como js, solo se detiene la ejecucion si existe un error en js
console.log(ger.nombre, ger.edad, ger.saludar?.());
//# sourceMappingURL=interface.js.map