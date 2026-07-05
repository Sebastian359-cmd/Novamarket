async function cargarPromocionesCache() {
  if (cache.promociones != null) {
    return;
  }
  const respuesta = await fetch("http://localhost:8080/api/promociones");
  cache.promociones = await respuesta.json();
}

async function mostrarPromociones() {
  try {
    await cargarProductosCache();
    await cargarPromocionesCache();

    const promociones = cache.promociones;

    let html = `
    <div class="gestion-seccion">
      <h2>Panel de Promociones</h2>
      
      <div class="card-formulario mb-4">
        <h3>Agregar Nueva Promoción</h3>
        <div class="promo-grid">
          
          <div class="form-grupo col-6">
            <label class="form-label">Nombre de la Promoción</label>
            <input type="text" id="promoNombre" class="form-control" placeholder="Ej. Campaña Navideña">
          </div>

          <div class="form-grupo col-6" style="position:relative;">
            <label class="form-label">Buscar Producto</label>
            <input type="text" id="buscarProductoPromo" class="form-control" placeholder="Buscar producto..." onkeyup="filtrarProductosPromo()">
            <div id="listaProductosPromo" class="lista-productos-promo"></div>
          </div>

          <input type="hidden" id="promoProducto">

          <div class="form-grupo col-4">
            <label class="form-label">Tipo de Descuento</label>
            <select id="promoTipo" class="form-select">
              <option value="PORCENTAJE">Porcentaje (%)</option>
              <option value="MONTO">Monto Fijo (S/)</option>
              <option value="DOSXUNO">2x1</option>
            </select>
          </div>

          <div class="form-grupo col-4">
            <label class="form-label">Valor</label>
            <input type="number" id="promoValor" class="form-control" placeholder="Ej. 10" step="0.01">
          </div>

          <div class="form-grupo col-4 btn-alineado">
            <button class="btn-guardar w-100" onclick="crearPromocion()">
              Agregar Promoción
            </button>
          </div>

        </div>
      </div>

      <div class="tabla-contenedor">
        <table class="tabla-admin">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Producto</th>
              <th>Tipo</th>
              <th>Valor</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
    `;

    promociones.forEach((promo) => {
    if (!promo.producto) {
        console.log("Esta promoción no tiene producto:", promo);
    }


      let valorMostrar = "";
      switch (promo.tipo) {
        case "PORCENTAJE":
          valorMostrar = promo.valor + "%";
          break;
        case "MONTO":
          valorMostrar = "S/ " + promo.valor.toFixed(2);
          break;
        case "DOSXUNO":
          valorMostrar = "2x1";
          break;
      }

      const badgeEstado = promo.activa
        ? `<span class="badge badge-activo">Activa</span>`
        : `<span class="badge badge-inactivo">Inactiva</span>`;

        let tipoBadge = "";

switch (promo.tipo) {
  case "PORCENTAJE":
    tipoBadge = `<span class="badge bg-success">% Descuento</span>`;
    break;

  case "MONTO":
    tipoBadge = `<span class="badge bg-primary">S/ Descuento</span>`;
    break;

  case "DOSXUNO":
    tipoBadge = `<span class="badge bg-warning text-dark">2x1</span>`;
    break;
}
      html += `
            <tr>
              <td><strong>#${promo.id}</strong></td>
              <td>${promo.nombre}</td>
              <td>
                  ${promo.producto.nombre}
                  ${
                    promo.tipo === "DOSXUNO"
                      ? `<span class="badge bg-danger ms-2">2x1</span>`
                      : ""
                  }
              </td>
              <td>${tipoBadge}</td>
              <td><strong>${valorMostrar}</strong></td>
              <td>${badgeEstado}</td>
              <td>
                <button class="btn-tabla-eliminar" onclick="eliminarPromocion(${promo.id})">
                  Eliminar
                </button>
              </td>
            </tr>
      `;
    });

    html += `
          </tbody>
        </table>
      </div>
    </div>
    `;

    document.getElementById("contenido").innerHTML = html;

    const selectTipo = document.getElementById("promoTipo");
    const inputValor = document.getElementById("promoValor");

    if (selectTipo && inputValor) {
      selectTipo.addEventListener("change", () => {
        if (selectTipo.value === "DOSXUNO") {
          inputValor.value = 0;
          inputValor.disabled = true;
          inputValor.style.backgroundColor = "#e9ecef"; 
          inputValor.placeholder = "No requerido para 2x1";
        } else {
          inputValor.disabled = false;
          inputValor.style.backgroundColor = "#ffffff"; 
          inputValor.placeholder = "Ej. 10 o 5.00";
          if (inputValor.value == 0) inputValor.value = ""; 
        }
      });
    }

  } catch (error) {
    console.error(error);
    if (typeof Notificaciones !== "undefined") {
      Notificaciones.error("Error al cargar promociones");
    }
  }
}

function filtrarProductosPromo() {
  const texto = document.getElementById("buscarProductoPromo").value.toLowerCase();
  const lista = document.getElementById("listaProductosPromo");

  lista.innerHTML = "";

  if (texto.length < 1) {
    lista.style.display = "none";
    return;
  }

  const resultados = cache.productos.filter((p) =>
    p.nombre.toLowerCase().includes(texto),
  );

  if (resultados.length === 0) {
    lista.style.display = "none";
    return;
  }

  lista.style.display = "block";

  resultados.forEach((producto) => {
    const item = document.createElement("div");
    item.className = "item-producto-promo";
    item.textContent = producto.nombre;
    item.onclick = () => {
      seleccionarProductoPromo(producto.id, producto.nombre);
    };
    lista.appendChild(item);
  });
}

function seleccionarProductoPromo(id, nombre) {
  document.getElementById("promoProducto").value = id;
  document.getElementById("buscarProductoPromo").value = nombre;
  document.getElementById("listaProductosPromo").style.display = "none";
  document.getElementById("listaProductosPromo").innerHTML = "";
}

async function crearPromocion() {
  const nombre = document.getElementById("promoNombre").value;
  const productoId = parseInt(document.getElementById("promoProducto").value);
  const tipo = document.getElementById("promoTipo").value;
  
 
  let valor = parseFloat(document.getElementById("promoValor").value);
  if (tipo === "DOSXUNO") {
    valor = 0;
  }

  if (!nombre || !productoId) {
    Notificaciones.advertencia("Complete los datos");
    return;
  }

  try {
    const respuesta = await fetch("http://localhost:8080/api/promociones", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre,
        productoId,
        tipo,
        valor,
      }),
    });

    if (!respuesta.ok) {
      throw new Error("Error en la respuesta del servidor");
    }

    Notificaciones.exitoLargo("Promoción creada");

    // Limpieza estándar del formulario
    document.getElementById("promoNombre").value = "";
    document.getElementById("promoProducto").value = "";
    document.getElementById("buscarProductoPromo").value = "";
    document.getElementById("promoValor").value = "";

    cache.promociones = null;
    await mostrarPromociones();

  } catch (error) {
    console.error(error);
    Notificaciones.error("Error al crear promoción");
  }
}

async function eliminarPromocion(id) {
  if (!confirm("¿Eliminar promoción?")) return;

  await fetch(`http://localhost:8080/api/promociones/${id}`, {
    method: "DELETE",
  });

  cache.promociones = null;
  mostrarPromociones();
}