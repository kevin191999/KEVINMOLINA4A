export class Persona {
  public nombre: string;
  public apellido: string;
  public identificacion: string;
  public estadoCivil: string;

  // Constructor
  constructor(nombre: string, apellido: string, identificacion: string, estadoCivil: string) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.identificacion = identificacion;
    this.estadoCivil = estadoCivil;
  }

  // Método para cambiar el estado civil
  public cambiarEstadoCivil(nuevoEstadoCivil: string): void {
    this.estadoCivil = nuevoEstadoCivil;
    console.log(`El estado civil de ${this.nombre} ${this.apellido} ha cambiado a: ${this.estadoCivil}`);
  }

  // Método para imprimir la información
  public imprimirInfo(): void {
    console.log(
      `Persona -> Nombre: ${this.nombre} ${this.apellido}, ID: ${this.identificacion}, Estado civil: ${this.estadoCivil}`
    );
  }
}
