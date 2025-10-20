import { Persona } from "./persona.js";
import { Empleado } from "./empleado.js";
import { Estudiante } from "./estudiante.js";
import { Profesor } from "./profesor.js";
import { PersonalServicio } from "./personaservicio.js";

// Persona
const p1 = new Persona("Kevin", "Molina", "1350265045", "Soltero");
p1.imprimirInfo();
p1.cambiarEstadoCivil("Casado");

// Estudiante
const e1 = new Estudiante("Luis", "Cedeño", "1359874562", "Soltero", "Tercer Nivel", "2025A");
e1.imprimirInfo();
e1.matricularEnNuevoCurso("Cuarto Nivel");

// Empleado
const emp1 = new Empleado("Carlos", "Zamora", "0987654321", "Casado", 2020, 102);
emp1.imprimirInfo();
emp1.reasignarDespacho(205);

// Profesor
const prof1 = new Profesor("Lenguajes", "Andrea", "López", "1205487965", "Soltera", 2018, 201);
prof1.imprimirInfo();
prof1.cambiarDepartamento("Arquitectura");

// Personal de Servicio
const ps1 = new PersonalServicio("Biblioteca", "Marta", "Vera", "1102987456", "Casada", 2015, 305);
ps1.imprimirInfo();
ps1.trasladarSeccion("Decanato");
