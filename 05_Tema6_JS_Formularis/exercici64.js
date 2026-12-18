// Exercici 6.4: amagar i mostrar el paràgraf en clicar l'enllaç

window.onload = function () {
    var enllac = document.getElementById("enllac");
    var text = document.getElementById("text");

    enllac.onclick = function () {
        if (text.style.display == "none") {
            // b) El paràgraf estava amagat: el tornem a mostrar
            text.style.display = "block";
            enllac.innerHTML = "JavaScript";
        } else {
            // a) Amaguem el paràgraf
            text.style.display = "none";
            // c) Canviem el missatge de l'enllaç
            enllac.innerHTML = "Prem per veure";
        }
        // Evitem que l'enllaç amb href="#" recarregui la pàgina
        return false;
    };
};
