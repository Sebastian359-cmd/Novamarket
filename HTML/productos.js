const API = "http://localhost:8080/api/productos";
let productos = [];

document.addEventListener("DOMContentLoaded", () => {

    cargarProductos();

    const input = document.getElementById("buscar");

    if (input) {

        input.addEventListener("input", () => aplicarFiltros());
    }

    document.querySelectorAll(".categoria").forEach(checkbox => {

        checkbox.addEventListener("change", function () {

            // Desmarca las demás categorías
            document.querySelectorAll(".categoria").forEach(cb => {

                // Si NO es el checkbox actual
                if (cb !== this) {
                    cb.checked = false;
                }
            });

            aplicarFiltros();
        });
    });

    document.querySelectorAll(".marca").forEach(checkbox => {

        checkbox.addEventListener("change", function () {

            document.querySelectorAll(".marca").forEach(cb => {

                if (cb !== this) {
                    cb.checked = false;
                }
            });

            aplicarFiltros();
        });
    });
});


function aplicarFiltros() {

    const texto = document.getElementById("buscar")?.value.toLowerCase().trim() || "";

    const categoriasSeleccionadas = [...document.querySelectorAll(".categoria:checked")]
        .map(cb => cb.parentElement.textContent.trim().toLowerCase());

    const marcasSeleccionadas = [...document.querySelectorAll(".marca:checked")]
        .map(cb => cb.parentElement.textContent.trim().toLowerCase());

    const filtrados = productos.filter(p => {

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

        .then(res => res.json())

        .then(data => {

            productos = data;

            renderProductos(productos);
        })

        .catch(err => console.error("Error al cargar productos:", err));
}


function renderProductos(lista) {

    // Contenedor donde van las cards
    const container = document.getElementById("productosContainer");

    if (!container) return;

    // Limpiar contenedor
    container.innerHTML = "";

    if (lista.length === 0) {

        container.innerHTML = `
            <div style="text-align:center; padding:40px; color:gray;">
                No se encontraron productos.
            </div>
        `;

        return;
    }

    lista.forEach(p => {

        const card = document.createElement("div");

        card.classList.add("producto-card");

        const imagen = p.imageUrl || "../img/default.png";

        card.innerHTML = `
            <span class="tag-esquina">
                ${p.categoria ? p.categoria.nombre : "General"}
            </span>

            <div class="card-imagen">
                <img src="${imagen}" alt="${p.nombre}">
            </div>

            <div class="card-info">

                <div class="card-tags">
                    <span class="tag-marca">
                        ${p.marca ? p.marca.nombre : "Sin marca"}
                    </span>
                </div>

                <h3>${p.nombre}</h3>

                <div class="card-bottom">

                    <div class="info-extra">
                        <p class="precio">
                            S/ ${p.precio.toFixed(2)}
                        </p>

                        <p class="stock">
                            Stock: ${p.stock}
                        </p>
                    </div>

                    <button class="btn-agregar"
    onclick="event.stopPropagation();
             agregarAlCarrito(${p.id})">

    Agregar
</button>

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

                        <span class="text-muted text-decoration-line-through small">
                            S/ ${precioViejo}
                        </span>

                        <br>

                        <span class="text-danger h2 fw-bold">
                            S/ ${p.precio.toFixed(2)}
                        </span>

                    </div>

                    <p class="small text-muted mb-2">
                        Seleccione las cantidades
                    </p>

                    <div class="mb-4">

                        <label class="small fw-bold d-block mb-1">
                            Cantidad
                        </label>

                        <select class="form-select form-select-sm w-50">
                            <option value="1">1 unidad</option>
                            <option value="2">2 unidades</option>
                            <option value="3">3 unidades</option>
                        </select>

                    </div>

                    <button
    class="btn btn-dark w-100 rounded-0 py-2 mb-4"

    onclick="agregarAlCarrito(${p.id})">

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
    const modalElement = document.getElementById('productModal');

    // Crear modal
    const myModal = new bootstrap.Modal(modalElement);

    // Mostrar modal
    myModal.show();
}

// =========================
// AGREGAR PRODUCTO
// =========================

function agregarAlCarrito(idProducto){

    let carrito = JSON.parse(
        localStorage.getItem("carrito")
    ) || [];

    // Buscar producto
    const producto = productos.find(
        p => p.id === idProducto
    );

    if(!producto) return;

    // Verificar si ya existe
    const existe = carrito.find(
        item => item.id === idProducto
    );

    if(existe){

        existe.cantidad++;

    }else{

        carrito.push({

            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imageUrl: producto.imageUrl,
            cantidad: 1
        });
    }

    // Guardar
    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    actualizarContador();

    alert("Producto agregado");
}

// =========================
// CONTADOR
// =========================

function actualizarContador(){

    const contador =
        document.querySelector(
            ".contador-carrito"
        );

    if(!contador) return;

    let carrito = JSON.parse(
        localStorage.getItem("carrito")
    ) || [];

    let total = 0;

    carrito.forEach(item => {

        total += item.cantidad;
    });

    contador.innerHTML = total;
}

// =========================
// INICIAR CONTADOR
// =========================

document.addEventListener(
    "DOMContentLoaded",
    actualizarContador
);