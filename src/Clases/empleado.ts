import { Person } from './clases'
export class Empleado extends Person {
    public puesto:string
    constructor(nombre:string, edad:number, isDev:boolean, puesto:string) {
        super(nombre, edad, isDev);
        this.puesto=puesto
    }
    public saludar():string{
        return `${super.saludar()}, trabajo como ${this.puesto}`;
    }
    public obtenerInfo():string{
        return `Tengo ${this.obtenerEdad()} anios y trabajo como ${this.puesto}`;
    }
}

