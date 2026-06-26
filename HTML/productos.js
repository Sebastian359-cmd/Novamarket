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
      // Desmarca las demás categorías
      document.querySelectorAll(".categoria").forEach((cb) => {
        // Si NO es el checkbox actual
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
  ].map((cb) => cb.parentElement.textContent.trim().toLowerCase());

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
      categoriasSeleccionadas.includes("todos los productos") ||
      categoriasSeleccionadas.includes(categoriaProducto);

    const coincideMarca =
      marcasSeleccionadas.length === 0 ||
      marcasSeleccionadas.includes(marcaProducto);

    return coincideTexto && coincideCategoria && coincideMarca;
  });

  renderProductos(filtrados);
}

function cargarProductos() {
  fetch(API)
    .then((res) => res.json())

    .then((data) => {
      productos = data;

      generarMarcas();

      renderProductos(productos);
    })

    .catch((err) => console.error("Error al cargar productos:", err));
}

function generarMarcas() {
  const contenedor = document.getElementById("contenedorMarcas");

  if (!contenedor) return;

  const marcasUnicas = [
    ...new Set(productos.filter((p) => p.marca).map((p) => p.marca.nombre)),
  ];

  contenedor.innerHTML = "";

  marcasUnicas.forEach((marca) => {
    contenedor.innerHTML += `

            <label>

                <input
                    type="checkbox"
                    class="marca"
                    data-marca="${marca.toLowerCase()}"
                >

                ${marca}

            </label>

        `;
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
}

function renderProductos(lista) {
  const container = document.getElementById("productosContainer");

  if (!container) return;

  container.innerHTML = "";

  if (lista.length === 0) {
    container.innerHTML = `
      <div style="
          text-align:center;
          padding:40px;
          color:gray;
      ">
          No se encontraron productos.
      </div>
    `;

    return;
  }

  lista.forEach((p) => {
    const card = document.createElement("div");

    card.classList.add("producto-card");

    const imagen = p.imageUrl || "../img/default.png";

    if (!cantidades[p.id]) {
      cantidades[p.id] = 1;
    }

    let precioHTML = "";

    if (p.precioFinal && p.precioFinal < p.precio) {
      precioHTML = `

        <p class="precio-antiguo"> S/ ${p.precio.toFixed(2)} </p>

        <p class="precio-promocion"> S/ ${p.precioFinal.toFixed(2)} </p>

      `;
    } else {
      precioHTML = `
      <p class="precio">
            S/ ${p.precio.toFixed(2)}
        </p>
        `;
    }

    card.innerHTML = `

      <span class="tag-esquina">
          ${p.categoria ? p.categoria.nombre : "General"}
      </span>

      <div class="card-imagen">

          <img src="${imagen}" alt="${p.nombre}">

      </div>

      <div class="card-info">

          <div class="card-tags">

              <span class="tag-marca"> ${p.marca ? p.marca.nombre : "Sin marca"}</span>

          </div>

          <h3>
              ${p.nombre}
          </h3>

          <div class="card-bottom">

              <div class="info-extra">

                  ${precioHTML}

                  <p class="stock"> Stock: ${p.stock} </p>

                        </div>
                        <div class="acciones-producto">
              
                        <div class="selector-cantidad">
                            <button
                                onclick="
                                    event.stopPropagation();
                                    cambiarCantidad(-1, ${p.id});
                                "
                            >
                                -
                            </button>

                            <span id="cantidad-${p.id}">
                                ${cantidades[p.id]}
                            </span>

                            <button
                                onclick="
                                    event.stopPropagation();
                                    cambiarCantidad(1, ${p.id});
                                "
                            >
                                +
                            </button>

                        </div>

                        <button
                            class="btn-agregar"
                            onclick="
                                event.stopPropagation();
                                agregarAlCarrito(
                                    ${p.id},
                                    cantidades[${p.id}]
                                );
                            "
                        >
                            Agregar
                        </button>
          </div>
          </div>
      </div>
    `;

    card.addEventListener("click", () => verDetalle(p));

    container.appendChild(card);
  });
}

function verDetalle(p) {
  const container = document.getElementById("modal-content-body");

  if (!container) return;

  const imagen = p.imageUrl || "../img/default.png";

  const precioViejo = (p.precio * 1.25).toFixed(2);

  container.innerHTML = `
        <div class="container-fluid">

            <div class="row">

                <div class="col-md-6 p-4 d-flex align-items-center justify-content-center">

                    <img src="${imagen}"
                        class="img-fluid"
                        style="max-height: 380px;"
                        alt="${p.nombre}">

                </div>

                <div class="col-md-6 p-4">

                    <p class="text-success mb-1 fw-bold">
                        ${p.marca ? p.marca.nombre : "Marca"}
                    </p>

                    <h3 class="fw-bold mb-3">
                        ${p.nombre}
                    </h3>

                    <div class="mb-3">

                        <p class="precio-antiguo">
                                    S/ ${p.precio.toFixed(2)}
                                    </p>

                        <br>

                        <p class="precio-oferta">
                                S/ ${p.precioFinal.toFixed(2)}
                                    </p>

                    </div>

                    <p class="small text-muted mb-2">
                        Seleccione las cantidades
                    </p>

                    <div class="mb-4">

                        <label class="small fw-bold d-block mb-2">
                            Cantidad
                        </label>

                        <div class="selector-cantidad">

                            <button
                                type="button"
                                onclick="cambiarCantidad(-1)">
                                -
                            </button>

                            <input
                                type="text"
                                id="cantidadProducto"
                                value="1"
                                readonly>

                            <button
                                type="button"
                                onclick="cambiarCantidad(1)">
                                +
                            </button>

                        </div>

                    </div>

                    <button
                        class="btn btn-dark w-100 rounded-0 py-2 mb-4"
                        onclick="agregarAlCarrito(
                            ${p.id},
                            parseInt(document.getElementById('cantidadProducto').value)
                        )">

                        Agregar al carrito

                    </button>


                    <div class="border-top pt-3">

                        <p class="fw-bold small mb-1">
                            Descripción del producto:
                        </p>

                        <p class="text-muted" style="font-size: 0.85rem;">
                            ${p.descripcion || "Sin descripción disponible."}
                        </p>

                        <p class="small">
                            <strong>Origen:</strong>
                            ${p.país || "No especificado"}
                        </p>

                    </div>
                </div>
            </div>
        </div>
    `;

  // Buscar modal Bootstrap
  const modalElement = document.getElementById("productModal");

  // Crear modal
  const myModal = new bootstrap.Modal(modalElement);

  // Mostrar modal
  myModal.show();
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
        usuario: {
          id: usuario.id,
        },

        producto: {
          id: idProducto,
        },

        cantidad: cantidad,
      }),
    });

    if (!respuesta.ok) {
      throw new Error("Error al agregar producto");
    }

    showToast("Producto agregado");

    actualizarContador();
  } catch (error) {
    console.error(error);

    alert("No se pudo agregar al carrito");
  }
}

async function actualizarContador() {
  const contador = document.querySelector(".contador-carrito");

  if (!contador) return;

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    contador.innerHTML = 0;

    return;
  }

  try {
    const respuesta = await fetch(
      `http://localhost:8080/api/carrito/${usuario.id}`,
    );

    const carrito = await respuesta.json();

    let total = 0;

    carrito.forEach((item) => {
      total += item.cantidad;
    });

    contador.innerHTML = total;
  } catch (error) {
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", actualizarContador);
