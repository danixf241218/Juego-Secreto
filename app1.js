/*let titulo = document.querySelector('h1');  //usar el document object model DOM esto es el titulo
titulo.innerHTML = "El Numero Secreto";

// ahora le voy a decir que escoja un numero del 1 al 10

let parrafo = document.querySelector('p'); //querySelector() es selecciona el elemento, entre parentesis va el elemento
parrafo.innerHTML = "ingresa un numero del 1 al 100"


/*podemos automatizar lo anterior con una función, es decir hacerlo de forma mas general, por si 
queremos un nuevo elemento, un nuevo head o una nueva etiqueta de HTML, es decir esto se hace
para no tener codigo repetido. vamos a ello usando como paremtros elemnto  y texto
el elemento es el h1 y el texto es como nuestro titulo 

*/

let numeroSecreto = generarNumeroSecreto();

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

/* es decir aqui le pido valor al usuario y verifico si el valor es igual al numero secreto
el input se halla en el html y se le agrega un id para identificarlo. Podemos dentro de la funcion colocar 
let numeroUsuario = document.querySelector('input'); si no creamos el id
de lo contrario se deja como sigue:
console.log(numeroSecreto == numeroUsuario); esto genera un booleano, es decir true or false
 console.log(numeroSecreto === numeroUsuario); esto sigue siendo booleano pero ahora estos deben ser iguales
 rn valor y en tipo
*/
function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(typeof(numeroUsuario));
    console.log(numeroUsuario);
    console.log(numeroSecreto);
    console.log(numeroSecreto === numeroUsuario);
    return;
}

function limpiaCaja(){
    //document.querySelector('#valorUsuario').value = '';
    let valorDeCaja = document.querySelector('#valorUsuario');
    valorDeCaja.value = '';

}
function generarNumeroSecreto() {
    return Math.floor(Math.random()+10)+1;
}
// aqui llamamos a la funcion y le asignamos valores, la llamada de la funcion puede ir al iunicio o al final 

asignarTextoElemento('h1', 'El número secreto');
asignarTextoElemento('p', 'Ingresa un número del 1 al 100');

//vamos a crear una funcion para crear un numero aleatorio
// usar el return

