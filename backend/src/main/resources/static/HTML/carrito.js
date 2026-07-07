let carrito = [];
let totalCalculado = null;

const contenedor = document.getElementById("contenidoCarrito");

async function cargarCarrito() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  if (!usuario) return;

  try {
    const respuesta = await fetch(
      `http://localhost:8080/api/carrito/${usuario.id}`,
    );

    if (!respuesta.ok) {
      throw new Error("Error en el servidor al traer el carrito");
    }

    carrito = await respuesta.json();

    renderCarrito(carrito);
  } catch (error) {
    console.error(error);
    carrito = [];
    renderCarrito(carrito);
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
    const precioMostrar = p.producto.precioFinal ?? p.producto.precio;

    let subtotal;

    if (p.producto.promocion?.tipo === "DOSXUNO") {
      const pagados = Math.floor(p.cantidad / 2) + (p.cantidad % 2);

      subtotal = pagados * p.producto.precio;
    } else {
      subtotal = precioMostrar * p.cantidad;
    }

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

    ${
      p.producto.precioFinal && p.producto.precioFinal < p.producto.precio
        ? `
        <span style="
            text-decoration:line-through;
            color:red;
        ">
            S/ ${p.producto.precio.toFixed(2)}
        </span>

        <br>

        <strong style="
            color:#198754;
            font-size:18px;
        ">
            S/ ${p.producto.precioFinal.toFixed(2)}
        </strong>
        `
        : `S/ ${precioMostrar.toFixed(2)}`
    }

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
  carrito[index].cantidad++;

  renderCarrito(carrito);

  try {
    await fetch(`http://localhost:8080/api/carrito/${carrito[index].id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cantidad: carrito[index].cantidad,
      }),
    });
  } catch (e) {
    console.error(e);

    cargarCarrito(); 
  }
}

async function disminuirCantidad(index) {
  if (carrito[index].cantidad > 1) {
    carrito[index].cantidad--;

    renderCarrito(carrito);

    try {
      await fetch(`http://localhost:8080/api/carrito/${carrito[index].id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cantidad: carrito[index].cantidad,
        }),
      });
    } catch (e) {
      cargarCarrito();
    }
  } else {
    await eliminarProducto(index);
  }
}

async function eliminarProducto(index) {
  const item = carrito[index];

  await fetch(`http://localhost:8080/api/carrito/${item.id}`, {
    method: "DELETE",
  });

  cargarCarrito();
}

function actualizarContador() {
  const contador = document.getElementById("contador-carrito");

  if (!contador) return;

  const total = carrito.reduce((s, item) => s + item.cantidad, 0);

  contador.textContent = total;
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
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    mostrarLoginRequerido();
    return;
  }

  const metodo = document.getElementById("metodoPago").value;
  const modal = document.getElementById("modalPago");
  const formulario = document.getElementById("modalPagoFormulario");
  const titulo = document.getElementById("modalPagoTitulo");
  const btnPagar = document.getElementById("btnConfirmarPago");

  let htmlCampos = "";

  switch (metodo) {
    case "yape":
      titulo.innerText = "Pago con Yape";
      htmlCampos = `
        <p style="color: #6c757d; font-size: 14px;">Escanea el QR de la tienda y digita tu código de aprobación.</p>
        <label style="display:block; margin-bottom: 5px;">Código de aprobación (8 dígitos):</label>
        <input type="number" class="form-control" placeholder="Ej. 134567" required maxLength="8">
      `;
      break;
    case "tarjeta":
      titulo.innerText = "Pago con Tarjeta";
      htmlCampos = `
        <div style="margin-bottom: 10px;">
          <label style="display:block; margin-bottom: 5px;">Número de Tarjeta:</label>
          <input type="text" class="form-control" placeholder="0000 0000 0000 0000" required>
        </div>
        <div style="display: flex; gap: 10px;">
          <div style="flex: 1;">
            <label style="display:block; margin-bottom: 5px;">Vencimiento:</label>
            <input type="text" class="form-control" placeholder="MM/AA" required>
          </div>
          <div style="flex: 1;">
            <label style="display:block; margin-bottom: 5px;">CVV:</label>
            <input type="password" class="form-control" placeholder="123" required>
          </div>
        </div>
      `;
      break;
    case "efectivo":
      titulo.innerText = "Pago en Efectivo contra Entrega";
      htmlCampos = `
        <p style="color: #6c757d; font-size: 14px;">Pagarás al repartidor cuando llegue a tu dirección.</p>
        <label style="display:block; margin-bottom: 5px;">¿Con cuánto vas a pagar? (Para vuelto):</label>
        <input type="number" class="form-control" placeholder="Ej. S/ 100.00">
      `;
      break;
  }

  formulario.innerHTML = htmlCampos;

  btnPagar.onclick = () => confirmarYEnviarCompra(totalBase);

  modal.style.display = "flex";
}

async function confirmarYEnviarCompra(totalBase) {
  cerrarModalPago();

  Swal.fire({
    title: "Procesando tu pago...",
    text: "Por favor, no cierres la ventana.",
    allowOutsideClick: false,
    allowEscapeKey: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });

  setTimeout(async () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    try {
      const metodo = document.getElementById("metodoPago").value;
      const envio = document.getElementById("tipoEnvio").value;

      const respuesta = await fetch(
        "http://localhost:8080/api/compras/finalizar",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            usuarioId: usuario.id,
            metodo: metodo,
            envio: envio,
          }),
        },
      );

      if (!respuesta.ok) {
        throw new Error("Error al finalizar compra");
      }

      const compra = await respuesta.json();

      Swal.fire({
        icon: "success",
        title: "¡Compra realizada con éxito!",
        html: `
          <p>Gracias por tu preferencia.</p>
          <ul style="text-align: left; list-style-position: inside; padding: 0;">
            <li><strong>ID Compra:</strong> ${compra.id}</li>
            <li><strong>Total:</strong> S/ ${compra.total.toFixed(2)}</li>
          </ul>
        `,
        confirmButtonColor: "#198754",
      });

      totalCalculado = null;
      await cargarCarrito();
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "No se pudo finalizar la compra. Inténtalo de nuevo.",
        confirmButtonColor: "#dc3545",
      });
    }
  }, 3000);
}

function cerrarModalPago() {
  document.getElementById("modalPago").style.display = "none";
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
