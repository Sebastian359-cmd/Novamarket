function mostrarDashboard(){

    document.getElementById("contenido").innerHTML = `
        <h1>Dashboard</h1>

        <div class="cards">

            <h3>Productos: 0</h3>

            <h3>Usuarios: 0</h3>

            <h3>Compras: 0</h3>

        </div>
    `;
}

async function mostrarProductos(){

    try{

        const respuesta =
        await fetch(
            "http://localhost:8080/api/productos"
        );

        const productos =
        await respuesta.json();

        let filas = "";

        productos.forEach(producto => {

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

    }catch(error){

        console.error(error);

    }
}

function mostrarUsuarios(){

    document.getElementById("contenido").innerHTML = `
        <h1>Usuarios</h1>
    `;
}

function mostrarCompras(){

    document.getElementById("contenido").innerHTML = `
        <h1>Compras</h1>
    `;
}

async function mostrarProductos() {

    const respuesta =
        await fetch(
            "http://localhost:8080/api/productos"
        );

    const productos =
        await respuesta.json();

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

    productos.forEach(producto => {

        html += `
            <tr>

                <td>${producto.id}</td>

                <td>${producto.nombre}</td>

                <td>S/${producto.precio}</td>

                <td>${producto.stock}</td>

                <td>

                    <button
                        onclick="editarProducto(${producto.id})"
                    >
                        Editar
                    </button>

                    <button
                        onclick="eliminarProducto(${producto.id})"
                    >
                        Eliminar
                    </button>

                </td>

            </tr>
        `;
    });

    html += `</table>`;

    document.getElementById("contenido")
        .innerHTML = html;
}

function cerrarSesion(){

    localStorage.removeItem("usuario");

    window.location.href = "../index.html";
}

async function abrirModalProducto() {

    await cargarCategorias();

    await cargarMarcas();

    document.getElementById(
        "modalProducto"
    ).style.display = "flex";
}

function cerrarModalProducto(){

    document.getElementById(
        "modalProducto"
    ).style.display = "none";
}

async function cargarCategorias() {

    const respuesta = await fetch(
        "http://localhost:8080/api/categorias"
    );

    const categorias = await respuesta.json();

    const select =
        document.getElementById(
            "categoriaProducto"
        );

    select.innerHTML = "";

    categorias.forEach(categoria => {

        select.innerHTML += `
            <option value="${categoria.id}">
                ${categoria.nombre}
            </option>
        `;
    });
}

async function cargarMarcas() {

    const respuesta = await fetch(
        "http://localhost:8080/api/marcas"
    );

    const marcas = await respuesta.json();

    const select =
        document.getElementById(
            "marcaProducto"
        );

    select.innerHTML = "";

    marcas.forEach(marca => {

        select.innerHTML += `
            <option value="${marca.id}">
                ${marca.nombre}
            </option>
        `;
    });
}

async function guardarProducto() {

    const nombre =
        document.getElementById("nombreProducto").value;

    const precio =
        parseFloat(
            document.getElementById("precioProducto").value
        );

    const pais =
        document.getElementById("paisProducto").value;

    const stock =
        parseInt(
            document.getElementById("stockProducto").value
        );

    const descripcion =
        document.getElementById("descripcionProducto").value;

    const imageUrl =
        document.getElementById("imagenProducto").value;

    const categoriaId =
        parseInt(
            document.getElementById("categoriaProducto").value
        );

    const marcaId =
        parseInt(
            document.getElementById("marcaProducto").value
        );

    const producto = {

        nombre,
        precio,
        pais,
        stock,
        descripcion,
        imageUrl,

        categoria: {
            id: categoriaId
        },

        marca: {
            id: marcaId
        }
    };

    try {

        const respuesta =
            await fetch(
                "http://localhost:8080/api/productos",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(producto)
                }
            );

        if (!respuesta.ok) {

            throw new Error(
                "Error al guardar"
            );
        }

        cerrarModalProducto();

        mostrarProductos();

    } catch (error) {

        console.error(error);

        alert(
            "No se pudo guardar el producto"
        );
    }
}


function abrirModalMarca() {

    document.getElementById(
        "modalMarca"
    ).style.display = "flex";
}

function cerrarModalMarca() {

    document.getElementById(
        "modalMarca"
    ).style.display = "none";
}

async function guardarMarca(){

    const nombre =
        document.getElementById("nombreMarca").value;

    await fetch(
        "http://localhost:8080/api/marcas",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre
            })
        }
    );

    await cargarMarcas();

    cerrarModalMarca();
}