class Prestamo {
    fechaPrestamo
    fechaDevolucion

    constructor(usuario, fechaPrestamo, fechaDevolucion) {
        this.usuario = usuario
        this.fechaPrestamo = fechaPrestamo
        this.fechaDevolucion = fechaDevolucion
        this.libros = []
    }

    registrarLibro(libro) {
        this.libros.push(libro)
    }

    verLibros() {
        for (let i = 0; i < this.libros.length; i++) {
            console.log("Libro: " + this.libros[i].titulo +" Fecha préstamo: " + this.fechaPrestamo +" Fecha devolución: " + this.fechaDevolucion)
        }
    }
}

export default Prestamo