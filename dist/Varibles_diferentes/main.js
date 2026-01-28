"use strict";
let variableAny;
//puede ser string, numero, booleano,etc
variableAny = "variable any es un string";
console.log(variableAny);
let variableDesconocida;
variableDesconocida = '56';
console.log(variableDesconocida);
/*const throwError=(message:string):never=>{
    throw new Error(message);
}
throwError("este es un error")*/
const logMessage = (message) => console.log(message);
logMessage("este es un mensaje log");
//# sourceMappingURL=main.ts.map