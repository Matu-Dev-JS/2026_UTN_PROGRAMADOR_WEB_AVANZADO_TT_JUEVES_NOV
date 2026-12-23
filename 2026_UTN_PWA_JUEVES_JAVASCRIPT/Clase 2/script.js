
//Busco el boton por ID
const btn_click = document.getElementById('btn-click')


function alertar (evento){
    console.log(evento.target)
    alert("Hola desde un boton")
}


/* 
btn_click.onclick = alertar
 */
btn_click.addEventListener(
    'click',
    alertar
)

/* 
Por defecto el evento submit recarga la pagina 
Si getElementById no encuentra el elemento del html buscado, devuelve un null

TODA funcion asociada a un evento recibe como parametro por el mismo navegador al evento en si
El parametro evento es un objeto con datos de como fue el evento

evento.preventDefault() es un metodo que permite prevenir el comportamiento por defecto de un evento

evento.target te trae al elemento (DEL HTML) que disparo el evento
*/

const form_login = document.getElementById('form-inicio-sesion')
const resultado_div = document.getElementById('resultado')


function handleSubmitLoginForm (evento){
    
    evento.preventDefault()

    const form = evento.target
    const datos = {
        nombre: form.nombre2.value,
        contrasenia: form.contrasenia2.value
    }

    resultado_div.innerHTML = `
        <div>Nombre: <b>${datos.nombre}</b></div>
        <div>Contraseña: <b>${datos.contrasenia}</b></div>
    `
}

form_login.addEventListener(
    'submit',
    handleSubmitLoginForm
)

const persona_default ={
    nombre: 'desconocido',
    contrasenia: 'desconocido'
} 

 resultado_div.innerHTML = `
    <div>Nombre: <b>${persona_default.nombre}</b></div>
    <div>Contraseña: <b>${persona_default.contrasenia}</b></div>
`