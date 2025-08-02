function mostrarHola() {
  console.log("¡Hola, mundo!");
}

mostrarHola();


function nombrePar(nombre){
    console.log(`Hola, ${nombre}`);
}

nombrePar("Daniel");



function numeroDoble(numero){
    return 2*numero;
}

let resultDoble = numeroDoble(4)
numeroDoble(4);
console.log(resultDoble);


function promedioTresNumeros(num1, num2, num3){
    suma = num1+num2+num3;
    return suma*3;
}

let promedio = promedioTresNumeros(34,67,90);
console.log(promedio);

function numMayor(numero1,numero2){
    return numero1 > numero2 ? numero1:numero2;
}

let numeroMayor = numMayor(3,6);
console.log(numeroMayor);

function cuadrado(numero) {
  return numero * numero;
}

let resultado = cuadrado(2);
console.log(resultado);


//calculando el IMC
function imc(peso, altura){
    let indiceMasaCorporal = peso/(altura*altura);
    return indiceMasaCorporal;
}
let resultadoImc = imc(82,1.77);
console.log(resultadoImc);


//funcion que calcula el valor del factorial de un numero

function factorNumero(numero){
  if (numero === 0 || numero === 1) {
    return 1; // caso base
} else {
 let calculoFactorial = numero * factorNumero(numero-1);
  return calculoFactorial
}
}
let resultadoFactorial = factorNumero(5);
console.log(resultadoFactorial);


//funcion que convierte dolares en reales

function conversionMoneda(dolar){
  let reales = dolar * 4.80;
  return reales;
}

let conversionAreales = conversionMoneda(10);
console.log(conversionAreales);

//funcion que muestra area y perimetro de sala rectangular 

function salaRectangular(alto,ancho){
  let area = alto * ancho;
  let perimetro = 2*alto + 2*ancho;
  console.log('El area de la sala es',area);
  console.log('El perimetro de la sala es',perimetro);
}

let valoresPar = salaRectangular(20, 34);

//funcion que muestra area y perimetro de sala circular

function salaCircular(radio){
  let areaCirculo = (Math.PI) * (radio * radio);
  let perimetroCirculo = 2*(Math.PI) * (radio);
  console.log('El perimetro de la sala circular es:', perimetroCirculo);
  console.log('El area de la sala circular es:', areaCirculo);
}

let valorRadio = salaCircular(5);

// tabla de multiplicar de un numero

function tablaDeMultiplicar(numa){
  let i = 0;
  while(i <= 10){
    let multiplicacion = numa * i; 
    console.log(multiplicacion);
    i++;
  }
}

let multiplicar = tablaDeMultiplicar(2);


// desafios de listas

//funcion para sortear libros, el sorteo se hara de mnera q todos los libros tengan la oportunidad de ser 
//sorteados almenos una vez y despues de eso comenzar de nuevo el sorteo
let listaDeLibrosSorteados = [];
let numeroMaximo = 10;
function sortearLibro(){
  let libroElegido = parseInt(Math.random()*numeroMaximo +1);
  let cantidadLibrosSorteados = listaDeLibrosSorteados.length;
  if (cantidadLibrosSorteados == numeroMaximo){
    listaDeLibrosSorteados = [];
  }
}


let lenguajesDeProgramacion = ["JavaScript","C","C++","Python"];
lenguajesDeProgramacion.push("Java", "Ruby", "GoLang");


