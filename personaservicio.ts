import { Empleado } from "./empleado.js";

export class PersonalServicio extends Empleado {
  public seccion: string;

  constructor(
    seccion: string,
    nombre: string,
    apellido: string,
    identificacion: string,
    estadoCivil: string,
    anioIncorporacion: number,
    numeroDespacho: number
  ) {
    super(nombre, apellido, identificacion, estadoCivil, anioIncorporacion, numeroDespacho);
    this.seccion = seccion;
  }

  public trasladarSeccion(nuevaSeccion: string): void {
    this.seccion = nuevaSeccion;
    console.log(`${this.nombre} ${this.apellido} ha sido trasladado a la sección ${this.seccion}.`);
  }
}
