// Primitivos
let str = "nicolas"; // string
let nmbr = 29; // number
let mayorDeEdad = true; // boolean
let noHayValor = null; // null
let undf = undefined; // undefined
let symb = Symbol("12345"); // symbol: Cuando queremos que algo sea unico e irrepetible.
let enteroGrande = 2n; // bigInt: Cuando queremos guardar numeros muy grandes.

// complejos 

let objecto = { // objecto: Cuando queremos guardar una coleccion de propiedades.
    nombre: 'Nicolas',
    apellido: 'Valencia',
}

let arreglo = [1, 2, 3, 4, 5]; // arreglo: Cuando queremos guardar una lista de valores.

function saludar(name, lastName) {
    return 'hola ' + name + ' ' + lastName;
}
saludar();