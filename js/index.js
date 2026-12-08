const IDIOMAS_VALIDOS = ["ES", "EN", "PT"];

function obtenerIdioma() {
    const params = new URLSearchParams(window.location.search);
    const lang = (params.get("lang") || "ES").toUpperCase();
    return IDIOMAS_VALIDOS.includes(lang) ? lang : "ES";
}

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function cargarConfiguracion(lang) {
    document.documentElement.lang = lang.toLowerCase();
    document.title = config.site.join("");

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

    const tituloSemestre = document.getElementById("titulo-semestre");
    tituloSemestre.textContent = config.semester;

    const footer = document.getElementById("footer");
    footer.textContent = config.copyRight;
}

function mostrarPerfiles(lista, lang, query = "") {
    const contenedor = document.getElementById("lista-estudiantes");
    contenedor.innerHTML = "";

    if (lista.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.className = "sin-resultados";
        mensaje.textContent = config.noResults.replace("[query]", query);
        contenedor.appendChild(mensaje);
        return;
    }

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
            const urlDestino = lang === "ES"
                ? `profile.html?ci=${encodeURIComponent(estudiante.ci)}`
                : `profile.html?ci=${encodeURIComponent(estudiante.ci)}&lang=${lang}`;
            window.location.href = urlDestino;
        });

        contenedor.appendChild(tarjeta);
    });
}

function filtrarPerfiles(query, lang) {
    const textoLimpio = query.trim();

    if (textoLimpio === "") {
        mostrarPerfiles(profiles, lang);
        return;
    }

    const busquedaNormalizada = normalizarTexto(textoLimpio);
    const filtrados = profiles.filter((estudiante) =>
        normalizarTexto(estudiante.name).includes(busquedaNormalizada)
    );

    mostrarPerfiles(filtrados, lang, textoLimpio);
}

function configurarBuscador(lang) {
    const form = document.getElementById("form-buscador");
    const input = document.getElementById("input-buscador");

    input.addEventListener("input", () => {
        filtrarPerfiles(input.value, lang);
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        filtrarPerfiles(input.value, lang);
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
    const scriptConfig = document.createElement("script");
    scriptConfig.src = `conf/config${lang}.json`;
    scriptConfig.onload = () => {
        cargarConfiguracion(lang);
        configurarBuscador(lang);

        const params = new URLSearchParams(window.location.search);
        const queryInicial = params.get("q") || "";
        if (queryInicial) {
            document.getElementById("input-buscador").value = queryInicial;
            filtrarPerfiles(queryInicial, lang);
        } else {
            mostrarPerfiles(profiles, lang);
        }
    };
    document.head.appendChild(scriptConfig);
});