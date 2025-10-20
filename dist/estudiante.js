import { Persona } from "./persona.js";
export class Estudiante extends Persona {
    constructor(nombre, apellido, identificacion, estadoCivil, curso, matricula) {
        super(nombre, apellido, identificacion, estadoCivil);
        this.curso = curso;
        this.matricula = matricula;
    }
    matricularEnNuevoCurso(nuevoCurso) {
        this.curso = nuevoCurso;
        console.log(`${this.nombre} ${this.apellido} ha sido matriculado en el curso: ${this.curso}`);
    }
}
