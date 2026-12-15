// Mensaje al cargar la página

console.log("MovieVerse cargado correctamente");

// Alerta de bienvenida

window.onload = function () {

if (!localStorage.getItem("bienvenidaMostrada")) {
    alert("¡Bienvenido a MovieVerse!");
    localStorage.setItem("bienvenidaMostrada", "true");
}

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

const API_KEY = "5de29391453ebc8703548acbcddf8c0f";

const peliculasContainer =
    document.getElementById("peliculasContainer");

if (peliculasContainer) {

    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=es-MX`)

        .then(response => response.json())

        .then(data => {

            data.results.slice(0, 6).forEach(pelicula => {

                peliculasContainer.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card h-100">

                        <img
                            src="https://image.tmdb.org/t/p/w500${pelicula.poster_path}"
                            class="card-img-top"
                            alt="${pelicula.title}">

                        <div class="card-body">

                            <h5 class="card-title">
                                ${pelicula.title}
                            </h5>

                            <p class="card-text">
                                ${pelicula.overview.substring(0,120)}...
                            </p>

                            <p>
                                ⭐ ${pelicula.vote_average.toFixed(1)}
                            </p>

                        </div>

                    </div>

                </div>

                `;
            });

        })

        .catch(error => console.log(error));
}