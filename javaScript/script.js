let ataque_jugador
let ataque_enemigo
let vidas_jugador = 3
let vidas_enemigo = 3
let juego_terminado = false

function iniciar_juego() {
    let section_seleccionar_ataque = document.getElementById("selec_ataque")
    section_seleccionar_ataque.style.display = "none"

    let section_reiniciar = document.getElementById("reiniciar")
    section_reiniciar.style.display = "none"

    let boton_mascota_jugador = document.getElementById("boton_mascota")
    boton_mascota_jugador.addEventListener("click", seleccionar_mascota_jugador)

    let boton_fuego = document.getElementById("boton_fuego")
    boton_fuego.addEventListener("click", ataque_fuego)
    let boton_agua = document.getElementById("boton_agua")
    boton_agua.addEventListener("click", ataque_agua)
    let boton_tierra = document.getElementById("boton_tierra")
    boton_tierra.addEventListener("click", ataque_tierra)

    let boton_reiniciar = document.getElementById("boton_reiniciar")
    boton_reiniciar.addEventListener("click", reiniciar)
}

function seleccionar_mascota_jugador() {
    let span_mascota_jugador = document.getElementById("mascota_jugador")

    let section_seleccionar_mascota = document.getElementById("selec_mascota")
    section_seleccionar_mascota.style.display = "none"

    let section_seleccionar_ataque = document.getElementById("selec_ataque")
    section_seleccionar_ataque.style.display = "block"

    let input_squirtle = document.getElementById("Squirtle")
    let input_Charmander = document.getElementById("Charmander")
    let input_sandshrew = document.getElementById("Sandshrew")
    let input_butterfree = document.getElementById("Butterfree")
    let input_quagsire = document.getElementById("Quagsire")
    let input_charizard = document.getElementById("Charizard")

    if(input_squirtle.checked) {
        span_mascota_jugador.innerHTML = "Squirtle"
    } else if(input_Charmander.checked) {
        span_mascota_jugador.innerHTML = "Charmander"
    } else if(input_sandshrew.checked) {
        span_mascota_jugador.innerHTML = "Sandshrew"
    } else if(input_butterfree.checked) {
        span_mascota_jugador.innerHTML = "Butterfree"
    } else if(input_quagsire.checked) {
        span_mascota_jugador.innerHTML = "Quagsire"
    } else if(input_charizard.checked) {
        span_mascota_jugador.innerHTML = "Charizard"
    } else {
        alert("Selecciona una mascota")
    }

    seleccionar_mascota_enemigo()
}

function seleccionar_mascota_enemigo() {
    let mascota_aleatoria = aleatorio(1,6)
    let span_mascota_enemigo = document.getElementById("mascota_enemigo")

    if(mascota_aleatoria == 1){
        span_mascota_enemigo.innerHTML = "Squirtle"
    } else if(mascota_aleatoria == 2){
        span_mascota_enemigo.innerHTML = "Charmander"
    } else if(mascota_aleatoria == 3){
        span_mascota_enemigo.innerHTML = "Sandshrew"
    } else if(mascota_aleatoria == 4){
        span_mascota_enemigo.innerHTML = "Butterfree"
    } else if(mascota_aleatoria == 5){
        span_mascota_enemigo.innerHTML = "Quagsire"
    } else if(mascota_aleatoria == 6){
        span_mascota_enemigo.innerHTML = "Charizard"
    }
}

function ataque_fuego() {
    ataque_jugador = "FUEGO"
    ataque_aleatorio_enemigo()
}

function ataque_agua() {
    ataque_jugador = "AGUA"
    ataque_aleatorio_enemigo()
}

function ataque_tierra() {
    ataque_jugador = "TIERRA"
    ataque_aleatorio_enemigo()
}

function ataque_aleatorio_enemigo() {
    let ataque_aleatorio = aleatorio(1,3)

    if(ataque_aleatorio == 1){
        ataque_enemigo = "FUEGO"
    } else if(ataque_aleatorio == 2){
        ataque_enemigo = "AGUA"
    } else {
        ataque_enemigo = "TIERRA"
    }

    combate()
}

function combate(){

    let span_vidas_jugador = document.getElementById("vidas_jugador")
    let span_vidas_enemigo = document.getElementById("vidas_enemigo")

    if(ataque_jugador == ataque_enemigo){
        crear_mensaje("Empate ")
    } else if(ataque_jugador== "FUEGO" && ataque_enemigo== "TIERRA"){
        crear_mensaje("Ganaste ")
        vidas_enemigo--
        span_vidas_enemigo.innerHTML = vidas_enemigo

    } else if(ataque_jugador== "AGUA" && ataque_enemigo== "FUEGO"){
        crear_mensaje("Ganaste ")
        vidas_enemigo--
        span_vidas_enemigo.innerHTML = vidas_enemigo

    } else if(ataque_jugador== "TIERRA" && ataque_enemigo== "AGUA"){
        crear_mensaje("Ganaste ")
        vidas_enemigo--
        span_vidas_enemigo.innerHTML = vidas_enemigo

    } else{
        crear_mensaje("Perdiste ")
        vidas_jugador--
        span_vidas_jugador.innerHTML = vidas_jugador
    }

    if (juego_terminado) return

    revisar_vidas()
}

function revisar_vidas(){
    if(vidas_jugador <= 0){
        crear_mensaje_final("Perdiste el juego")
    } else if(vidas_enemigo <= 0){
        crear_mensaje_final("Ganaste el juego")
    }
}

function crear_mensaje(resultado){
        let section_mensajes = document.getElementById("mensajes")

        let parrafo = document.createElement("p")
        parrafo.innerHTML = "Tu mascota atacó con " + ataque_jugador + ", la mascota del enemigo atacó con " + ataque_enemigo + " - " + resultado

        section_mensajes.appendChild(parrafo)
}

function crear_mensaje_final(resultado_final){
        let section_mensajes = document.getElementById("mensajes")

        let parrafo = document.createElement("p")
        parrafo.innerHTML = resultado_final

        section_mensajes.appendChild(parrafo)

        let section_reiniciar = document.getElementById("reiniciar")
        section_reiniciar.style.display = "block"

        let boton_fuego = document.getElementById("boton_fuego")
    boton_fuego.disabled = true
    let boton_agua = document.getElementById("boton_agua")
    boton_agua.disabled = true
    let boton_tierra = document.getElementById("boton_tierra")
    boton_tierra.disabled = true
    let boton_reiniciar = document.getElementById("boton_reiniciar")
    boton_reiniciar.addEventListener("click", reiniciar)

    juego_terminado = true
}

function reiniciar(){
    location.reload()
}

function aleatorio(min,max){
    return Math.floor(Math.random()*(max-min+1) +min)
}

window.addEventListener("DOMContentLoaded", iniciar_juego)

