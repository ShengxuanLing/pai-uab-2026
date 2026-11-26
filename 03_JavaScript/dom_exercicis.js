// Exercicis de DOM - tema 08
// Per provar-ho obre exercicis_dom.html amb el navegador

// 1. Accedir per id i canviar el text
var titol = document.getElementById("titol");
titol.innerHTML = "Titol canviat amb JavaScript";

// 2. Canviar un estil CSS
var paragraf = document.getElementById("paragraf");
paragraf.style.color = "red";
paragraf.style.fontSize = "20px";

// 3. Accedir per nom de classe (retorna una llista)
var elements = document.getElementsByClassName("caixa");
for (var i = 0; i < elements.length; i++) {
  elements[i].style.border = "2px solid blue";
}

// 4. Accedir per etiqueta
var llista = document.getElementsByTagName("li");
console.log("Hi ha", llista.length, "elements de llista");

// 5. Crear un node nou i afegir-lo al cos
var nouParagraf = document.createElement("p");
nouParagraf.innerHTML = "Aquest paragraf l'he creat jo";
document.body.appendChild(nouParagraf);

// 6. Crear un element amb text i posar-lo dins d'un div
var div = document.getElementById("contenidor");
var boto = document.createElement("button");
boto.innerHTML = "Clica'm";
boto.onclick = function () {
  alert("Has clicat el boto creat amb JS");
};
div.appendChild(boto);

// 7. Eliminar un element
var aEliminar = document.getElementById("eliminar");
if (aEliminar != null) {
  aEliminar.parentNode.removeChild(aEliminar);
}
