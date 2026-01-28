export class Person{
    public nombre:string // public es accesible desde cualquier parte
    protected edad:number // protected es accesible desde la clase y subclase
    private isDev:boolean; // private es accesible desde la clase solamente

    constructor(nombre:string, edad:number, isDev:boolean) {
        this.nombre = nombre;
        this.edad = edad;
        this.isDev=isDev;
    }
    protected saludar():string{
        return `Hola, soy ${this.nombre} , tengo ${this.edad} anios`;
    }
    public obtenerEdad():number{
        return  this.edad
    }
    private esDev(){
        return this.esDev
    }
}



