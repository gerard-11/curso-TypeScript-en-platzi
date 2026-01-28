 interface Direccion{
    calle: string;
    numero: number;
    ciudad?:string
 }
 let direccion:Direccion={
    calle:'reforma',
     numero:16,
     ciudad:'san martin'
 }

 //readOndly
 interface personaRead{
    readonly nombre: string;
    edad: number;
    esDev:boolean
 }

 const gera:personaRead = {
    nombre:'Gerardo',
     edad:32,
     esDev:true,
 }

 console.log(gera)

 //interfaz extendida
 interface Empleado extends Persona {
    readonly puesto: string;
 }

 const empleadoRead:Empleado={
    nombre:'Gerardito',
     edad:33,
     esDesarrollador:true,
     puesto:'Dev Senior',
     saludar(){
         return 'metodo saludar '
     },
 }
console.log('empleadoRead',empleadoRead.saludar?.())