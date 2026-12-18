// Exercici 6.2: mostra els valors dels formularis a la consola

// a) Formulari i: continguts dels dos camps
function executarF1() {
    var form = document.getElementById("form1");
    console.log("Nom: " + form.nom.value);
    console.log("Cognom: " + form.cognom.value);
}

// b) Formulari ii: valor del radiobutton seleccionat (són excloents)
function executarF2() {
    var opcions = document.getElementsByName("resposta2");
    for (var i = 0; i < opcions.length; i++) {
        if (opcions[i].checked) {
            console.log("Formulari ii: " + opcions[i].value);
        }
    }
}

// c) Formulari iii: valors dels checkboxes seleccionats
function executarF3() {
    var opcions = document.getElementsByName("resposta3");
    for (var i = 0; i < opcions.length; i++) {
        if (opcions[i].checked) {
            console.log("Formulari iii: " + opcions[i].value);
        }
    }
}

// d) Formulari iv: valor del tercer element de la llista desplegable
function executarF4() {
    var llista = document.getElementById("llista4");
    console.log("Tercer element de la llista: " + llista.options[2].value);
}
