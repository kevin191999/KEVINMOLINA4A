import { Empleado } from "./empleado.js";

export class Profesor extends Empleado {
  public departamento: string;

  constructor(
    departamento: string,
    nombre: string,
    apellido: string,
    identificacion: string,
    estadoCivil: string,
    anioIncorporacion: number,
    numeroDespacho: number
  ) {
    super(nombre, apellido, identificacion, estadoCivil, anioIncorporacion, numeroDespacho);
    this.departamento = departamento;
  }

  public cambiarDepartamento(nuevoDepartamento: string): void {
    this.departamento = nuevoDepartamento;
    console.log(`${this.nombre} ${this.apellido} ahora pertenece al departamento de ${this.departamento}.`);
  }
}
