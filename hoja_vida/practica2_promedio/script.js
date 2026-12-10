const btnCalcular = document.getElementById("btn-calcular");

btnCalcular.addEventListener("click", () => {
    const nota1 = parseFloat(document.getElementById("nota1").value) || 0;
    const nota2 = parseFloat(document.getElementById("nota2").value) || 0;
    const nota3 = parseFloat(document.getElementById("nota3").value) || 0;

    const promedio = (nota1 + nota2 + nota3) / 3;
    let estado;

    if (promedio >= 51) {
        estado = "Aprobado ✅";
    } else {
        estado = "Reprobado ❌";
    }

    document.getElementById("resultado-promedio").textContent = 
        "Tu promedio es: " + promedio.toFixed(2) + " – " + estado;
});
