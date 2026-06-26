function mostrarDashboard() {
  document.getElementById("contenido").innerHTML = `
        <h1>Dashboard</h1>

        <div class="cards">

            <h3>Productos: 0</h3>

            <h3>Usuarios: 0</h3>

            <h3>Compras: 0</h3>

        </div>
    `;
}

async function mostrarProductos() {
  try {
    const respuesta = await fetch("http://localhost:8080/api/productos");

    const productos = await respuesta.json();

    let filas = "";

    productos.forEach((producto) => {
      filas += `
                <tr>
                    <td>${producto.id}</td>
                    <td>${producto.nombre}</td>
                    <td>S/${producto.precio}</td>
                    <td>${producto.stock}</td>

                    <td>
                        <button>
                            Editar
                        </button>
                    </td>

                    <td>
                        <button>
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;
    });

    document.getElementById("contenido").innerHTML = `

            <h1>Productos</h1>

            <button>
                Nuevo Producto
            </button>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Editar</th>
                        <th>Eliminar</th>
                    </tr>

                </thead>

                <tbody>

                    ${filas}

                </tbody>

            </table>
        `;
  } catch (error) {
    console.error(error);
  }
}

function mostrarUsuarios() {
  document.getElementById("contenido").innerHTML = `
        <h1>Usuarios</h1>
    `;
}

async function mostrarProductos() {
  const respuesta = await fetch("http://localhost:8080/api/productos");

  const productos = await respuesta.json();

  let html = `
        <h2>Productos</h2>

        <button onclick="abrirModalProducto()">
            Nuevo Producto
        </button>

        <table>

            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
            </tr>
    `;

  productos.forEach((producto) => {
    html += `
            <tr>

                <td>${producto.id}</td>

                <td>${producto.nombre}</td>

                <td>S/${producto.precio}</td>

                <td>${producto.stock}</td>

                <td>

                    <button
                        <button onclick="editarProducto(${producto.id})">Editar
                    </button>

                    <button
                        onclick="eliminarProducto(${producto.id})">Eliminar
                    </button>

                </td>

            </tr>
        `;
  });

  html += `</table>`;

  document.getElementById("contenido").innerHTML = html;
}

function cerrarSesion() {
  localStorage.removeItem("usuario");

  window.location.href = "../index.html";
}

async function abrirModalProducto() {
  await cargarCategorias();

  await cargarMarcas();

  document.getElementById("idProducto").value = "";

  document.getElementById("modalProducto").style.display = "flex";
}

function cerrarModalProducto() {
  document.getElementById("modalProducto").style.display = "none";
}

async function cargarCategorias() {
  const respuesta = await fetch("http://localhost:8080/api/categorias");

  const categorias = await respuesta.json();

  const select = document.getElementById("categoriaProducto");

  select.innerHTML = "";

  categorias.forEach((categoria) => {
    select.innerHTML += `
            <option value="${categoria.id}">
                ${categoria.nombre}
            </option>
        `;
  });
}

async function cargarMarcas() {
  const respuesta = await fetch("http://localhost:8080/api/marcas");

  const marcas = await respuesta.json();

  const select = document.getElementById("marcaProducto");

  select.innerHTML = "";

  marcas.forEach((marca) => {
    select.innerHTML += `
            <option value="${marca.id}">
                ${marca.nombre}
            </option>
        `;
  });
}

async function guardarProducto() {
  const id = document.getElementById("idProducto").value;

  const boton = document.getElementById("btnGuardarProducto");

  boton.disabled = true;
  boton.textContent = "Guardando...";

  const producto = {
    nombre: document.getElementById("nombreProducto").value,

    precio: parseFloat(document.getElementById("precioProducto").value),

    pais: document.getElementById("paisProducto").value,

    stock: parseInt(document.getElementById("stockProducto").value),

    descripcion: document.getElementById("descripcionProducto").value,

    imageUrl: document.getElementById("imagenProducto").value,

    categoria: {
      id: parseInt(document.getElementById("categoriaProducto").value),
    },

    marca: {
      id: parseInt(document.getElementById("marcaProducto").value),
    },
  };

  const url = id
    ? `http://localhost:8080/api/productos/${id}`
    : "http://localhost:8080/api/productos";

  const metodo = id ? "PUT" : "POST";

  try {
    const respuesta = await fetch(url, {
      method: metodo,

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(producto),
    });

    if (!respuesta.ok) {
      throw new Error("Error al guardar");
    }

    alert(id ? "Producto actualizado" : "Producto guardado");

    cerrarModalProducto();

    mostrarProductos();
  } catch (error) {
    console.error(error);

    alert("No se pudo guardar");
  } finally {
    boton.disabled = false;

    boton.textContent = "Guardar";
  }
}

async function editarProducto(id) {
  try {
    await cargarCategorias();

    await cargarMarcas();

    const respuesta = await fetch("http://localhost:8080/api/productos");

    const productos = await respuesta.json();

    const producto = productos.find((p) => p.id === id);

    if (!producto) {
      alert("Producto no encontrado");

      return;
    }

    document.getElementById("idProducto").value = producto.id;

    document.getElementById("nombreProducto").value = producto.nombre;

    document.getElementById("precioProducto").value = producto.precio;

    document.getElementById("paisProducto").value = producto.pais;

    document.getElementById("stockProducto").value = producto.stock;

    document.getElementById("descripcionProducto").value = producto.descripcion;

    document.getElementById("imagenProducto").value = producto.imageUrl;

    document.getElementById("categoriaProducto").value = producto.categoria.id;

    document.getElementById("marcaProducto").value = producto.marca.id;

    document.getElementById("modalProducto").style.display = "flex";
  } catch (error) {
    console.error(error);

    alert("Error al cargar producto");
  }
}

async function eliminarProducto(id) {
  if (!confirm("¿Deseas eliminar este producto?")) {
    return;
  }

  try {
    const respuesta = await fetch(`http://localhost:8080/api/productos/${id}`, {
      method: "DELETE",
    });

    if (!respuesta.ok) {
      throw new Error("Error al eliminar");
    }

    alert("Producto eliminado correctamente");

    mostrarProductos();
  } catch (error) {
    console.error(error);

    alert("No se pudo eliminar el producto");
  }
}

async function mostrarUsuarios() {
  try {
    const respuesta = await fetch("http://localhost:8080/api/usuarios");

    const usuarios = await respuesta.json();

    let html = `
            <h2>Usuarios</h2>

            <table>

                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                </tr>
        `;

    usuarios.forEach((usuario) => {
      html += `
                <tr>

                    <td>${usuario.id}</td>

                    <td>${usuario.nombre}</td>

                    <td>${usuario.correo}</td>

                    <td>${usuario.rol}</td>

                </tr>
            `;
    });

    html += `</table>`;

    document.getElementById("contenido").innerHTML = html;
  } catch (error) {
    console.error(error);

    alert("Error al cargar usuarios");
  }
}

async function mostrarCompras() {
  try {
    const respuesta = await fetch("http://localhost:8080/api/compras");
    const compras = await respuesta.json();

    // 1. Inicializamos la variable html con la apertura de la tabla
    let html = `
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Total</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
    `;

    // 2. Iteramos sobre el array de compras
    compras.forEach((compra) => {
      let estadoTexto = "";

      switch (compra.estado) {
        case 1:
          estadoTexto = "Pagado";
          break;
        case 2:
          estadoTexto = "Enviado";
          break;
        case 3:
          estadoTexto = "Recibido";
          break;
        default:
          estadoTexto = "Desconocido";
      }

      // 3. Concatenamos cada fila usando los datos de 'compra' y 'estadoTexto'
      html += `
        <tr>
          <td>${compra.id}</td>
          <td>${compra.usuario.nombre}</td>
          <td>S/ ${compra.total.toFixed(2)}</td>
          <td>${estadoTexto}</td>
          <td>${new Date(compra.fecha).toLocaleString()}</td>
          <td>
            ${
              compra.estado === 1
                ? `<button onclick="marcarEnviado(${compra.id})">Enviar</button>`
                : ""
            }
            ${
              compra.estado === 2
                ? `<button onclick="marcarRecibido(${compra.id})">Recibido</button>`
                : ""
            }
          </td>
        </tr>
      `;
    });

    // 4. Cerramos las etiquetas de la tabla
    html += `
        </tbody>
      </table>
    `;

    // 5. Inyectamos en el DOM
    document.getElementById("contenido").innerHTML = html;
  } catch (error) {
    console.error(error);
    alert("Error al cargar compras");
  }
}

async function marcarEnviado(id) {
  await fetch(`http://localhost:8080/api/compras/${id}/enviar`, {
    method: "PUT",
  });
  await mostrarCompras();
}

async function marcarRecibido(id) {
  await fetch(`http://localhost:8080/api/compras/${id}/recibir`, {
    method: "PUT",
  });
  await mostrarCompras();
}

async function mostrarPromociones() {
  try {
    const respuestaProductos = await fetch(
      "http://localhost:8080/api/productos",
    );

    window.productosPromo = await respuestaProductos.json();

    const respuesta = await fetch("http://localhost:8080/api/promociones");

    const promociones = await respuesta.json();

    let html = `

    <h2>
        Promociones
    </h2>

    <div class="mb-3">

        <input
            type="text"
            id="promoNombre"
            placeholder="Nombre promoción"
        >

        <div style="position:relative;">

        <input
            type="text"
            id="buscarProductoPromo"
            placeholder="Buscar producto..."
            onkeyup="filtrarProductosPromo()"
        >

        <div
            id="listaProductosPromo"
            class="lista-productos-promo"
        ></div>

        </div>

        <input
            type="hidden"
            id="promoProducto"
        >

        <select id="promoTipo">

            <option value="PORCENTAJE">
                Porcentaje
            </option>

            <option value="MONTO">
                Monto
            </option>

            <option value="DOSXUNO">
                2x1
            </option>

        </select>

        <input
            type="number"
            id="promoValor"
            placeholder="Valor"
        >

        <button onclick="crearPromocion()">
            Agregar Promoción
        </button>

    </div>

    <table>

        <tr>

            <th>ID</th>

            <th>Nombre</th>

            <th>Producto</th>

            <th>Tipo</th>

            <th>Valor</th>

            <th>Estado</th>

            <th>Acciones</th>

        </tr>
`;

    promociones.forEach((promo) => {
      let valorMostrar = "";

      switch (promo.tipo) {
        case "PORCENTAJE":
          valorMostrar = promo.valor + "%";

          break;

        case "MONTO":
          valorMostrar = "S/ " + promo.valor;

          break;

        case "DOSXUNO":
          valorMostrar = "2x1";

          break;
      }

      html += `

                <tr>

                    <td>
                        ${promo.id}
                    </td>

                    <td>
                        ${promo.nombre}
                    </td>

                    <td>
                        ${promo.producto.nombre}
                    </td>

                    <td>
                        ${promo.tipo}
                    </td>

                    <td>
                        ${valorMostrar}
                    </td>

                    <td>
                        ${promo.activa ? "Activa" : "Inactiva"}
                    </td>
                    <td>

                    <button
                    onclick="eliminarPromocion(${promo.id})">

                      Eliminar

                    </button>

                    </td>
                </tr>
            `;
    });

    html += `
            </table>
        `;

    document.getElementById("contenido").innerHTML = html;
  } catch (error) {
    console.error(error);

    alert("Error al cargar promociones");
  }
}

function filtrarProductosPromo() {
  const texto = document
    .getElementById("buscarProductoPromo")
    .value.toLowerCase();

  const lista = document.getElementById("listaProductosPromo");

  lista.innerHTML = "";

  if (texto.length < 1) {
    lista.style.display = "none";
    return;
  }

  const resultados = productosPromo.filter((p) =>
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

  const valor = parseFloat(document.getElementById("promoValor").value);

  if (!nombre || !productoId) {
    alert("Complete los datos");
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
      throw new Error();
    }

    alert("Promoción creada");

    // Limpiar formulario
    document.getElementById("promoNombre").value = "";

    document.getElementById("promoProducto").value = "";

    document.getElementById("buscarProductoPromo").value = "";

    document.getElementById("promoValor").value = "";

    // Recargar tabla automáticamente
    await mostrarPromociones();
  } catch (error) {
    console.error(error);

    alert("Error al crear promoción");
  }
}

async function eliminarPromocion(id) {
  if (!confirm("¿Eliminar promoción?")) {
    return;
  }

  await fetch(`http://localhost:8080/api/promociones/${id}`, {
    method: "DELETE",
  });

  mostrarPromociones();
}

function abrirModalMarca() {
  document.getElementById("modalMarca").style.display = "flex";
}

function cerrarModalMarca() {
  document.getElementById("modalMarca").style.display = "none";
}

async function guardarMarca() {
  const nombre = document.getElementById("nombreMarca").value;

  await fetch("http://localhost:8080/api/marcas", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nombre,
    }),
  });

  await cargarMarcas();

  cerrarModalMarca();
}
