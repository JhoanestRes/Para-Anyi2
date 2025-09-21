const boton = document.getElementById("mostrarBtn");
const mensaje = document.getElementById("mensaje");
const container = document.querySelector(".container");
const floresDiv = document.querySelector(".flores");

boton.addEventListener("click", () => {
  // Ocultar botón
  container.style.display = "none";

  // Mostrar mensaje
  mensaje.classList.remove("oculto");

  // Lluvia infinita de flores
  setInterval(() => {
    let flor = document.createElement("div");
    flor.classList.add("flor");
    flor.textContent = "🌼"; // flor amarilla
    flor.style.left = Math.random() * 100 + "vw";
    flor.style.animationDuration = (Math.random() * 3 + 3) + "s";
    flor.style.fontSize = (Math.random() * 20 + 20) + "px";
    floresDiv.appendChild(flor);

    // Eliminar flor después de 6s
    setTimeout(() => {
      flor.remove();
    }, 6000);
  }, 300);
});