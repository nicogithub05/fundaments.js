// ------------ conversión explícita: 

// El programador manipula manualmente la conversión usando funciones o operadores. Es intencional y evita errores inesperados.
const numero = Number("42");
console.log(numero); // 42 (tipo número)

// Convertir un booleano a número
const valor = Boolean(true);
console.log(valor); // true (tipo booleano, pero útil para cálculos)

/* ¿Por qué es explícita?

Usamos Number(), String(), o Boolean() directamente.
Controlamos exactamente qué tipo queremos obtener.
Ideal para evitar bugs:

*/

// Si intentamos convertir "abc" con Number(), obtendremos NaN
console.log(Number("abc")); // NaN (no es un número válido)


// ------------ conversión implícita: 

/* JavaScript convierte tipos automáticamente durante operaciones.
 Es no controlada y puede causar sorpresas (ej.: 5 + "3" = "53").
*/

// Conversión implícita: operación con tipos mixtos
console.log(5 + "3"); // "53" (el 5 se convierte a string para concatenar)

// Otro ejemplo: booleano + número
console.log(true + 1); // 2 (true se convierte a 1)

// Ocurre en operaciones como +, ==, o >.
// JavaScript coerse los tipos para hacer el cálculo posible.
// Riesgo de errores:
console.log(0 == "0"); // true (los tipos se convierten ambos a número)
console.log(0 === "0"); // false (no hay coerción con `===`)
