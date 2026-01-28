function PersonaDec(target:Function){
    console.log(target)
    target.prototype.despedir= function (despedida:string){
        return `${despedida}, ${this.nombre}`
    }
}

@PersonaDec
class Persona2{
    nombre:string
    edad:number

    constructor(nombre:string, edad:number){
        this.nombre = nombre
        this.edad = edad
    }
    saludar(saludo:string){
        return `${saludo}, mi nombre es ${this.nombre} y tengo ${this.edad} anios`;
    }
    despedir!:(despedida:string)=>string
}
let usuario= new Persona2('Ger',32)
console.log(usuario.saludar('olaa'))
console.log(usuario.despedir('adios'))
