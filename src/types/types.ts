type PersonaType={
    nombre:string;
    edad:number;
}
type Parcial<T>={
    [k in keyof T]?: T[k]
}
type PersonaParcial=Parcial<PersonaType>;

//template literals types
/*
type Variantes='pequenio'| 'mediano' | 'grande'
type ClassesCSS=`boton-${Variantes}`
let botonPequenio:ClassesCSS=`boton-pequenio`
let botonMediano:ClassesCSS=`boton-mediano`
let botonGrande:ClassesCSS=`boton-grande`*/

//Conditional types

type ESNumero<T>= T extends number ? true : false;

function esNumero<T> (valor: T): ESNumero<T>{
    return (typeof valor ==='number') as ESNumero<T>
}

let res1= esNumero(20)
let res2= esNumero('20')
console.log(res1)
console.log(res2)
