let numero1 = 29;
let numero2 = 2.35;

console.log(typeof numero1, typeof numero2); // ambos son tipo número. 
// typeof para saber que tipo de dato es. 

// Notación científica: Es una forma rápida y eficiente de escribir números muy grandes o muy pequeños.

let científico = 5e3;

// número infinito y NaN

let infinito = Infinity;
let noEsNumero = NaN;

// Operaciones aritméticas:

let suma = 5 + 4;
let resta = 5 - 4;
let multi = 5 * 4;
let divis = 5 / 4;

// modulo y exponenciación: 

let modul = 10 % 5;
let exponen = 10 ** 2;

// problemas de precisión: Javascript no es tan preciso al hacer cálculos con decimales.

let problOperacion = 0.2 + 0.4;
console.log(problOperacionperacion); // 0.6000000000000001

// --------------- soluciones: 

let sol1 = (0.2 * 10 + 0.4 * 10) / 10;
console.log(sol1); // 0.6

let sol2 = Number(0.2 + 0.4).toFixed(1);
console.log(sol2); // 0.6

let sol3 = Math.round((0.2 + 0.4) * 10) / 10;
console.log(sol3); // 0.6

// Operaciones avanzadas: 

let raizCuadrada = Math.sqrt(16);
let valorAbsoluto = Math.abs(-10);
let numeroRandom = Math.random();
console.log(raizCuadrada);
console.log(valorAbsoluto);
console.log(numeroRandom);