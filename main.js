const inscripcion = []
const productos = []
const carrito = []
let lista = true


function formularioInscripcion (nombreInsc, apellidoInsc, edadInsc) {
    const persona = {
        nombre: nombreInsc,
        apellido: apellidoInsc,
        edad: edadInsc
    }

    inscripcion.push(persona)
}

function comprarPeliculas () {
    const menu2 = "Estas son las peliculas que tenemos en nuestra videoclub: \n 1 - El padrino \n 2 - Kill Bill \n 3- La LLamada"
    
    const precioElPadrino = 1500
    const precioKillBill = 1750
    const precioLaLlamada = 1200

    opciones2 = Number(prompt(menu2))

    if (opciones2 === 1) {
        let cantidad = Number(prompt("¿Qué cantidad desea comprar?"))
        let multi = cantidad * precioElPadrino
        let compra = {
            productoAux: "El padrino",
            cantidadAux: cantidad,
            totalAux: multi
        }

        productos.push(compra)

    } else if (opciones2 === 2) {
        let cantidad = Number(prompt("¿Qué cantidad desea comprar?"))
        let multi = cantidad * precioKillBill
        let compra = {
            productoAux: "Kill Bill",
            cantidadAux: cantidad,
            totalAux: multi
        }

        productos.push(compra)

    } else if (opciones2 === 3) {
        let cantidad = Number(prompt("¿Qué cantidad desea comprar?"))
        let multi = cantidad * precioLaLlamada
        let compra = {
            productoAux: "La llamada",
            cantidadAux: cantidad,
            totalAux: multi
        }

        productos.push(compra)
    } else {
        alert("Opción Invalida")
        return
    }   
        
    
}

const verElCarrito = () => {
    let mensaje = "Tu carrito tiene estos productos:\n"
    let totalCarrito = 0

    for (let i = 0; i < productos.length; i++) {
        totalCarrito += productos[i].totalAux;
        mensaje += `- ${productos[i].cantidadAux} x ${productos[i].productoAux} = $${productos[i].totalAux}\n`;
    }
    mensaje += `\n Total a pagar: $${totalCarrito}`;
    alert(mensaje)
}



const menu = "Bienvenidxs a El videoclub de Eddie \n ¿Qué desea hacer? \n 1 - Inscripcion a la web \n 2 - Comprar peliculas \n 3 - Ver carrito \n 4 - Salir"



while(lista) {
    opciones = Number(prompt(menu))

    switch (opciones) {
        case 1:
            let nomIn = prompt("¿Cuál es tu nombre?")
            let apeIn = prompt("¿Cuál es tu apellido?")
            let edaIn = Number(prompt("¿Cuál es tu edad?"))
            formularioInscripcion(nomIn, apeIn,edaIn)
            break;
        case 2:
            comprarPeliculas()
            break;
        case 3:
            verElCarrito()
            break;
        case 4:
            lista = false
            break;    
        default:
            alert("Ingresaste una opción incorretca, vuelve a intentarlo!")
            break;
    }
}