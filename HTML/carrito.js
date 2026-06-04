// =========================
// CARGAR CARRITO
// =========================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// =========================
// CONTENEDOR
// =========================

const contenedor = document.getElementById("contenidoCarrito");

function renderCarrito() {
  if (!contenedor) return;

  if (carrito.length === 0) {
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

  carrito.forEach((p, index) => {
    const subtotal = p.precio * p.cantidad;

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

             <div>
             <div class="fila">
             <h2> Resumen </h2>
             <span> Productos </span> <span> ${carrito.length} 
             </span> </div> <!-- DIRECCION --> <div class="mt-3">
              <label class="form-label"> Dirección </label>
               <input type="text" class="form-control" id="direccion" placeholder="Ingrese dirección" >
                </div> 
                <!-- DECORATOR --> 
                <div class="mt-3"> 
                <label class="form-label"> 
                Tipo de entrega </label> 
                <select
    class="form-select"
    id="tipoEnvio"
    onchange="calcularTotal(${total})"
>
                 <option value="tienda">
    Recojo en tienda (S/ 0)
</option>

<option value="normal">
    Envío normal (S/ 15)
</option>

<option value="express">
    Envío express (S/ 30)
</option>
                   </select> </div>

                    <!-- FACTORY --> 
                    <div class="mt-3">
                    <label class="form-label"> Método de pago </label>
                     <select
    class="form-select"
    id="metodoPago"
    onchange="calcularTotal(${total})"
>
                      <option value="yape"> Yape </option> 
                      <option value="tarjeta">

    Tarjeta (+5%)

</option>
                       <option value="efectivo"> Efectivo </option> 
                       </select> </div>
                        <!-- TOTAL --> 
                        <div class="fila total mt-4">
                         <span> Total </span> <span id="totalFinal">
                          S/ ${total.toFixed(2)} </span> 
                          </div>
                           <button
          class="btn-comprar" onclick="finalizarCompra(${total})">

          Finalizar compra

                </button>
                             </div>
    `;

  actualizarContador();
}

// =========================
// AUMENTAR
// =========================

function aumentarCantidad(index) {
  carrito[index].cantidad++;

  guardar();
}

// =========================
// DISMINUIR
// =========================

function disminuirCantidad(index) {
  if (carrito[index].cantidad > 1) {
    carrito[index].cantidad--;
  } else {
    carrito.splice(index, 1);
  }

  guardar();
}

// =========================
// ELIMINAR
// =========================

function eliminarProducto(index) {
  carrito.splice(index, 1);

  guardar();
}

// =========================
// GUARDAR
// =========================

function guardar() {
  localStorage.setItem("carrito", JSON.stringify(carrito));

  renderCarrito();
}

// =========================
// CONTADOR
// =========================

function actualizarContador() {
  const contador = document.querySelector(".contador-carrito");

  if (!contador) return;

  let total = 0;

  carrito.forEach((item) => {
    total += item.cantidad;
  });

  contador.innerHTML = total;
}

// =========================
// INICIAR
// =========================

renderCarrito();

// =========================
// FINALIZAR COMPRA
// =========================

async function calcularTotal(totalBase) {
  const metodo = document.getElementById("metodoPago").value;

  const envio = document.getElementById("tipoEnvio").value;

  try {
    const response = await fetch(
      "http://localhost:8080/api/pago",

      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          metodo: metodo,

          total: totalBase,

          envio: envio,
        }),
      },
    );

    const resultado = await response.json();

    document.getElementById("totalFinal").innerHTML = `S/ ${resultado.total}`;
  } catch (error) {
    console.log(error);
  }
}

async function finalizarCompra(totalBase){

    const metodo =

        document.getElementById(
            "metodoPago"
        ).value;

    const envio =

        document.getElementById(
            "tipoEnvio"
        ).value;

    try{

        const response = await fetch(

            "http://localhost:8080/api/pago",

            {

                method: "POST",

                headers:{

                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({

                    metodo: metodo,

                    total: totalBase,

                    envio: envio
                })
            }
        );

        const resultado =
            await response.json();

        alert(

            "Compra finalizada\n\n" +

            "Método: " +
            resultado.metodo +

            "\nEnvío: " +
            resultado.envio +

            "\nTotal: S/ " +
            resultado.total
        );

    }catch(error){

        console.log(error);

        alert(
            "Error al procesar compra"
        );
    }
}