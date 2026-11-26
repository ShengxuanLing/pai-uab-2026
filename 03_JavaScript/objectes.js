// Exercicis d'objectes - tema 07

// 1. Crear un objecte amb literal
var persona = {
  nom: "Shengxuan",
  edat: 20,
  ciutat: "Barcelona"
};
console.log(persona.nom);
console.log(persona["edat"]);

// 2. Afegir una propietat nova
persona.curs = "PAI";
console.log(persona);

// 3. Canviar un valor
persona.edat = 21;
console.log("Nova edat:", persona.edat);

// 4. Funcio dins d'un objecte (metode)
var calculator = {
  a: 10,
  b: 5,
  suma: function () {
    return this.a + this.b;
  },
  resta: function () {
    return this.a - this.b;
  }
};
console.log("suma:", calculator.suma());
console.log("resta:", calculator.resta());

// 5. Recorrer les claus d'un objecte
for (var clau in persona) {
  console.log(clau + ":", persona[clau]);
}

// 6. Array d'objectes
var alumnes = [
  { nom: "Anna", nota: 8 },
  { nom: "Marc", nota: 6 },
  { nom: "Shengxuan", nota: 9 }
];
for (var i = 0; i < alumnes.length; i++) {
  console.log(alumnes[i].nom + " te un " + alumnes[i].nota);
}
