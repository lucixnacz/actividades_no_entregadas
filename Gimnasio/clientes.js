class Cliente {
    nombre
    documento
    telefono
    edad
    constructor(nombre, documento, telefono, edad) {
        this.nombre = nombre
        this.documento = documento
        this.telefono = telefono
        this.edad = edad
        this.rutinas = []
    }

    agregarRutina(rutina) {
        this.rutinas.push(rutina)
    }

    mostrarCliente() {
        console.log("Nombre: " + this.nombre+ "Documento: " + this.documento+ "Teléfono: " + this.telefono+ "Edad: " + this.edad)
        
}
}
export default Cliente