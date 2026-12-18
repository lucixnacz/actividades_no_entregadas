import Libros from "./Libros.js"
import Prestamo from "./prestamo.js"
import Usuarios from "./usuarios.js"

let quijote = new Libros( "El Quijote","Miguel de Cervantes","Novela",1605)

let maria = new Libros( "La María", "Jorge Isaacs","Romance",1867)

let principito = new Libros("El Principito","Antoine de Saint-Exupéry","Fantasía",1943)

quijote.verLibro()
maria.verLibro()
principito.verLibro()

let alexa = new Usuarios("Alexandra Muñoz","111","123456789")

let juan = new Usuarios("Juan Pérez","222","987654321")

alexa.verInfo()
juan.verInfo()

let  prestamoAlexa = new Prestamo(alexa,"02/10/2026","05/10/2026")

let prestamoJuan = new Prestamo(juan,"03/10/2026","07/10/2026")

prestamoAlexa.registrarLibro(quijote)
prestamoAlexa.registrarLibro(maria)

prestamoJuan.registrarLibro(principito)

console.log("Libros prestados a Alexandra:")
prestamoAlexa.verLibros()

console.log("Libros prestados a Juan:")
prestamoJuan.verLibros()