const formContacto = document.getElementById("form-contacto");

formContacto.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    const error = document.getElementById("mensaje-error");
    const exito = document.getElementById("mensaje-exito");

    error.textContent = "";
    exito.textContent = "";

    if (nombre === "") {
        error.textContent = "Nombre obligatorio.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        error.textContent = "Correo electrónico no válido.";
        return;
    }

    if (mensaje.length < 10) {
        error.textContent = "El mensaje debe tener al menos 10 caracteres.";
        return;
    }

    exito.textContent = "¡Mensaje enviado!";
    formContacto.reset();
});
