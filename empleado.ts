import { Persona } from "./persona.js";

export class Empleado extends Persona {
  public anioIncorporacion: number;
  public numeroDespacho: number;

  constructor(
    nombre: string,
    apellido: string,
    identificacion: string,
    estadoCivil: string,
    anioIncorporacion: number,
    numeroDespacho: number
  ) {
    super(nombre, apellido, identificacion, estadoCivil);
    this.anioIncorporacion = anioIncorporacion;
    this.numeroDespacho = numeroDespacho;
  }

  public reasignarDespacho(nuevoDespacho: number): void {
    this.numeroDespacho = nuevoDespacho;
    console.log(`${this.nombre} ${this.apellido} ha sido reasignado al despacho número ${this.numeroDespacho}.`);
  }
}
