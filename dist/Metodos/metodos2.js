"use strict";
const saludar = (nombre, saludo) => {
    return saludo ? `${nombre} ${saludo}`
        : `hola ${nombre}`;
};
console.log(saludar('Gerardo'));
console.log(saludar('Gerardo', 'buen dia'));
//multiplews parametros
const sumarTodos = (...numeros) => {
    return numeros.reduce((acc, actual) => acc + actual, 0);
};
console.log('res de sumtod:', sumarTodos(1, 2, 3, 4, 5));
//valores por defecto
const despedir = (nombre, despedida = 'bye') => {
    return despedida + nombre;
};
console.log(despedir(' gerardo'));
console.log(despedir('gerardo', 'hasta pronto '));
//# sourceMappingURL=metodos2.js.map