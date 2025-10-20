import { Persona } from "./persona.js";
export class Empleado extends Persona {
    constructor(nombre, apellido, identificacion, estadoCivil, anioIncorporacion, numeroDespacho) {
        super(nombre, apellido, identificacion, estadoCivil);
        this.anioIncorporacion = anioIncorporacion;
        this.numeroDespacho = numeroDespacho;
    }
    reasignarDespacho(nuevoDespacho) {
        this.numeroDespacho = nuevoDespacho;
        console.log(`${this.nombre} ${this.apellido} ha sido reasignado al despacho número ${this.numeroDespacho}.`);
    }
}
