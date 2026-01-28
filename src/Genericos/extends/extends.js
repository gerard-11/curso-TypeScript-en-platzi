var nombre1 = 'Gerado Jesus Rito Anguiano';
console.log(nombre1.length);
function obtenerLongitud(obj) {
    var longitud = obj.length;
    var tipo = typeof obj;
    console.log('El tipo de dato es: ' + tipo + ' y la longitud es: ' + longitud);
    return obj.length;
}
console.log(obtenerLongitud('hola monki'));
console.log(obtenerLongitud([1, 2, 3, 4, 5]));
