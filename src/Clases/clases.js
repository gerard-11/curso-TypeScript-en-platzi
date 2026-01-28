"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Person = void 0;
var Person = /** @class */ (function () {
    function Person(nombre, edad, isDev) {
        this.nombre = nombre;
        this.edad = edad;
        this.isDev = isDev;
    }
    Person.prototype.saludar = function () {
        return "Hola, soy ".concat(this.nombre, " , tengo ").concat(this.edad, " anios");
    };
    Person.prototype.obtenerEdad = function () {
        return this.edad;
    };
    Person.prototype.esDev = function () {
        return this.esDev;
    };
    return Person;
}());
exports.Person = Person;
