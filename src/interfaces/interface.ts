interface Persona{
    nombre:string;
    edad:number;
    esDesarrollador:boolean;
}
let persona:Persona={
    nombre:'poni',
    edad:21,
    esDesarrollador:true,
}
console.log(persona)
// @ts-ignore
let personas1:Persona[]=[
    {nombre:'Gerado', edad:1, esDesarrollador:true},
    {nombre:'juan', edad:1, esDesarrollador:true},
    {nombre:'carlos', edad:21, esDesarrollador:true},
]
console.log(personas1)

interface Sumar{
    (a:number, b:number):number
}
let sumar1:Sumar = (a:number, b:number):number=>{
    return a + b
}
console.log(sumar1(3,9))

interface Persona {
    nombre: string
    edad: number
    saludar?(): string
}

const ger: Persona = {
    nombre: 'Ger',
    edad: 30,
    esDesarrollador: true,
    saludar() {
        return `Hola, soy ${this.nombre}`
    },

}
// Typescript al ejecutarse no existe, se compila como js, solo se detiene la ejecucion si existe un error en js

console.log(ger.nombre,ger.edad,ger.saludar?.())