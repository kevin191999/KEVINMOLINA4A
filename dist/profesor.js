import { Empleado } from "./empleado.js";
export class Profesor extends Empleado {
    constructor(departamento, nombre, apellido, identificacion, estadoCivil, anioIncorporacion, numeroDespacho) {
        super(nombre, apellido, identificacion, estadoCivil, anioIncorporacion, numeroDespacho);
        this.departamento = departamento;
    }
    cambiarDepartamento(nuevoDepartamento) {
        this.departamento = nuevoDepartamento;
        console.log(`${this.nombre} ${this.apellido} ahora pertenece al departamento de ${this.departamento}.`);
    }
}
