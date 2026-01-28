let nombres:string[]=['Ger','Fer','Yessi','Poni'];
console.log('nombres:',nombres);

let edades:number[]=[5,5,6,8,47,59,65]
console.log('edades:',edades);

let mixto:any[]=[1,2,true,'Ger'];
console.log(mixto);

interface Persona{
    nombre:string,
    edad:number,
    esDesarrollador:boolean
}

let personas:Persona[]=[
    { nombre:'Ger', edad:1, esDesarrollador:true},
    { nombre:'Juan', edad:6, esDesarrollador:true},
    { nombre:'Poni', edad:9, esDesarrollador:true},
];
personas.push( { nombre:'Poni2', edad:13, esDesarrollador:false})
console.log('personas:',personas);

//tupla
let personaTupla:[string, number,boolean];
personaTupla = ['Ger',32,true]
console.log(personaTupla);

//Enumeradores
enum DiaDeLaSemana{
    lunes,
    martes,
    miercoles,
    jueves,
    viernes,
    sabado,
    domingo
}

let dia:DiaDeLaSemana=DiaDeLaSemana.lunes;
console.log('dia:',DiaDeLaSemana[dia]);