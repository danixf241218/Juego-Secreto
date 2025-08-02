let numeroSecreto = 0;
let intentos = 0; //por que al menos una vez va tener que hacerlo para adivinar el numero
let listaNumerosSorteados = []; // esto para que los numeros que ya fueron sorteados no vuelvan a salir
let numeroMaximo = 10;


function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${intentos ==1 ? 'vez':'veces'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        } else {
            asignarTextoElemento('p', 'El numero secreto es mayor');
        }

        intentos++; // se coloca cada vez que la persona no acierte
        limpiaCaja();
    }
   
    return;

}


// en esta funcion vamos a obtener el elemento, usamos el querysector pero por id, es decir el id de nuestro input
function limpiaCaja(){
    document.querySelector('#valorUsuario').value = '';
    //let valorDeCaja = document.querySelector('#valorUsuario');
    //valorDeCaja.value = '';

}


function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //si ya se sortearon todos los numeros mostrar un msje en pantalla y cerrar el juego
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    } else {
        
/* si el numero generado esta incluido en la lista hacemos una operacion o de lo contrario no
 Hay que verificar si el numero generado esta en la lista de numeros que ya se sortearon con el metodo includes()
 que lee toda la lista verifica el numero y devuelve un true or false.
 en el bloque if(){} si el numero ya existe en la lista se llama a la misma funcion generarNumeroSecreto() 
 para generar un nuevo numero.

 en el else{} si el numero no existe en la lista se agrega el numero a la lista usando metodo push y se retorna
 el numero generado

 esto genera problema de recursividad por que la funcion llega a un punto que no sabe que hacer por que ya genero 
 todos los numeros del 1 al 10
*/
    
        if (listaNumerosSorteados.includes(numeroGenerado)){
            // aqui es si el numero ya existe en la lista
            return generarNumeroSecreto();
        } else {
            //aqui es cuando el numero generado no existe en la lista
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesDeInicio(){
    asignarTextoElemento('h1','Juego del numero secreto');
    asignarTextoElemento('p', `ingresa un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

/* el objetivo de esta funcion es reiniciar el juego asi que debemos:
limpiar la caja (ya teniamos la funcion creada) limpiaCaja()
indicar mensaje de intervalo de numeros, eso con la nueva funcion mensajesDeInicio();
generar el numero aleatorio 
deshabilitar el boton de nuevo juego
inicializar el numero de intentos
*/

function reiniciarJuego(){
    limpiaCaja();
    condicionesDeInicio();
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    //document.getElementById('reiniciar').setAttribute('disabled','true');
}

condicionesDeInicio();