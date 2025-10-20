import { Persona } from "./persona.js";

export class Estudiante extends Persona {
  public curso: string;
  public matricula: string;

  constructor(
    nombre: string,
    apellido: string,
    identificacion: string,
    estadoCivil: string,
    curso: string,
    matricula: string
  ) {
    super(nombre, apellido, identificacion, estadoCivil);
    this.curso = curso;
    this.matricula = matricula;
  }

  public matricularEnNuevoCurso(nuevoCurso: string): void {
    this.curso = nuevoCurso;
    console.log(`${this.nombre} ${this.apellido} ha sido matriculado en el curso: ${this.curso}`);
  }
}
