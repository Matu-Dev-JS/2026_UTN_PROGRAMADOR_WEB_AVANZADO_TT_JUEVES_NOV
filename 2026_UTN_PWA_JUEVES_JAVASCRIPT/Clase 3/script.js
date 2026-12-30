


//Rest
//Spread
//Asincronia


/* 
Javascript – Template Strings
• Javascript – Let && Const
• Javascript – Función Arrow
• Javascript – Deconstructor
• Javascript – Valores por defecto
• Javascript – Import && Export
• Javascript – Rest y Spread
• Javascript – Promises
• Javascript – Clases

*/

/* 
Template strings
Una forma de hacer strings mas comoda porque permite saltos de linea e interpolacion
*/

/* let persona = {
    nombre: 'pepe',
    edad: 40
}

let mensaje = `Hola mi nombre es ${persona.nombre} y mi edad es ${persona.edad}` */

//LET Y const
/* let nombre = 'pepe'
nombre = 'juan'

const PI = 3.14
const VERSION = '1.1.0' */

//Javascript – Función Arrow
//JS tiene 2 formas de definir funciones, normales y en flecha

//Normales
/* function sumar (a, b){
    return a + b
}
 */
//Arrow

/* const restar = (a, b) => {
    return a - b
}    */

/* 
Javascript – Deconstructor
*/

/* let persona = {
    nombre: 'pepe',
    edad: 40,
    apellido: 'suarez'
}

const apellido = persona.apellido
const {nombre, edad} = persona
let mensaje = `Hola mi nombre es ${nombre} y mi edad es ${edad}` */


/* 
• Javascript – Valores por defecto
*/

/* function calcularIva (precio = 0, porcentaje_iva = 21){
    return precio * (porcentaje_iva / 100)
}

console.log(calcularIva(100)) // 21

console.log(calcularIva(100, 27)) // 27 */

/* import nombre, {sumar, PI} from './math.js'

//Export e import
console.log(nombre) */


/* 
Rest y spread
*/

/* 
primitivos: strings, numbers, boolean, null, undefined
El dato se asigna por valor

objeto: arrays, objetos
El dato se asigna por referencia

*/
/* //primitivo
let nombre_1 = 'pepe'
//primitivo
let nombre_2 = nombre_1

nombre_1 = 'juan'

console.log(nombre_2) */

/* 
let nombres_1 = []

let nombres_2 = nombres_1

nombres_1.push('pepe')

console.log(nombres_2)

 */

/* let nombres_1 = []

let nombres_2 = [...nombres_1]

nombres_1.push('pepe')

console.log(nombres_1)
console.log(nombres_2)
 */


/* 
Promises
Son un objeto que nos permite manejar la asincronia
Tienen un estado interno que puede ser
    pending: Resolviendose
    rejected: Rechazada
    resolved: resuelto
*/

//fetch

/* console.log("hola")

console.log("adios") */


/* 
traer productos
traer datos de el usuario
traer el carrito
*/