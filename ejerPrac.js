//Ejercicio 1
const texto = "hola, esta es el practica #2";

console.log (".:: Ejercicio 1 ::.");
console.log (texto.toLowerCase());
console.log (texto.toUpperCase());

//Ejercicio 2
console.log ("\n\n .:: Ejercicio 2 ::.");
const frase ="  Hola Mundo ";
const fraseLimpia = frase.trim();
console.log ( fraseLimpia ); 

//Ejercicio 3
console.log ("\n\n .:: Ejercicio 3 ::.");
const Palabra= "HotWheels";
const PalabraNueva= Palabra.substring(3,9);
console.log (PalabraNueva);

//Ejercicios de tarea:
//Contar los caracteres de una cadena ("Su nombre") sin contar espacios (hacer uso de .trim()) y .replace()

console.log ("\n\n .:: Ejercicio 4 y 5 ::.");
const nombre= "  Isvi Castillo  ";
const nombreLimpio= nombre.trim();
const nombreFinal= nombreLimpio.replace(/\s/g, "");
console.log ("El nombre " + nombre + " tiene " + nombreFinal.length + " caracteres." );



