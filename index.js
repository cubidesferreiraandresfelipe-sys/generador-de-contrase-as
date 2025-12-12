const caracteres = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"];

let contraseña1 = document.getElementById("contraseña1-btn")
let contraseña2 = document.getElementById("contraseña2-btn")
let simbolosEleccion = document.getElementById("simbolos-btn")
let numerosEleccion = document.getElementById("numeros-btn")
let simbolos = true
let numeros = true

function cambiarSimbolos() {
    if (simbolos === true) {
        simbolos = false
        simbolosEleccion.textContent = "Símbolos: Desactivados"
    } else {
        simbolos = true
        simbolosEleccion.textContent = "Símbolos: Activados"
    }
}

function cambiarNumeros() {
    if (numeros === true) {
        numeros = false
        numerosEleccion.textContent = "Números: Desactivados"
    } else {
        numeros = true
        numerosEleccion.textContent = "Números: Activados"
    }
}

function generar() {
    if (numeros === true && simbolos === true) {
        contraseña1.textContent = ""
        contraseña2.textContent = ""
        for (i = 0; i < 15; i++) {
            let numeroRandom = Math.floor(Math.random() * caracteres.length)
            let caracterRandom = caracteres[numeroRandom]
            contraseña1.textContent += caracterRandom
            numeroRandom = Math.floor(Math.random() * caracteres.length)
            caracterRandom = caracteres[numeroRandom]
            contraseña2.textContent += caracteres[numeroRandom]
        }
    } else if (numeros === false && simbolos === true) {
        contraseña1.textContent = ""
        contraseña2.textContent = ""

        for (i = 0; i < 15; i++) {
            let numeroRandom = Math.floor(Math.random() * caracteres.length)
            while (numeroRandom > 52 && numeroRandom < 62) {
                numeroRandom = Math.floor(Math.random() * caracteres.length)
            }
            let caracterRandom = caracteres[numeroRandom]
            contraseña1.textContent += caracterRandom

            numeroRandom = Math.floor(Math.random() * caracteres.length)
            while (numeroRandom > 52 && numeroRandom < 62) {
                numeroRandom = Math.floor(Math.random() * caracteres.length)
            }

            caracterRandom = caracteres[numeroRandom]
            contraseña2.textContent += caracterRandom
        }
    } else if (numeros === true && simbolos === false) {
        contraseña1.textContent = ""
        contraseña2.textContent = ""
        for (i = 0; i < 15; i++) {
            let numeroRandom = Math.floor(Math.random() * caracteres.length)
            while (numeroRandom > 61) {
                numeroRandom = Math.floor(Math.random() * caracteres.length)
            }
            let caracterRandom = caracteres[numeroRandom]
            contraseña1.textContent += caracterRandom

            numeroRandom = Math.floor(Math.random() * caracteres.length)
            while (numeroRandom > 61) {
                numeroRandom = Math.floor(Math.random() * caracteres.length)
            }
            caracterRandom = caracteres[numeroRandom]
            contraseña2.textContent += caracterRandom

        }
    } else {
        contraseña1.textContent = ""
        contraseña2.textContent = ""
        for (i = 0; i < 15; i++) {
            let numeroRandom = Math.floor(Math.random() * caracteres.length)
            while (numeroRandom > 52) {
                numeroRandom = Math.floor(Math.random() * caracteres.length)
            }

            let caracterRandom = caracteres[numeroRandom]
            contraseña1.textContent += caracterRandom

            numeroRandom = Math.floor(Math.random() * caracteres.length)
            while (numeroRandom > 52) {
                numeroRandom = Math.floor(Math.random() * caracteres.length)
            }

            caracterRandom = caracteres[numeroRandom]
            contraseña2.textContent += caracterRandom
        }
    }
}