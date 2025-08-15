class Animal{
    constructor(nombre,peso,edad){
        this.nombre = nombre;
        this.peso = peso;
        this.edad = edad;
    }
    informacion(){
        return`${this.nombre} ${this.peso} KG ${this.edad} Años`;
    }
}

class Perro extends Animal {
    constructor (nombre,peso,edad,raza){
        super(nombre,peso,edad);
        this.raza = raza;
    }
    informacion() {
    return `Perro ${this.nombre} ${this.peso} KG ${this.edad} Años ${this.raza}`;
  }
    
}

class Gato extends Animal {
    constructor (nombre,peso,edad,sexo){
        super(nombre,peso,edad);
        this.sexo = sexo;
    }
    informacion() {
    return`Gato ${this.nombre} ${this.peso} KG ${this.edad} Años ${this.sexo}`;
  }
    
}

class Conejo extends Animal {
    constructor (nombre,peso,edad,color){
        super(nombre,peso,edad);
        this.color = color;
    }
informacion() {
return `Conejo ${this.nombre} ${this.peso} KG ${this.edad} Años ${this.color}`;
  }
    
}

let perro1 = new Perro("lucas",10,5,"doberman");
let perro2 = new Perro("luna",5,4,"chiguagua");
let perro3 = new Perro("Estrella",15,10,"Bulldoxer");

let gato1 = new Gato("copito",5,4,"M");
let gato2 = new Gato("Grecia",6,7,"H");
let gato3 = new Gato("Cielo",2,1,"M");

let conejo1 = new Conejo("pancracio",2,2,"blanco");
let conejo2 = new Conejo("roberto",2,3,"Azul");
let conejo3 = new Conejo("lautaro",4,6,"Negro");

let listaAnimales = [perro1,perro2,perro3,gato1,gato2,gato3,conejo1,conejo2,conejo3];


function mostrarInformacion(){
    const listaElemento = document.getElementById("miLista");
    for (let i of listaAnimales){
        const li = document.createElement('li');
        li.innerText = i.informacion();
        listaElemento.appendChild(li);
    }
}