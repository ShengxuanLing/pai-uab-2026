// Exercici 6.3: validació del correu, missatge i bloqueig del botó

// a) En carregar la pàgina el focus va al tercer camp (el correu)
function inici() {
    document.getElementById("correu").focus();
}

function executarF1() {
    var form = document.getElementById("form1");
    var correu = document.getElementById("correu");
    var boto = document.getElementById("boto1");

    // b) Comprovem que el correu contingui '@'
    if (correu.value.indexOf("@") == -1) {
        alert("El correu no és vàlid");
        correu.value = "";
        correu.focus();
        return;
    }

    // Missatge a la consola (exercici 6.2 a)
    console.log("Nom: " + form.nom.value);
    console.log("Cognom: " + form.cognom.value);
    console.log("Correu: " + correu.value);

    // c) Mostrem el missatge sota el formulari i desactivem el botó
    document.getElementById("missatge").innerHTML = "Processant la seva petició";
    boto.disabled = true;
}
