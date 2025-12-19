class Alumno {
  constructor(nombre, edad, carrera) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
  }
  mostrarInfo() {
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}.`);
  }
}

const alumno1 = new Alumno("Darwin", 30, "Desarrollador FullStack Js");

alumno1.mostrarInfo();


class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes;
    this.discos = discos;
  }
  mostrarInfo() {
    console.log(`Banda: ${this.nombre}, Género: ${this.genero}, Integrantes: ${this.integrantes}`);
  }
  listarDiscos() {
    console.log("Discos:", this.discos.join(", "));
  }
}

const bandaPrincipal = new BandaMusical("Deftones", "Nu Metal", 5, 
  [
  '1995: Adrenaline',
  '1997: Around the fur',
  '2000: White Pony',
  '2003: Deftones',
  '2006: Saturday Night Wrist',
  '2010: Diamond Eyes',
  '2012: Koi No Yokan',
  '2016: Gore',
  '2020: Ohms',
  '2025: Private Music'
  ] 
);

bandaPrincipal.mostrarInfo();
bandaPrincipal.listarDiscos();

class Perro {
  constructor(nombre, raza, edad){
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
  }
  mostrarInfo(){
    console.log(`Nombre: ${this.nombre}, Raza: ${this.raza}, Edad: ${this.edad}`);
  }
  ladrar(){
    console.log("!Guau guau¡");
  }
}
const perro1 = new Perro("Scooby Doo", "Gran Danés", 5);

perro1.mostrarInfo();
perro1.ladrar()
