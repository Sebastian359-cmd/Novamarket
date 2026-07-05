let listaProductos = [];

async function cargarProductosCache(){

    if(cache.productos != null){
        return;
    }

    const respuesta = await fetch(
        "http://localhost:8080/api/productos"
    );

    cache.productos =
        await respuesta.json();

}

async function cargarProductos() {
  const respuesta = await fetch("http://localhost:8080/api/productos");

  listaProductos = await respuesta.json();
}

async function mostrarProductos() {
  try {
    if (listaProductos.length === 0) {
      Loader.mostrar();
      await cargarProductos();
    }

    const productos = listaProductos;
    let filas = "";

    productos.forEach((producto) => {
      const stockEstilo = producto.stock < 5 
        ? `<strong style="color: #dc3545;">${producto.stock} (Bajo)</strong>` 
        : producto.stock;

      filas += `
        <tr>
          <td><strong>#${producto.id}</strong></td>
          <td>${producto.nombre}</td>
          <td><strong>S/ ${producto.precio.toFixed(2)}</strong></td>
          <td>${stockEstilo}</td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn-accion-secundario" style="padding: 6px 12px; font-size: 12px; border-color: #0d6efd; color: #0d6efd;" onclick="editarProducto(${producto.id})">
                Editar
              </button>
              <button class="btn-tabla-eliminar" onclick="eliminarProducto(${producto.id})">
                Eliminar
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    document.getElementById("contenido").innerHTML = `
    <div class="gestion-seccion">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">Panel de Productos</h2>
        <button class="btn-guardar" style="padding: 10px 16px;" onclick="abrirModalProducto()">
          + Nuevo Producto
        </button>
      </div>
      
      <div class="tabla-contenedor">
        <table class="tabla-admin">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${filas ? filas : '<tr><td colspan="5" style="text-align: center; color: #6c757d;">No hay productos registrados en el catálogo.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
    `;
  } catch (error) {
    console.error(error);
    Notificaciones.error("Error al cargar");
    
    Notificaciones.error("Error de carga", "No se pudo sincronizar el catálogo de productos.");
    
    document.getElementById("contenido").innerHTML = `
      <div style="text-align: center; margin-top: 40px; color: #6c757d;">
        <p>Hubo un problema al cargar esta sección. Por favor, recarga la página.</p>
      </div>
    `;
  } finally {
    Loader.ocultar();
  }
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

    await cargarProductos();

    Notificaciones.exitoCorto(id ? "Producto actualizado" : "Producto guardado");

    cerrarModalProducto();

    mostrarProductos();
  } catch (error) {
    console.error(error);

    Notificaciones.error("No se pudo guardar");
  } finally {
    boton.disabled = false;

    boton.textContent = "Guardar";
  }
}

async function editarProducto(id) {
  try {
    await cargarCategorias();

    await cargarMarcas();

    const producto = listaProductos.find((p) => p.id === id);

    if (!producto) {
      Notificaciones.error("Producto no encontrado");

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

    Notificaciones.error("Error al cargar producto");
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

    Notificaciones.exitoCorto("Producto eliminado correctamente");

    await cargarProductos();

    mostrarProductos();
  } catch (error) {
    console.error(error);

    Notificaciones.error("No se pudo eliminar el producto");
  }
}
