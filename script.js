const boton = document.getElementById("buscar");
const resultados = document.getElementById("resultados");

boton.addEventListener("click", buscarPokemon);

function buscarPokemon() {
    const nombre = document.getElementById("nombre").value;
    const tipo = document.getElementById("tipo").value;
    const generacion = document.getElementById("generacion").value;
    const legendario = document.getElementById("legendario").checked;

    let url = "api/pokemon.php?";
    if (nombre) url += "nombre=" + nombre + "&";
    if (tipo) url += "tipo=" + tipo + "&";
    if (generacion) url += "generacion=" + generacion + "&";
    if (legendario) url += "legendario=1&";

    resultados.innerHTML = "<p>Cargando...</p>";
    boton.disabled = true;

    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error("Error en la peticion");
            return res.json();
        })
        .then(datos => {
            if (datos.length === 0) {
                resultados.innerHTML = "<p>No se ha encontrado ningún Pokémon con esos criterios</p>";
                return;
            }
            mostrarPokemon(datos);
        })
        .catch(err => {
            resultados.innerHTML = "<p>Error: " + err.message + "</p>";
        })
        .finally(() => {
            boton.disabled = false;
        });
}

function mostrarPokemon(lista) {
    resultados.innerHTML = "";
    lista.forEach(p => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        const tipos = p.type2 ? p.type1 + " / " + p.type2 : p.type1;
        const legendario = p.is_legendary == 1 ? " *Legendario*" : "";
        const idFormateado = String(p.id).padStart(3, "0");

        tarjeta.innerHTML =
            "<h2>#" + idFormateado + " - " + p.name + legendario + "</h2>" +
            "<p>Tipos: " + tipos + "</p>" +
            "<p>Generación: " + p.generation + "</p>";

        resultados.appendChild(tarjeta);
    });
}
