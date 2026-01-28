import { Empleado} from "./empleado";

let empleado= new Empleado('Poni', 10, true, 'el mas bebe')
console.log(empleado.saludar());
console.log(empleado.obtenerInfo());
console.log(empleado.nombre);