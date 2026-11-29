const boton = document.getElementById("cambiar-tema");

boton.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");
});