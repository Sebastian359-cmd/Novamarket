// =========================
// CARGAR CARRITO
// =========================

let carrito = JSON.parse(
    localStorage.getItem("carrito")
) || [];

// =========================
// CONTENEDOR
// =========================

const contenedor =
    document.getElementById(
        "contenidoCarrito"
    );

// =========================
// RENDER
// =========================

function renderCarrito(){

    if(!contenedor) return;

    if(carrito.length === 0){

        contenedor.innerHTML = `

            <div class="vacio">

                <h2>
                    Tu carrito está vacío
                </h2>

                <p>
                    Agrega productos desde la tienda
                </p>

                <a href="tienda.html"
                   class="btn btn-success mt-3">

                    Ir a tienda

                </a>

            </div>
        `;

        actualizarContador();

        return;
    }

    let total = 0;

    let htmlProductos = "";

    carrito.forEach((p,index) => {

        const subtotal =
            p.precio * p.cantidad;

        total += subtotal;

        htmlProductos += `

            <div class="producto-carrito">

                <img src="${p.imageUrl}"
                     alt="${p.nombre}">

                <div class="info-producto">

                    <h3>
                        ${p.nombre}
                    </h3>

                    <p class="precio">
                        S/ ${p.precio.toFixed(2)}
                    </p>

                    <div class="cantidad">

                        <button onclick="disminuirCantidad(${index})">
                            -
                        </button>

                        <span>
                            ${p.cantidad}
                        </span>

                        <button onclick="aumentarCantidad(${index})">
                            +
                        </button>

                    </div>

                    <p class="mt-3">

                        Subtotal:

                        <strong>
                            S/ ${subtotal.toFixed(2)}
                        </strong>

                    </p>

                    <button class="btn-eliminar"
                            onclick="eliminarProducto(${index})">

                        Eliminar

                    </button>

                </div>

            </div>
        `;
    });

    contenedor.innerHTML = `

        <div class="carrito-layout">

            <div class="lista-productos">

                ${htmlProductos}

            </div>

            <div class="resumen">

                <h2>
                    Resumen
                </h2>

                <div class="fila">

                    <span>
                        Productos
                    </span>

                    <span>
                        ${carrito.length}
                    </span>

                </div>

                <div class="fila total">

                    <span>
                        Total
                    </span>

                    <span>
                        S/ ${total.toFixed(2)}
                    </span>

                </div>

                <button class="btn-comprar">

                    Finalizar compra

                </button>

            </div>

        </div>
    `;

    actualizarContador();
}

// =========================
// AUMENTAR
// =========================

function aumentarCantidad(index){

    carrito[index].cantidad++;

    guardar();
}

// =========================
// DISMINUIR
// =========================

function disminuirCantidad(index){

    if(carrito[index].cantidad > 1){

        carrito[index].cantidad--;

    }else{

        carrito.splice(index,1);
    }

    guardar();
}

// =========================
// ELIMINAR
// =========================

function eliminarProducto(index){

    carrito.splice(index,1);

    guardar();
}

// =========================
// GUARDAR
// =========================

function guardar(){

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    renderCarrito();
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

    let total = 0;

    carrito.forEach(item => {

        total += item.cantidad;
    });

    contador.innerHTML = total;
}

// =========================
// INICIAR
// =========================

renderCarrito();