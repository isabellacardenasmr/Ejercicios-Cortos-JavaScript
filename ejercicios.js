// 1. TIPOS DE VARIABLES (var, let, const)

console.log("1. TIPOS DE VARIABLES");

// Ejercicio 1.1
var nombre = "Isa";
console.log("Primer nombre con var:", nombre);

nombre = "Isabella";
console.log("Nuevo nombre con var:", nombre);

// Ejercicio 1.2
const pais = "Colombia";
console.log("Const inicial:", pais);

// Si hago esto, falla:
// pais = "México";
// Explicación: porque const no se puede reasignar después de declararse.
console.log("Con const falla si intentas reasignar, porque es una constante.");

// Ejercicio 1.3
if (false) {
  let edad = 19;
}

// console.log(edad); Esto me daría error
console.log("La variable 'edad' declarada con let dentro del bloque no existe fuera del bloque.");


// 2. TIPOS DE DATOS (PRIMITIVOS Y COMPLEJOS)

console.log("2. TIPOS DE DATOS");

// Ejercicio 2.1
let texto = "Hola";
let numero = 25;
let esEstudiante = true;
let valorNulo = null;
let valorIndefinido;

console.log("texto:", typeof texto);
console.log("numero:", typeof numero);
console.log("esEstudiante:", typeof esEstudiante);
console.log("valorNulo:", typeof valorNulo);
console.log("valorIndefinido:", typeof valorIndefinido);

// Ejercicio 2.2
let persona = {
  nombre: "Isa",
  edad: 19
};

let hobbies = ["patinar", "música", "arte"];

console.log("Tipo de persona:", typeof persona);
console.log("Tipo de hobbies:", typeof hobbies);
console.log("¿Es array hobbies?", Array.isArray(hobbies));



// 3. CONVERSIÓN DE TIPOS

console.log("3. CONVERSIÓN DE TIPOS");

// Ejercicio 3.1
let numero1 = 10;
let numero2 = "5";

console.log("numero1 + numero2 =", numero1 + numero2);
// Sucede concatenación: "105"

console.log("numero1 * numero2 =", numero1 * numero2);
// Sucede conversión implícita a número: 50

// Ejercicio 3.2
let numeroConvertidoAString = String(25);
let stringConvertidoANumero = Number("100");
let booleanVacio = Boolean("");
let booleanTexto = Boolean("hola");

console.log("String(25):", numeroConvertidoAString, typeof numeroConvertidoAString);
console.log('Number("100"):', stringConvertidoANumero, typeof stringConvertidoANumero);
console.log('Boolean(""):', booleanVacio);
console.log('Boolean("hola"):', booleanTexto);


// 4. OPERADORES, CONDICIONALES, CICLOS Y EXCEPCIONES

console.log("4. OPERADORES, CONDICIONALES, CICLOS Y EXCEPCIONES");

// Ejercicio 4.1
console.log("10 === '10':", 10 === "10");
console.log("10 == '10':", 10 == "10");
console.log("=== compara valor y tipo; == compara solo valor con conversion implicita.");

// Ejercicio 4.2
let numeroParImpar = 7;

if (numeroParImpar % 2 === 0) {
  console.log(numeroParImpar + " es par");
} else {
  console.log(numeroParImpar + " es impar");
}

// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
  console.log("Numero:", i);
}

// Ejercicio 4.4
try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("Ocurrio un error, pero fue capturado correctamente:", error.message);
}

// 5. FUNCIONES Y ARROW FUNCTIONS

console.log("5. FUNCIONES Y ARROW FUNCTIONS");

// Ejercicio 5.1
function multiplicar(a, b) {
  return a * b;
}

console.log("Multiplicacion tradicional:", multiplicar(4, 5));

// Ejercicio 5.2
const multiplicarArrow = (a, b) => a * b;
console.log("Multiplicacion con arrow function:", multiplicarArrow(4, 5));

// Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log(saludar());


// 6. SCOPE Y CONTEXTOS

console.log("6. SCOPE Y CONTEXTOS");

// Ejercicio 6.1
let variableGlobal = "Soy global";

function probarScope() {
  let variableLocal = "Soy local";
  console.log("Dentro de la funcion, global:", variableGlobal);
  console.log("Dentro de la funcion, local:", variableLocal);
}

probarScope();

console.log("Fuera de la funcion, global:", variableGlobal);
// console.log(variableLocal); // Esto daría error
console.log("Fuera de la funcion no se puede acceder a variableLocal porque solo existe dentro de la funcion.");

// Ejercicio 6.2
let coche = {
  marca: "Renault",
  mostrarMarca: function () {
    console.log("La marca del coche es:", this.marca);
  }
};

coche.mostrarMarca();
console.log("En este caso, this representa el objeto coche.");


// 7. ARRAYS

console.log("7. ARRAYS");

// Ejercicio 7.1
let frutas = ["Manzana", "Banana"];
console.log("Array inicial:", frutas);

frutas.push("Naranja");
console.log("Despues de push:", frutas);

frutas.pop();
console.log("Despues de pop:", frutas);

// Ejercicio 7.2
let numeros = [1, 2, 3];

let multiplicadosPorDos = numeros.map(num => num * 2);
let mayoresAUno = numeros.filter(num => num > 1);

console.log("Array original:", numeros);
console.log("Con map x2:", multiplicadosPorDos);
console.log("Con filter > 1:", mayoresAUno);

// Ejercicio 7.3
frutas.forEach(function (fruta) {
  console.log("Fruta:", fruta);
});

let frutaEncontrada = frutas.find(fruta => fruta === "Banana");
let indiceManzana = frutas.findIndex(fruta => fruta === "Manzana");

console.log("Fruta encontrada:", frutaEncontrada);
console.log("Indice de Manzana:", indiceManzana);


// 8. OBJETOS Y CLASES

console.log("8. OBJETOS Y CLASES");

// Ejercicio 8.1
let libro = {
  titulo: "El Camino del artista",
  autor: "Julia Cameron",
  mostrarInfo: function () {
    console.log("Libro:", this.titulo, "-", this.autor);
  }
};

libro.mostrarInfo();

// Ejercicio 8.2
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return "Hola, soy " + this.nombre;
  }
}

let miAnimal = new Animal("Thor");
console.log(miAnimal.saludar());

// Ejercicio 8.3
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}

let miPerro = new Perro("Bruno", "Pug");
console.log(miPerro.saludar());
console.log("Raza del perro:", miPerro.raza);