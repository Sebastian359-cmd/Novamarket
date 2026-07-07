function abrirModalMarca() {
  document.getElementById("modalMarca").style.display = "flex";
}

function cerrarModalMarca() {
  document.getElementById("modalMarca").style.display = "none";
}


async function guardarMarca() {
  const nombreInput = document.getElementById("nombreMarca");
  const nombre = nombreInput.value.trim();

  if (!nombre) {
    Notificaciones.advertencia("Campo vacío", "Por favor, escribe el nombre de la marca.");
    return;
  }

  try {
    const respuesta = await fetch("http://localhost:8080/api/marcas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nombre }),
    });

    if (!respuesta.ok) throw new Error("Error al guardar");

    cache.marcas = null;
    await cargarMarcas();
    cerrarModalMarca();
    
  
    Notificaciones.exitoCorto("Marca guardada correctamente");
    nombreInput.value = ""; 
  } catch (error) {
    console.error(error);
    Notificaciones.error("Error", "No se pudo registrar la marca.");
  }
}

async function cargarMarcas() {
    if (cache.marcas == null) {
        const respuesta = await fetch("http://localhost:8080/api/marcas");
        cache.marcas = await respuesta.json();
    }

    const select = document.getElementById("marcaProducto");

    if (select) {
        select.innerHTML = "";

        cache.marcas.forEach(marca => {
            select.innerHTML += `
                <option value="${marca.id}">
                    ${marca.nombre}
                </option>
            `;
        });
    }
}

async function marcarEnviado(id) {

  const seguro = await Notificaciones.confirmarAccion(
    "¿Marcar como Enviado?",
    "El estado de la compra cambiará a 'Enviado' y el cliente será notificado.",
    "Sí, enviar"
  );

  if (!seguro) return; 

  try {
    const respuesta = await fetch(`http://localhost:8080/api/compras/${id}/enviar`, {
      method: "PUT",
    });

    if (!respuesta.ok) throw new Error("Error en el servidor");

    cache.compras = null;
    await mostrarCompras();


    Notificaciones.exitoCorto("Compra marcada como enviada");
  } catch (error) {
    console.error(error);
    Notificaciones.error("Error", "No se pudo actualizar el estado de la compra.");
  }
}

async function marcarRecibido(id) {
  const seguro = await Notificaciones.confirmarAccion(
    "¿Marcar como Recibido?",
    "Confirma que el cliente ya tiene el producto en sus manos.",
    "Sí, recibir"
  );

  if (!seguro) return;

  try {
    const respuesta = await fetch(`http://localhost:8080/api/compras/${id}/recibir`, {
      method: "PUT",
    });

    if (!respuesta.ok) throw new Error("Error en el servidor");

    cache.compras = null;
    await mostrarCompras();

    Notificaciones.exitoCorto("Compra marcada como recibida");
  } catch (error) {
    console.error(error);
    Notificaciones.error("Error", "No se pudo actualizar el estado de la compra.");
  }
}