import { Empleado } from "./empleado.js";
export class PersonalServicio extends Empleado {
    constructor(seccion, nombre, apellido, identificacion, estadoCivil, anioIncorporacion, numeroDespacho) {
        super(nombre, apellido, identificacion, estadoCivil, anioIncorporacion, numeroDespacho);
        this.seccion = seccion;
    }
    trasladarSeccion(nuevaSeccion) {
        this.seccion = nuevaSeccion;
        console.log(`${this.nombre} ${this.apellido} ha sido trasladado a la sección ${this.seccion}.`);
    }
}
