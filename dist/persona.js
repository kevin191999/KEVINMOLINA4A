export class Persona {
    // Constructor
    constructor(nombre, apellido, identificacion, estadoCivil) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.identificacion = identificacion;
        this.estadoCivil = estadoCivil;
    }
    // Método para cambiar el estado civil
    cambiarEstadoCivil(nuevoEstadoCivil) {
        this.estadoCivil = nuevoEstadoCivil;
        console.log(`El estado civil de ${this.nombre} ${this.apellido} ha cambiado a: ${this.estadoCivil}`);
    }
    // Método para imprimir la información
    imprimirInfo() {
        console.log(`Persona -> Nombre: ${this.nombre} ${this.apellido}, ID: ${this.identificacion}, Estado civil: ${this.estadoCivil}`);
    }
}
