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

document.addEventListener("DOMContentLoaded", () => {
    cargarConfiguracion();
});