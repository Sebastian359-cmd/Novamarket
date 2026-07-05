const API = "http://localhost:8080/api/productos";
let productos = [];
const cantidades = {};

document.addEventListener("DOMContentLoaded", () => {
  cargarProductos();

  const input = document.getElementById("buscar");

  if (input) {
    input.addEventListener("input", () => aplicarFiltros());
  }

  document.querySelectorAll(".categoria").forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      document.querySelectorAll(".categoria").forEach((cb) => {
        if (cb !== this) {
          cb.checked = false;
        }
      });

      aplicarFiltros();
    });
  });

  document.querySelectorAll(".marca").forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      document.querySelectorAll(".marca").forEach((cb) => {
        if (cb !== this) {
          cb.checked = false;
        }
      });

      aplicarFiltros();
    });
  });
});

function aplicarFiltros() {
  const texto =
    document.getElementById("buscar")?.value.toLowerCase().trim() || "";

  const categoriasSeleccionadas = [
    ...document.querySelectorAll(".categoria:checked"),
  ].map((cb) => cb.dataset.categoria);

  const marcasSeleccionadas = [
    ...document.querySelectorAll(".marca:checked"),
  ].map((cb) => cb.dataset.marca);

  const filtrados = productos.filter((p) => {
    const nombreProducto = p.nombre.toLowerCase();

    const categoriaProducto = p.categoria?.nombre.toLowerCase() || "";

    const marcaProducto = p.marca?.nombre.toLowerCase() || "";

    const coincideTexto =
      texto === "" ||
      nombreProducto.includes(texto) ||
      categoriaProducto.includes(texto);

    const coincideCategoria =
    categoriasSeleccionadas.length === 0 ||
    categoriasSeleccionadas.includes("todos") ||
    categoriasSeleccionadas.includes(categoriaProducto);

    const coincideMarca =
      marcasSeleccionadas.length === 0 ||
      marcasSeleccionadas.includes(marcaProducto);

    return coincideTexto && coincideCategoria && coincideMarca;
  });

  renderProductos(filtrados);
}

async function cargarProductos() {
  try {
    const respuesta = await fetch("http://localhost:8080/api/productos");

    productos = await respuesta.json();

    generarCategorias();

    generarMarcas();

    renderProductos(productos);
  } catch (error) {
    console.error("Error crítico al cargar la tienda:", error);
  }
}

document.addEventListener("DOMContentLoaded", cargarProductos);

function renderProductos(lista) {
  const container = document.getElementById("productosContainer");

  if (!container) {
    console.error("ERROR: No encontré el elemento con ID 'productosContainer'");
    return;
  }

  container.innerHTML = "";

  if (!lista || lista.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:40px; color:gray;">No se encontraron productos.</div>`;
    return;
  }

  if (typeof cantidades === "undefined") window.cantidades = {};

  lista.forEach((p) => {
    try {
      if (!p) return;

      // 1. Lógica de Promociones (fuera del card HTML)
      let etiquetaPromoHTML = "";
      if (p.promocion) {
        switch (p.promocion.tipo) {
          case "PORCENTAJE": etiquetaPromoHTML = `<span class="tag-promo porcentaje">-${p.promocion.valor}%</span>`; break;
          case "MONTO": etiquetaPromoHTML = `<span class="tag-promo descuento">S/ -${p.promocion.valor}</span>`; break;
          case "DOSXUNO": etiquetaPromoHTML = `<span class="tag-promo combo-2x1">2x1</span>`; break;
        }
      }

      // 2. Precios
      const esPromo = p.precioFinal && p.precioFinal < p.precio;
      const precioMostrado = esPromo ? p.precioFinal.toFixed(2) : p.precio.toFixed(2);
      
      let precioHTML = esPromo
        ? `<p class="precio-antiguo">S/ ${p.precio.toFixed(2)}</p><p class="precio-promocion">S/ ${precioMostrado}</p>`
        : `<p class="precio">S/ ${p.precio.toFixed(2)}</p>`;

      // Inicializar cantidad si no existe
      if (!cantidades[p.id]) cantidades[p.id] = 1;

      // 3. Crear el elemento
      const card = document.createElement("div");
      card.classList.add("producto-card");
      
      // NOTA: Usar comillas simples para nombres puede causar errores si el nombre las incluye
      // Se recomienda escapar nombres si es posible.
      card.innerHTML = `
        <div class="etiquetas-card">
            <span class="tag-esquina">${p.categoria?.nombre || "General"}</span>
            ${etiquetaPromoHTML}
        </div>
        <div class="card-imagen"><img src="${p.imageUrl || '../img/default.png'}" alt="${p.nombre}"></div>
        <div class="card-info">
            <div class="card-tags"><span class="tag-marca">${p.marca?.nombre || "Sin marca"}</span></div>
            <h3>${p.nombre}</h3>
            <div class="card-bottom">
                <div class="info-extra">${precioHTML}<p class="stock"> Stock: ${p.stock} </p></div>
                <div class="acciones-producto">
                    <div class="selector-cantidad">
                        <button onclick="event.stopPropagation(); cambiarCantidad(-1, ${p.id});">-</button>
                        <span id="cantidad-${p.id}">${cantidades[p.id]}</span>
                        <button onclick="event.stopPropagation(); cambiarCantidad(1, ${p.id});">+</button>
                    </div>
                    <button class="btn-agregar" onclick="event.stopPropagation(); agregarAlCarrito(${p.id}, cantidades[${p.id}]);">
                        Agregar
                    </button>
                </div>
            </div>
        </div>
      `;

      card.addEventListener("click", () => verDetalle(p));
      container.appendChild(card);
    } catch (e) {
      console.error("Error dibujando producto ID " + p.id, e);
    }
  });
}

