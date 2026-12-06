var listaBebidas = [];

window.onload = function () {
    mostrarSesionIndex();
    obtenerBebidas();
};

async function obtenerBebidas() {
    var respuesta = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita");
    var datosBebidas = await respuesta.json();
    listaBebidas = datosBebidas.drinks || [];
    mostrarBebidas();
}

function mostrarBebidas() {
    var cards = document.getElementById("cardsProductos");
    if (!cards) return;
    cards.innerHTML = "";

    for (let i = 0; i < listaBebidas.length; i++) {
        var bebida = listaBebidas[i];
        var tarjeta = document.createElement("section");
        tarjeta.className = "col";

        tarjeta.innerHTML =
            '<div class="card h-100 text-dark">' +
                '<img src="' + bebida.strDrinkThumb + '" class="card-img-top" style="height:220px; object-fit:cover;">' +
                '<div class="card-body">' +
                    '<h5 class="card-title">' + bebida.strDrink + '</h5>' +
                    '<p class="small">' + bebida.strInstructions + '</p>' +
                '</div>' +
            '</div>';

        cards.appendChild(tarjeta);
    }
}

async function iniciarSesion() {
    var usuario = document.getElementById("usuario").value.trim();
    var contrasena = document.getElementById("contrasena").value.trim();

    if (usuario === "" || contrasena === "") {
        alert("Escribe usuario y contraseña");
        return;
    }

    var respuesta = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: usuario,
            password: contrasena
        })
    });

    var datos = await respuesta.json();

    if (!respuesta.ok) {
        alert("Usuario o contraseña incorrectos");
        return;
    }

    localStorage.setItem("sesionUsuario", JSON.stringify(datos));
    window.location.href = "admi.html";
}

function mostrarSesionIndex() {
    var datosUsuario = localStorage.getItem("sesionUsuario");
    var textoSesion = document.getElementById("textoSesion");
    if (!textoSesion) return;

    if (datosUsuario) {
        var usuarioObj = JSON.parse(datosUsuario);
        textoSesion.innerHTML = "Hola, " + usuarioObj.firstName + " " + usuarioObj.lastName;
    } else {
        textoSesion.innerHTML = "Invitado";
    }
}