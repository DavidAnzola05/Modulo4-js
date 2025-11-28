class Usuario {
    constructor(nombre, email, edad) {
        this.nombre = nombre;
        this.email = email;
        this.edad = edad;
    }

    presentarse() {
        return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
    }

    esMayorDeEdad() {
        return this.edad >= 18;
    }

    actualizarEmail(nuevo) {
        this.email = nuevo;
    }
}

// Crear 3 usuarios
const u1 = new Usuario("Ana", "ana@mail.com", 22);
const u2 = new Usuario("Pedro", "pedro@mail.com", 17);
const u3 = new Usuario("Laura", "laura@mail.com", 30);

const usuarios = [u1, u2, u3];

usuarios.forEach(u => {
    console.log(u.presentarse());
    console.log("Mayor de edad:", u.esMayorDeEdad());
});