function verDetalle(p) {
  const container = document.getElementById("modal-content-body");
  if (!container) return;

  const imagen = p.imageUrl || "../img/default.png";

  // 🌟 CORRECCIÓN: Si no hay precio de oferta, mostramos el precio normal de forma segura
  let precioModalHTML = "";
  if (p.precioFinal && p.precioFinal < p.precio) {
    precioModalHTML = `
      <p class="precio-antiguo">S/ ${p.precio.toFixed(2)}</p>
      <br>
      <p class="precio-oferta">S/ ${p.precioFinal.toFixed(2)}</p>
    `;
  } else {
    precioModalHTML = `
      <p class="precio-oferta">S/ ${p.precio.toFixed(2)}</p>
    `;
  }

  container.innerHTML = `
        <div class="container-fluid">
            <div class="row">
                <div class="col-md-6 p-4 d-flex align-items-center justify-content-center">
                    <img src="${imagen}" class="img-fluid" style="max-height: 380px;" alt="${p.nombre}">
                </div>

                <div class="col-md-6 p-4">
                    <p class="text-success mb-1 fw-bold">
                        ${p.marca ? p.marca.nombre : "Marca"}
                    </p>

                    <h3 class="fw-bold mb-3">${p.nombre}</h3>

                    <div class="mb-3">
                        ${precioModalHTML}
                    </div>

                    <p class="small text-muted mb-2">Seleccione las cantidades</p>

                    <div class="mb-4">
                        <label class="small fw-bold d-block mb-2">Cantidad</label>
                        <div class="selector-cantidad">
                            <button type="button" onclick="cambiarCantidad(-1)">-</button>
                            <input type="text" id="cantidadProducto" value="1" readonly>
                            <button type="button" onclick="cambiarCantidad(1)">+</button>
                        </div>
                    </div>

                    <button class="btn btn-dark w-100 rounded-0 py-2 mb-4" 
                            onclick="agregarAlCarrito(${p.id}, parseInt(document.getElementById('cantidadProducto').value))">
                        Agregar al carrito
                    </button>

                    <div class="border-top pt-3">
                        <p class="fw-bold small mb-1">Descripción del producto:</p>
                        <p class="text-muted" style="font-size: 0.85rem;">
                            ${p.descripcion || "Sin descripción disponible."}
                        </p>
                        <p class="small">
                            <strong>Origen:</strong> ${p.pais || p.país || "No especificado"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;

  const modalElement = document.getElementById("productModal");
  const myModal = new bootstrap.Modal(modalElement);
  myModal.show();
}

function generarCategorias() {
  const contenedor = document.getElementById("contenedorCategorias");

  if (!contenedor) return;

  const categoriasUnicas = [
    ...new Set(productos.map((p) => p.categoria?.nombre).filter(Boolean)),
  ];

  contenedor.innerHTML = `
        <label>
            <input
                type="checkbox"
                class="categoria"
                data-categoria="todos">
            Todos los productos
        </label>
    `;

  categoriasUnicas.forEach((categoria) => {
    contenedor.innerHTML += `
            <label>

                <input
                    type="checkbox"
                    class="categoria"
                    data-categoria="${categoria.toLowerCase()}">

                ${categoria}

            </label>
        `;
  });

  document.querySelectorAll(".categoria").forEach((cb) => {
    cb.addEventListener("change", function () {
      document.querySelectorAll(".categoria").forEach((x) => {
        if (x !== this) x.checked = false;
      });

      aplicarFiltros();
    });
  });
}

function generarMarcas() {
  const contenedor = document.getElementById("contenedorMarcas");

  if (!contenedor) return;

  const marcasUnicas = [
    ...new Set(productos.filter((p) => p.marca).map((p) => p.marca.nombre)),
  ];

  contenedor.innerHTML = "";

  contenedor.innerHTML += `
        <label>

            <input
                type="checkbox"
                class="marca"
                data-marca="todas"
                checked>

            Todas

        </label>
    `;

  marcasUnicas.forEach((marca) => {
    contenedor.innerHTML += `

            <label>

                <input
                    type="checkbox"
                    class="marca"
                    data-marca="${marca.toLowerCase()}">

                ${marca}

            </label>

        `;
  });

  document.querySelectorAll(".marca").forEach((cb) => {
    cb.addEventListener("change", function () {
      document.querySelectorAll(".marca").forEach((c) => {
        if (c !== this) c.checked = false;
      });

      aplicarFiltros();
    });
  });
}

function cambiarCantidad(valor, idProducto = null) {
  if (idProducto != null) {
    if (!cantidades[idProducto]) {
      cantidades[idProducto] = 1;
    }

    cantidades[idProducto] += valor;

    if (cantidades[idProducto] < 1) {
      cantidades[idProducto] = 1;
    }

    document.getElementById(`cantidad-${idProducto}`).innerText =
      cantidades[idProducto];

    return;
  }

  const input = document.getElementById("cantidadProducto");

  let cantidad = parseInt(input.value);

  cantidad += valor;

  if (cantidad < 1) {
    cantidad = 1;
  }

  input.value = cantidad;
}

async function agregarAlCarrito(idProducto, cantidad = 1) {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    mostrarLoginRequerido();
    return;
  }

  try {
    const respuesta = await fetch("http://localhost:8080/api/carrito/agregar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        usuario: { id: usuario.id },
        producto: { id: idProducto },
        cantidad: cantidad,
      }),
    });

    if (!respuesta.ok) {
      throw new Error("Error al agregar producto");
    }

    const Toast = Swal.mixin({
      toast: true,
      position: "top-end", // Aparece en la esquina superior derecha
      showConfirmButton: false,
      timer: 2000, // Se cierra automáticamente en 2 segundos
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon: "success",
      title: "Producto agregado al carrito",
    });

    actualizarContador();
  } catch (error) {
    console.error(error);

    Swal.fire({
      icon: "error",
      title: "No se pudo agregar",
      text: "Hubo un problema al comunicar con el servidor.",
      confirmButtonColor: "#dc3545",
    });
  }
}

async function actualizarContador() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) return;

  try {
    const respuesta = await fetch(
      `http://localhost:8080/api/carrito/${usuario.id}`,
    );

    if (!respuesta.ok) {
      throw new Error("No se pudo obtener el contador del carrito");
    }

    const carrito = await respuesta.json();

    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

    const contador = document.getElementById("contador-carrito");

    contador.textContent = totalItems;
  } catch (e) {
    console.error(e);
  }
}

document.addEventListener("DOMContentLoaded", actualizarContador);
