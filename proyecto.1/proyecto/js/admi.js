var listaProductos = [];
var sesionUsuario = null;

window.onload = function () {
    var datosUsuario = localStorage.getItem("sesionUsuario");

    if (!datosUsuario) {
        window.location.href = "index.html";
        return;
    }

    sesionUsuario = JSON.parse(datosUsuario);
    document.getElementById("bienvenidaUsuario").innerText =
        "Bienvenido(a) " + sesionUsuario.firstName + " " + sesionUsuario.lastName;
    obtenerProductos();
};

function cerrarSesion() {
    localStorage.removeItem("sesionUsuario");
    window.location.href = "index.html";
}

function limpiarFormulario() {
    document.getElementById("productoId").value = "";
    document.getElementById("nombreProducto").value = "";
    document.getElementById("categoriaProducto").value = "";
    var inputComentario = document.getElementById("comentarioProducto");
    if (inputComentario) inputComentario.value = "";
    document.getElementById("btnAgregar").innerText = "Guardar";
    document.getElementById("tituloForm").innerText = "Agregar / Editar Bebida";
}

async function obtenerProductos() {
    var respuesta = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita");
    var datosBebidas = await respuesta.json();
    listaProductos = (datosBebidas.drinks || []).map(function (bebida) {
        return Object.assign({}, bebida, {
            comentario: bebida.comentario || ""
        });
    });
    mostrarProductos();
}

function mostrarProductos() {
    var tbody = document.getElementById("tablaProductos");
    tbody.innerHTML = "";

    if (listaProductos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7">No hay bebidas registradas</td></tr>';
        return;
    }

    for (let i = 0; i < listaProductos.length; i++) {
        var bebida = listaProductos[i];
        var fila = document.createElement("tr");
        var textoComentario = bebida.comentario
            ? '<div class="mb-1 small text-light">' + escaparHtml(bebida.comentario) + "</div>"
            : '<div class="mb-1 small text-secondary fst-italic">Sin comentario</div>';

        fila.innerHTML =
            "<td>" + bebida.idDrink + "</td>" +
            '<td><img src="' + bebida.strDrinkThumb + '" style="width:60px; height:60px; object-fit:cover; border-radius:6px;"></td>' +
            "<td>" + bebida.strDrink + "</td>" +
            "<td>" + bebida.strCategory + "</td>" +
            "<td>" +
                textoComentario +
                '<button type="button" class="btn btn-info btn-sm" onclick="comentarBebida(\'' + bebida.idDrink + '\')">' +
                    (bebida.comentario ? "Editar comentario" : "+ Comentario") +
                "</button>" +
            "</td>" +
            '<td><button type="button" class="btn btn-success btn-sm" onclick="actualizar(\'' + bebida.idDrink + '\')">Actualizar</button></td>' +
            '<td><button type="button" class="btn btn-danger btn-sm" onclick="eliminar(\'' + bebida.idDrink + '\')">Eliminar</button></td>';

        tbody.appendChild(fila);
    }
}

function comentarBebida(id) {
    for (let i = 0; i < listaProductos.length; i++) {
        if (String(listaProductos[i].idDrink) === String(id)) {
            var actual = listaProductos[i].comentario || "";
            var nuevoComentario = prompt("Escribe un comentario para \"" + listaProductos[i].strDrink + "\":", actual);

            if (nuevoComentario === null) {
                return; // El usuario canceló
            }

            listaProductos[i].comentario = nuevoComentario.trim();
            mostrarProductos();
            break;
        }
    }
}

function escaparHtml(texto) {
    var div = document.createElement("div");
    div.innerText = texto;
    return div.innerHTML;
}

function guardarProducto() {
    var nombre = document.getElementById("nombreProducto").value;
    var categoria = document.getElementById("categoriaProducto").value;
    var id = document.getElementById("productoId").value;
    var inputComentario = document.getElementById("comentarioProducto");
    var comentario = inputComentario ? inputComentario.value.trim() : "";

    if (nombre.trim() === "" || categoria.trim() === "") {
        alert("Capture valores validos");
        return;
    }

    if (id === "") {
        var nuevaBebida = {
            idDrink: String(Date.now()),
            strDrink: nombre.trim(),
            strCategory: categoria.trim(),
            comentario: comentario,
            strDrinkThumb: "https://www.thecocktaildb.com/images/media/drink/wpxpvu1439905379.jpg"
        };
        listaProductos.unshift(nuevaBebida);
        mostrarProductos();
        limpiarFormulario();
        alert("Bebida agregada correctamente");
    } else {
        for (let i = 0; i < listaProductos.length; i++) {
            if (String(listaProductos[i].idDrink) === String(id)) {
                listaProductos[i].strDrink = nombre.trim();
                listaProductos[i].strCategory = categoria.trim();
                if (inputComentario) {
                    listaProductos[i].comentario = comentario;
                }
                break;
            }
        }
        mostrarProductos();
        limpiarFormulario();
        alert("Bebida actualizada correctamente");
    }
}

function actualizar(id) {
    for (let i = 0; i < listaProductos.length; i++) {
        if (String(listaProductos[i].idDrink) === String(id)) {
            document.getElementById("nombreProducto").value = listaProductos[i].strDrink;
            document.getElementById("categoriaProducto").value = listaProductos[i].strCategory;
            document.getElementById("productoId").value = listaProductos[i].idDrink;
            var inputComentario = document.getElementById("comentarioProducto");
            if (inputComentario) {
                inputComentario.value = listaProductos[i].comentario || "";
            }
            document.getElementById("btnAgregar").innerText = "Actualizar";
            document.getElementById("tituloForm").innerText = "Actualizar Bebida";
            break;
        }
    }
}

function eliminar(id) {
    var confirmar = confirm("Estas seguro que deseas eliminar la bebida con id:" + id + "?");
    if (!confirmar) return;

    var nuevoArreglo = [];
    for (let i = 0; i < listaProductos.length; i++) {
        if (String(listaProductos[i].idDrink) !== String(id)) {
            nuevoArreglo.push(listaProductos[i]);
        }
    }
    listaProductos = nuevoArreglo;
    mostrarProductos();
    alert("Se elimino con exito el registro");
}


