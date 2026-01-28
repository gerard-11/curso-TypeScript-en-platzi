//metodos o funciones tipados

const sumar=(num1:number,num2:number):number=>{
    return num1+ num2
}
let total:number=sumar(50,23)
console.log(sumar(10,54))
console.log('total',total)
//void es porque no retorna nada util
const msj=(mensaje:string):void=>{
    console.log(mensaje)
}

msj('hola mundo ts')