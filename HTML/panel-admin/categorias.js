function abrirModalCategoria() {
  document.getElementById("modalCategoria").style.display = "flex";
}

function cerrarModalCategoria() {
  document.getElementById("modalCategoria").style.display = "none";
}

async function guardarCategoria() {
  const nombreInput = document.getElementById("nombreCategoria");
  const nombre = nombreInput.value.trim();

  // 1. Validación preventiva: Evitar que guarden una categoría vacía
  if (!nombre) {
    Notificaciones.advertencia("Campo vacío", "Por favor, escribe el nombre de la categoría.");
    return;
  }

  try {
    // 2. Enviamos la nueva categoría al backend de Spring Boot
    const respuesta = await fetch("http://localhost:8080/api/categorias", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nombre }),
    });

    if (!respuesta.ok) throw new Error("Error en el servidor al guardar");

    // 3. IMPORTANTE: Rompemos la caché para que obligue a hacer un nuevo fetch
    cache.categorias = null;

    // 4. Recargamos el select del formulario de productos con la lista actualizada
    await cargarCategorias();

    // 5. Cerramos el modal y limpiamos la caja de texto
    cerrarModalCategoria();
    nombreInput.value = "";

    // 6. Alerta de éxito corta y elegante
    Notificaciones.exitoCorto("Categoría guardada correctamente");

  } catch (error) {
    console.error(error);
    Notificaciones.error("Error", "No se pudo registrar la categoría.");
  }
}

async function cargarCategorias() {
  // Si la caché está vacía (como justo después de guardar), va al servidor a traer los datos nuevos
  if (cache.categorias == null) {
    const respuesta = await fetch("http://localhost:8080/api/categorias");
    cache.categorias = await respuesta.json();
  }

  const select = document.getElementById("categoriaProducto");
  
  // Verificación de seguridad: solo llena el select si estás en la pantalla que lo tiene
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