document.addEventListener("DOMContentLoaded", () => {

    mostrarDashboard();

});

function cerrarSesion() {
  localStorage.removeItem("usuario");

  window.location.href = "../index.html";
}

async function abrirModalProducto() {
  // 1. Ahora el modal existe en el DOM, por lo que esta línea funcionará perfectamente sin dar null 🚀
  document.getElementById("modalProducto").style.display = "flex";

  // 2. Limpiamos los campos del formulario para que empiece en blanco
  document.getElementById("idProducto").value = "";
  document.getElementById("nombreProducto").value = "";
  document.getElementById("precioProducto").value = "";
  document.getElementById("stockProducto").value = "";
  document.getElementById("paisProducto").value = "";
  document.getElementById("descripcionProducto").value = "";
  document.getElementById("imagenProducto").value = "";

  // 3. Traemos los datos frescos de la base de datos para los selectores
  await cargarCategorias();
  await cargarMarcas();
}

function cerrarModalProducto() {
  document.getElementById("modalProducto").style.display = "none";
}


