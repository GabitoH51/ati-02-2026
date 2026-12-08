const IDIOMAS_VALIDOS = ["ES", "EN", "PT"];

function obtenerIdioma() {
    const params = new URLSearchParams(window.location.search);
    const lang = (params.get("lang") || "ES").toUpperCase();
    return IDIOMAS_VALIDOS.includes(lang) ? lang : "ES";
}

function cargarConfiguracionPerfil(lang) {
    document.documentElement.lang = lang.toLowerCase();

    const logo = document.getElementById("logo");
    logo.innerHTML = `${config.site[0]}<span>${config.site[1]}</span>${config.site[2]}`;
    logo.href = lang === "ES" ? "index.html" : `index.html?lang=${lang}`;

    const inputBuscador = document.getElementById("input-buscador");
    inputBuscador.placeholder = `${config.name}...`;

    const btnBuscar = document.getElementById("btn-buscar");
    btnBuscar.textContent = config.search;

    const linkPerfil = document.getElementById("link-perfil");
    linkPerfil.href = lang === "ES"
        ? "profile.html?ci=30124461"
        : `profile.html?ci=30124461&lang=${lang}`;

    const imgPerfilIcono = document.getElementById("img-perfil-icono");
    imgPerfilIcono.alt = config.profile;

    const textoPerfil = document.getElementById("texto-perfil");
    if (textoPerfil) {
        textoPerfil.textContent = config.profile;
    }

    const footer = document.getElementById("footer");
    footer.textContent = config.copyRight;
}

function textoSingularPlural(etiquetas, valores) {
    return valores.length > 1 ? etiquetas[1] : etiquetas[0];
}

function mostrarPerfil(datos) {
    document.title = datos.name;

    const picture = document.getElementById("foto-perfil-picture");
    picture.innerHTML = "";

    const source = document.createElement("source");
    source.media = "(min-width: 769px)";
    source.srcset = `${datos.ci}/${datos.ci}Big${datos.image_ext}`;

    const img = document.createElement("img");
    img.src = `${datos.ci}/${datos.ci}Small${datos.image_ext}`;
    img.alt = `Foto de ${datos.name}`;

    picture.appendChild(source);
    picture.appendChild(img);

    document.getElementById("perfil-nombre").textContent = datos.name;
    document.getElementById("perfil-descripcion").textContent = datos.description;

    const libros = Array.isArray(datos.book) ? datos.book : [datos.book];
    const musica = Array.isArray(datos.music) ? datos.music : [datos.music];
    const videojuegos = Array.isArray(datos.video_game) ? datos.video_game : [datos.video_game];
    const lenguajes = Array.isArray(datos.language) ? datos.language : [datos.language];

    document.getElementById("label-color").textContent = `${config.color}:`;
    document.getElementById("valor-color").textContent = datos.color;

    document.getElementById("label-libro").textContent = `${textoSingularPlural(config.book, libros)}:`;
    document.getElementById("valor-libro").textContent = libros.join(", ");

    document.getElementById("label-musica").textContent = `${textoSingularPlural(config.music, musica)}:`;
    document.getElementById("valor-musica").textContent = musica.join(", ");

    document.getElementById("label-videojuego").textContent = `${textoSingularPlural(config.video_game, videojuegos)}:`;
    document.getElementById("valor-videojuego").textContent = videojuegos.join(", ");

    document.getElementById("label-lenguajes").textContent = `${config.language}:`;
    document.getElementById("valor-lenguajes").textContent = lenguajes.join(", ");

    const enlaceCorreo = `<a id="correo" href="mailto:${datos.email}">${datos.email}</a>`;
    document.getElementById("perfil-contacto").innerHTML = config.email.replace("[email]", enlaceCorreo);
}

function cargarPerfilPorCI(ci) {
    const script = document.createElement("script");
    script.src = `${ci}/profile.json`;
    script.onload = () => {
        mostrarPerfil(profile);
    };
    script.onerror = () => {
        document.getElementById("perfil-nombre").textContent = "Perfil no encontrado";
    };
    document.head.appendChild(script);
}

function configurarBuscadorPerfil(lang) {
    const form = document.getElementById("form-buscador");
    const input = document.getElementById("input-buscador");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = input.value.trim();
        const params = new URLSearchParams();

        if (query) {
            params.set("q", query);
        }
        if (lang !== "ES") {
            params.set("lang", lang);
        }

        const queryString = params.toString();
        window.location.href = queryString ? `index.html?${queryString}` : "index.html";
    });
}

function configurarMenuDesplegable() {
    const btnMenu = document.getElementById("btn-menu");
    const header = document.querySelector("header");

    btnMenu.addEventListener("click", () => {
        header.classList.toggle("menu-abierto");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    configurarMenuDesplegable();

    const lang = obtenerIdioma();
    const params = new URLSearchParams(window.location.search);
    const ci = params.get("ci") || "30124461";

    const scriptConfig = document.createElement("script");
    scriptConfig.src = `conf/config${lang}.json`;
    scriptConfig.onload = () => {
        cargarConfiguracionPerfil(lang);
        configurarBuscadorPerfil(lang);
        cargarPerfilPorCI(ci);
    };
    document.head.appendChild(scriptConfig);
});