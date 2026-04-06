let str1 = 'Nicolas Valencia';
let str2 = "Desarrollador de software";
let str3 = `String con template literals`

let concat = `${str1} ${str2}`;
console.log(concat);

let concat2 = str1 + " " + str2;
console.log(concat2);

let frase = 'Javascript Es Genial';
console.log(frase.length); // .lenght: cuenta la cantidad de caracteres de un string.

let minus = console.log(frase.toLowerCase()); // .toLowerCase(): convierte un string a minusculas.
let mayus = console.log(frase.toUpperCase()); // .toUpperCase(): convierte un string a mayusculas.

let subStr = console.log(frase.substring(0, 4)); // .substring(): extrae una parte de un string. 
