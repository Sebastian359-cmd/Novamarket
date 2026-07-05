document.addEventListener("DOMContentLoaded", () => {

    mostrarDashboard();

});

function cerrarSesion() {
  localStorage.removeItem("usuario");

  window.location.href = "../index.html";
}

async function abrirModalProducto() {
  document.getElementById("modalProducto").style.display = "flex";

  document.getElementById("idProducto").value = "";
  document.getElementById("nombreProducto").value = "";
  document.getElementById("precioProducto").value = "";
  document.getElementById("stockProducto").value = "";
  document.getElementById("paisProducto").value = "";
  document.getElementById("descripcionProducto").value = "";
  document.getElementById("imagenProducto").value = "";

  await cargarCategorias();
  await cargarMarcas();
}

function cerrarModalProducto() {
  document.getElementById("modalProducto").style.display = "none";
}


