let carrito = [];
let totalCalculado = null;

const contenedor = document.getElementById("contenidoCarrito");

async function cargarCarrito() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    carrito = [];

    renderCarrito();

    return;
  }

  try {
    const respuesta = await fetch(
      `http://localhost:8080/api/carrito/${usuario.id}`,
    );

    carrito = await respuesta.json();

    renderCarrito();
  } catch (error) {
    console.error(error);
  }
}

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
    const subtotal = p.producto.precio * p.cantidad;

    total += subtotal;

    htmlProductos += `

            <div class="producto-carrito">

                <img src="${p.producto.imageUrl}" 
                alt="${p.producto.nombre}">

                <div class="info-producto">

                    <h3>
                        ${p.producto.nombre}
                    </h3>

                    <p class="precio">
                        S/ ${p.producto.precio.toFixed(2)}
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

async function aumentarCantidad(index) {

    const item = carrito[index];

    await fetch(
        `http://localhost:8080/api/carrito/${item.id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify({
                cantidad:
                    item.cantidad + 1
            })
        }
    );

    cargarCarrito();
}

async function disminuirCantidad(index) {

    const item = carrito[index];

    if(item.cantidad > 1){

        await fetch(
            `http://localhost:8080/api/carrito/${item.id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body: JSON.stringify({
                    cantidad:
                        item.cantidad - 1
                })
            }
        );

    }else{

        await fetch(
            `http://localhost:8080/api/carrito/${item.id}`,
            {
                method: "DELETE"
            }
        );
    }

    cargarCarrito();
}

async function eliminarProducto(index) {

    const item = carrito[index];

    await fetch(
        `http://localhost:8080/api/carrito/${item.id}`,
        {
            method: "DELETE"
        }
    );

    cargarCarrito();
}

async function actualizarContador() {

    const contador =
        document.querySelector(
            ".contador-carrito"
        );

    if (!contador) return;

    const usuario =
        JSON.parse(
            localStorage.getItem("usuario")
        );

    if (!usuario) {

        contador.innerHTML = 0;

        return;
    }

    try {

        const respuesta =
            await fetch(
                `http://localhost:8080/api/carrito/${usuario.id}`
            );

        const carrito =
            await respuesta.json();

        let total = 0;

        carrito.forEach(item => {

            total += item.cantidad;

        });

        contador.innerHTML = total;

    } catch (error) {

        console.error(error);

    }
}

async function calcularTotal(totalBase) {
  const metodo = document.getElementById("metodoPago").value;
  const envio = document.getElementById("tipoEnvio").value;

  try {
    const response = await fetch("http://localhost:8080/api/pago", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        metodo,
        total: totalBase,
        envio,
      }),
    });

    const resultado = await response.json();

    totalCalculado = resultado.total;

    document.getElementById("totalFinal").innerHTML = `S/ ${resultado.total}`;
  } catch (error) {
    console.log(error);
  }
}

async function finalizarCompra(totalBase) {

    const usuario =
        JSON.parse(
            localStorage.getItem("usuario")
        );

    if (!usuario) {

        mostrarLoginRequerido();

        return;
    }

    try {

        const respuesta = await fetch(
    "http://localhost:8080/api/compras/finalizar",
    {
        method: "POST",

        headers: {
            "Content-Type":
                "application/json"
        },

        body: JSON.stringify({

            usuarioId: usuario.id,

            metodo: metodo,

            envio: envio
        })
    }
);

        if(!respuesta.ok){

            throw new Error(
                "Error al finalizar compra"
            );
        }

        const compra =
            await respuesta.json();

        alert(
            `Compra realizada correctamente.
ID Compra: ${compra.id}
Total: S/ ${compra.total}`
        );

        totalCalculado = null;

        await cargarCarrito();

    } catch(error){

        console.error(error);

        alert(
            "No se pudo finalizar la compra"
        );
    }
}

window.abrirRegistro = function () {
  const modal = document.getElementById("modalRegistro");

  if (!modal) return;

  modal.style.display = "flex";
};

window.abrirLogin = function () {
  const modal = document.getElementById("modalLogin");

  if (!modal) return;

  modal.style.display = "flex";
};

cargarCarrito();