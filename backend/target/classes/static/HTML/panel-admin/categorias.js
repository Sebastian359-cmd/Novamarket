function abrirModalCategoria() {
  document.getElementById("modalCategoria").style.display = "flex";
}

function cerrarModalCategoria() {
  document.getElementById("modalCategoria").style.display = "none";
}

async function guardarCategoria() {
  const nombreInput = document.getElementById("nombreCategoria");
  const nombre = nombreInput.value.trim();

  if (!nombre) {
    Notificaciones.advertencia("Campo vacío", "Por favor, escribe el nombre de la categoría.");
    return;
  }

  try {
    const respuesta = await fetch("http://localhost:8080/api/categorias", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nombre }),
    });

    if (!respuesta.ok) throw new Error("Error en el servidor al guardar");


    cache.categorias = null;

    await cargarCategorias();

    cerrarModalCategoria();
    nombreInput.value = "";

    Notificaciones.exitoCorto("Categoría guardada correctamente");

  } catch (error) {
    console.error(error);
    Notificaciones.error("Error", "No se pudo registrar la categoría.");
  }
}

async function cargarCategorias() {
  if (cache.categorias == null) {
    const respuesta = await fetch("http://localhost:8080/api/categorias");
    cache.categorias = await respuesta.json();
  }

  const select = document.getElementById("categoriaProducto");
  
  if (select) {
    select.innerHTML = "";

    cache.categorias.forEach((cat) => {
      select.innerHTML += `
        <option value="${cat.id}">
          ${cat.nombre}
        </option>
      `;
    });
  }
}