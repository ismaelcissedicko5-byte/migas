// Modo oscuro: pone o quita la clase theme-dark y se guarda la eleccion
const raiz = document.documentElement;

if (localStorage.getItem("tema") === "oscuro") {
  raiz.classList.add("theme-dark");
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("boton-tema").addEventListener("click", function () {
    raiz.classList.toggle("theme-dark");
    const oscuro = raiz.classList.contains("theme-dark");
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
  });
});
