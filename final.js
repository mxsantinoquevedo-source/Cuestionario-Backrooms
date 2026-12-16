document.addEventListener("DOMContentLoaded", () => {
    const puntaje = parseInt(localStorage.getItem("total")) || 0;
    const nombre = localStorage.getItem("nombreUsuario") || "Sin nombre";
    let musica = document.getElementById("musica");

    document.getElementById("nombreMostrar").textContent = "Nombre: " + nombre;
    document.getElementById("puntajeMostrar").textContent = "Puntaje: " + puntaje + " / 11";

    const mensaje = document.getElementById("mensajeRango");
    if (puntaje === 11) {
        mensaje.textContent = "Puntaje perfecto";
    } else if (puntaje >= 7) {
        mensaje.textContent = "La mayoria fueron acertadas";
    } else {
        mensaje.textContent = "La gran mayoria fueron incorrectas, volver a intentar";
    }

    setTimeout(function() {
        if (puntaje > 7) {
            musica.src = "audios/roblox.mp3";
        } else if (puntaje >= 4 && puntaje <= 7) {
            musica.src = "audios/happywheels.mp3";
        } else {
            musica.src = "audios/spongebob-fail.mp3";
        }
        musica.play();
    }, 500);

    const botonVolver = document.getElementById("botonVolver");
    botonVolver.addEventListener("click", () => {
        window.location.href = "index.html";
    });
});