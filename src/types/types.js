function esNumero(valor) {
    return (typeof valor === 'number');
}
var res1 = esNumero(20);
var res2 = esNumero('20');
console.log(res1);
console.log(res2);
