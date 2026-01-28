var variableAny;
//puede ser string, numero, booleano,etc
variableAny = "variable any es un string";
console.log(variableAny);
var variableDesconocida;
variableDesconocida = '56';
if (typeof variableDesconocida === "string") {
    console.log(variableDesconocida);
}
/*const throwError=(message:string):never=>{
    throw new Error(message);
}
throwError("este es un error")*/
var logMessage = function (message) { return console.log(message); };
logMessage("este es un mensaje log");
