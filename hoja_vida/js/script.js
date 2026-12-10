/* 1. NAVEGACIÓN ENTRE PESTAÑAS */
function mostrarVista(idVista, botonSeleccionado) {
    const vistas = document.querySelectorAll(".vista");
    vistas.forEach(vista => vista.classList.remove("activa"));

    const botones = document.querySelectorAll(".tab-btn");
    botones.forEach(btn => btn.classList.remove("activo"));

    document.getElementById(idVista).classList.add("activa");
    botonSeleccionado.classList.add("activo");
}

/* 2. MODO CLARO / OSCURO CON SNOOPY */
const btnTema = document.getElementById("btn-tema");
const imgSnoopy = document.getElementById("img-snoopy");
const textoTema = document.getElementById("texto-tema");

btnTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-oscuro");

    if (document.body.classList.contains("modo-oscuro")) {
        imgSnoopy.src = "snoopy-dormido.png";
        textoTema.textContent = "Modo Oscuro";
    } else {
        imgSnoopy.src = "snoopy-despierto.png";
        textoTema.textContent = "Modo Claro";
    }
});

/* 3. PRÁCTICA 2: CALCULADORA DE PROMEDIO */
const btnCalcular = document.getElementById("btn-calcular");

btnCalcular.addEventListener("click", () => {
    const nota1 = parseFloat(document.getElementById("nota1").value) || 0;
    const nota2 = parseFloat(document.getElementById("nota2").value) || 0;
    const nota3 = parseFloat(document.getElementById("nota3").value) || 0;

    const promedio = (nota1 + nota2 + nota3) / 3;
    const estado = promedio >= 51 ? "Aprobado ✅" : "Reprobado ❌";

    document.getElementById("resultado-promedio").textContent = 
        "Tu promedio es: " + promedio.toFixed(2) + " – " + estado;
});

/* 4. PRÁCTICA 3: VALIDACIÓN DE FORMULARIO */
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
