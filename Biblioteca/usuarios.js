class Usuarios {
    nombre
    documento
    telefono

    constructor(nombre, documento, telefono) {
        this.nombre = nombre
        this.documento = documento
        this.telefono = telefono
    }

    registrarNombre(nuevoNombre) {
        this.nombre = nuevoNombre
    }

    registrarDocumento(nuevoDocumento) {
        this.documento = nuevoDocumento
    }

    registrarTelefono(nuevoTelefono) {
        this.telefono = nuevoTelefono
    }

    verInfo() {
        console.log("Nombre: " + this.nombre +" Documento: " + this.documento +  "Teléfono: " + this.telefono)
    }
}

export default Usuarios