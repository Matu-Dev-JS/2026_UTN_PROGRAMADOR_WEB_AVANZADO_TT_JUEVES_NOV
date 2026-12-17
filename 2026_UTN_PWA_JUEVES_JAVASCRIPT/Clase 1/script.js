/* Funcion nativa para imprimir en consola */
//console.log('Hola mundo')

//Funcion nativa para imprimir en HTML
//document.write('hola mundo')

//Tipos de datos
//- Primitivos
    /* 
    string -> Se usa '', "", ``
    number -> Se usa el numero, puede tener decimales que se expresan con el .
        EJ: 3.14 -17 1 0
        NaN -> ocurre cuando un dato se intenta transformar a numero y no tiene un valor numerico, en ese caso se devuelve un NaN (Not a Number)
    boolean -> Se usa para representar los verdaderos / falsos (true false)
    null -> Se usa para representar nulidad
    undefined -> JS lo usa para representar que cierto valor no fue definido

    Reglas de los NaN:
        Cualquier operacion sobre un NaN da como resultado NaN (A excepcion de la concatenacion, en ese caso NaN se trasnformaria en "NaN")
        NaN es un valor INCOMPARABLE, es decir que si intentas comparar igualdad con NaN siempre vas a obtener un false (Incluso consigo mismo)
    */

//Operadores aritmeticos:
console.log(NaN + '1')

/* 
+: Concatenacion: La concatenacion ocurre cuando uno de los dos valores es un string

+: Suma: La suma ocurre cuando ninguno de los dos numeros es string
-: Resta
/: Division
*: Multiplicacion
*/

//Comparadores
/* 
Sirven para comprar datos
==: Igualdad EJ 1 == 1 = true | 1 == true = true
===: Estricta igualdad EJ 1 === 1 = true | 1 === true = false
!=: Diferencia
!==: Estricta diferencia
>: Mayor
<: Menor
>=: Mayor igual
<=: Menor igual
*/


//Operadores logicos

/* 
!: NOT Nego sentencias (devuelve el booleano opuesto)
&&: AND Selecciona al primer valor si es falsy y sino el segundo
||: OR Selecciona al segundo valor si el primero es falsy y si no el primero
*/

/* 
Falsy y truthy (Verdaderos o falsos)
Falsy = 
    Cualquier valor que al transformarlo en boolean da false es falsy
    NaN, 0, null, undefined, '', false

truthy = !falsy Todos los valores que no sean falsy
*/

/* 
Variables
*/

let nombre = 'pepe'
nombre = 'pedrito'
const PI = 3.14
//PI = 4

if(nombre == 'jose'){
    console.log("Sos Jose")
}
else if(nombre == 'pedrito'){
    console.log("Sos pedrito!")
}
else if (nombre == 'josesito'){
    console.log("Hola Josesito!!!")
}
else {
    console.log("No sos jose")
}



//- Objetos
    /* 
    objetos -> Sirven para describir una entidad
    arrays -> Sirven para listar datos
    */

/* 
Los objetos son tablas de clave valor, donde una propiedad tendra un nombre (la clave) y se le asociara un valor 
*/
let persona = {
    nombre: 'pepe',
    edad: 50,
    id: 1
}
persona.edad = 45

console.log(persona.edad)


/* ARRAYS */
/* Sirven para enlistar datos, ya sea una lista de nombres, de ids, de objetos */
/* 
La lista resultante sera ordenada por indice empezando este en 0
Cada elemento de la lista tiene un nro de indice asociado
El array tambien guarda propiedad "lenght" osea su longitud, la longitud sirve para saber cuantos elementos hay en el array
*/
let nombres_preferidos = ['pepe', 'maria', 'jose', 'julieta']
console.log(nombres_preferidos[1])
console.log(nombres_preferidos.length)

/* 
Para poder interacturar con los arrays tenemos distintos metodos
*/

//.push sirve para agregar un elemento al final de la lista
nombres_preferidos.push('pepesito')

//.unshift sirve para agregar un elemento al principio de la lista
nombres_preferidos.unshift('pepesito')
console.log(nombres_preferidos)

//.pop para eliminar al final del array

//.shift para eliminar el principio del array

//funciones: Sirven para guardar acciones parametrizables

function calcularIva (precio){
    return precio * 0.21
}