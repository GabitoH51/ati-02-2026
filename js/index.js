function cargarConfiguracion() {
    document.title = config.site.join("");

    const logo = document.getElementById("logo");
    logo.innerHTML = `${config.site[0]}<span>${config.site[1]}</span>${config.site[2]}`;

    const inputBuscador = document.getElementById("input-buscador");
    inputBuscador.placeholder = `${config.name}...`;

    const btnBuscar = document.getElementById("btn-buscar");
    btnBuscar.textContent = config.search;

    const imgPerfilIcono = document.getElementById("img-perfil-icono");
    imgPerfilIcono.alt = config.profile;

    const tituloSemestre = document.getElementById("titulo-semestre");
    tituloSemestre.textContent = config.semester;

    const footer = document.getElementById("footer");
    footer.textContent = config.copyRight;
}

function mostrarPerfiles(lista) {
    const contenedor = document.getElementById("lista-estudiantes");
    contenedor.innerHTML = "";

    lista.forEach((estudiante) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";
        tarjeta.style.cursor = "pointer";

        const picture = document.createElement("picture");

        const source = document.createElement("source");
        source.media = "(min-width: 769px)";
        source.srcset = `${estudiante.ci}/${estudiante.ci}Big${estudiante.image_ext}`;

        const img = document.createElement("img");
        img.src = `${estudiante.ci}/${estudiante.ci}Small${estudiante.image_ext}`;
        img.alt = estudiante.name;

        picture.appendChild(source);
        picture.appendChild(img);

        const nombre = document.createElement("p");
        nombre.textContent = estudiante.name;

        tarjeta.appendChild(picture);
        tarjeta.appendChild(nombre);

        tarjeta.addEventListener("click", () => {
            window.location.href = `profile.html?ci=${encodeURIComponent(estudiante.ci)}`;
        });

        contenedor.appendChild(tarjeta);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    cargarConfiguracion();
    mostrarPerfiles(profiles);
});