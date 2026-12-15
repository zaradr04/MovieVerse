// Mensaje al cargar la página

console.log("MovieVerse cargado correctamente");

// Alerta de bienvenida

window.onload = function () {

    alert("¡Bienvenido a MovieVerse!");

};

// Mostrar año automático en el footer

const fecha = new Date();
const año = fecha.getFullYear();

const footer = document.querySelector("footer p:last-child");

if (footer) {
    footer.innerHTML = `© ${año} Todos los derechos reservados.`;
}

// Efecto click en las tarjetas

const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach(card => {

    card.addEventListener("click", () => {

        card.style.border = "2px solid #E50914";

    });

});