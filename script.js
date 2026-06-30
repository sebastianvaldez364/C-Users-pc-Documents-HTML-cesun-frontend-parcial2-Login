var contenedorLogin = document.getElementById("contenedor-login");
var contenedorApp = document.getElementById("contenedor-app");

var formLogin = document.getElementById("form-login");
var txtUsuario = document.getElementById("txt-usuario");
var txtPassword = document.getElementById("txt-password");

var btnSalir = document.getElementById("btn-salir");
var btnVerAhora = document.getElementById("btn-ver-ahora");

var usuarioCorrecto = "admin";
var passwordCorrecto = "12345";

formLogin.addEventListener("submit", validarLogin);
btnSalir.addEventListener("click", cerrarSesion);
btnVerAhora.addEventListener("click", irAPeliculas);

function mostrarModal(titulo, mensaje) {
    var modalTitulo = document.querySelector(".modal-title");
    var mensajeModal = document.getElementById("mensajeModal");

    modalTitulo.textContent = titulo;
    mensajeModal.textContent = mensaje;

    var modal = new bootstrap.Modal(document.getElementById("modalMensaje"));
    modal.show();
}

function validarLogin(event) {
    event.preventDefault();

    var usuario = txtUsuario.value.trim();
    var password = txtPassword.value.trim();

    if (usuario.length === 0) {
        mostrarModal("Error de Validación", "El campo Usuario no debe estar vacío.");
        return;
    }

    if (password.length === 0) {
        mostrarModal("Error de Validación", "El campo Contraseña no debe estar vacío.");
        return;
    }

    if (usuario !== usuarioCorrecto || password !== passwordCorrecto) {
        mostrarModal("Acceso Denegado", "Usuario o contraseña incorrectos.");
        return;
    }

    contenedorLogin.style.display = "none";
    contenedorApp.style.display = "block";

    txtUsuario.value = "";
    txtPassword.value = "";
}

function cerrarSesion() {
    contenedorApp.style.display = "none";
    contenedorLogin.style.display = "flex";

    txtUsuario.value = "";
    txtPassword.value = "";
}

function irAPeliculas() {
    document.getElementById("peliculas").scrollIntoView({
        behavior: "smooth"
    });
}

var botonesLista = document.querySelectorAll(".btn-lista");

botonesLista.forEach(function (boton) {
    boton.addEventListener("click", function () {

        if (boton.textContent.trim() === "Agregar a Mi Lista") {
            boton.textContent = "Agregado";
            boton.classList.remove("btn-danger");
            boton.classList.add("btn-success");
        }
        else {
            boton.textContent = "Agregar a Mi Lista";
            boton.classList.remove("btn-success");
            boton.classList.add("btn-danger");
        }

    });
});