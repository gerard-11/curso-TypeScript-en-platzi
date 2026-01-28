function identity<T>(arg: T):T{
    return arg
}
let output1=identity<string>("hola")
console.log(output1)
let output2=identity<number>(52)
console.log(output2)

class Caja<T>{
    private contenido: T
    constructor(contenido: T){
        this.contenido = contenido;
    }
    public obtenerContenido(): T{
        return this.contenido
    }
}

let cajaDeString= new Caja<string>('5')
console.log('contenido de caja string:',cajaDeString.obtenerContenido())