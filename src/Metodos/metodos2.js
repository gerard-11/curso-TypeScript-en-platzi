var saludar = function (nombre, saludo) {
    return saludo ? "".concat(nombre, " ").concat(saludo)
        : "hola ".concat(nombre);
};
console.log(saludar('Gerardo'));
console.log(saludar('Gerardo', 'buen dia'));
