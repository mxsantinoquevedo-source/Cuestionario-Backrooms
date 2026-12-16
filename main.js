let musica = document.getElementById("musica");

setTimeout(function() {
    musica.src = "audios/Still Life.mp3";
    musica.play();
}, 500);

let boton = document.getElementById("botonEnviar");

boton.addEventListener("click", () => {
    const inputNombre = document.getElementById("texto").value.trim();

    let puntaje = 0;

    if (document.getElementById("copia").checked) {
        puntaje++;
    }
    if (document.getElementById("recuerdos").checked) {
        puntaje++;
    }
    if (document.getElementById("2019").checked) {
        puntaje++;
    }
    if (document.getElementById("4chan").checked) {
        puntaje++;
    }
    if (document.getElementById("parsons").checked) {
        puntaje++;
    }
    if (document.getElementById("noclip").checked) {
        puntaje++;
    }
    if (document.getElementById("partygoers").checked) {
        puntaje++;
    }
    if (document.getElementById("async").checked) {
        puntaje++;
    }
    if (document.getElementById("noclip_regreso").checked) {
        puntaje++;
    }
    if (document.getElementById("experimento_empresa").checked) {
        puntaje++;
    }
    if (document.getElementById("parsons_adaptacion").checked) {
        puntaje++;
    }

    localStorage.setItem("total", puntaje);
    localStorage.setItem("nombreUsuario", inputNombre || "Sin nombre");

    window.location.href = "final.html";
});