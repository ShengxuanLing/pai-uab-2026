// Exercicis de funcions - tema 06

// 1. Funcio simple que suma dos numeros
function suma(a, b) {
  return a + b;
}
console.log("2 + 3 =", suma(2, 3));

// 2. Funcio que diu si un numero es parell
function esParell(n) {
  if (n % 2 == 0) {
    return true;
  } else {
    return false;
  }
}
console.log("4 es parell?", esParell(4));

// 3. Funcio amb valor per defecte
function saludar(nom) {
  if (nom == undefined) {
    nom = "desconegut";
  }
  return "Hola " + nom;
}
console.log(saludar("Shengxuan"));
console.log(saludar());

// 4. Provar el que passa si canviem l'ordre (hoisting)
console.log(" Quadrat de 5:", quadrat(5));
function quadrat(x) {
  return x * x;
}

// 5. una funcio dins d'una altra
function exterior() {
  var missatge = "des de dins";
  function interior() {
    console.log(missatge);
  }
  interior();
}
exterior();
