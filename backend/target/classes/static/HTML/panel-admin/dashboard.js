async function mostrarDashboard() {
  try {
    Loader.mostrar();

    await cargarProductosCache();
    await cargarUsuariosCache();
    await cargarComprasCache();
    await cargarPromocionesCache();

    document.getElementById("contenido").innerHTML = `
      <h2>Dashboard</h2>

      <div class="cards-dashboard">
        <div class="card-dashboard">
          <h4>Productos</h4>
          <h2>${cache.productos ? cache.productos.length : 0}</h2>
        </div>

        <div class="card-dashboard">
          <h4>Usuarios</h4>
          <h2>${cache.usuarios ? cache.usuarios.length : 0}</h2>
        </div>

        <div class="card-dashboard">
          <h4>Compras</h4>
          <h2>${cache.compras ? cache.compras.length : 0}</h2>
        </div>

        <div class="card-dashboard">
          <h4>Promociones</h4>
          <h2>${cache.promociones ? cache.promociones.length : 0}</h2>
        </div>
      </div>

      <div class="graficos-dashboard">
        <div class="grafico">
          <canvas id="graficoEstados"></canvas>
        </div>
        <div class="grafico">
          <canvas id="graficoCategorias"></canvas>
        </div>
      </div>

      <div class="graficos-dashboard">
        <div class="grafico">
          <canvas id="graficoTopProductos"></canvas>
        </div>
        <div class="grafico">
          <canvas id="graficoPromociones"></canvas>
        </div>
      </div>
    `;

    crearGraficoEstados();
    crearGraficoCategorias();
    crearGraficoTopProductos();
    crearGraficoPromociones();

  } catch (error) {
    console.error("Error en las consultas del Dashboard:", error);
    if (typeof Notificaciones !== "undefined") {
      Notificaciones.error("Error de Sincronización", "No se pudieron obtener las métricas de control.");
    }
    
    document.getElementById("contenido").innerHTML = `
      <div style="text-align: center; padding-top: 50px; color: #6c757d;">
        <p>No se pudo conectar con el servidor para armar los gráficos del Dashboard.</p>
      </div>
    `;
  } finally {
    Loader.ocultar();
  }
}

async function crearGraficoEstados() {
    // 1. Llamamos a la API en lugar de calcularlo manualmente
    const respuesta = await fetch("http://localhost:8080/api/dashboard/estados");
    const datosAPI = await respuesta.json(); // Devuelve una lista de {estado: "...", cantidad: X}

    // 2. Mapeamos las etiquetas y cantidades directamente de la respuesta
    const etiquetas = datosAPI.map(item => item.estado);
    const cantidades = datosAPI.map(item => item.cantidad);

    new Chart(
        document.getElementById("graficoEstados"),
        {
            type: "bar",
            data: {
                labels: etiquetas, // ["Pagado", "Enviado", "Recibido"]
                datasets: [{
                    label: "Compras",
                    data: cantidades, // Los números del backend
                    backgroundColor: [
                        "#198754",
                        "#ffc107",
                        "#0d6efd"
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    title: {
                        display: true,
                        text: "Compras por Estado"
                    }
                }
            }
        }
    );
}

async function crearGraficoTopProductos() {
    const respuesta = await fetch("http://localhost:8080/api/dashboard/top-productos");
    const datosAPI = await respuesta.json(); 

    new Chart(
        document.getElementById("graficoTopProductos"),
        {
            type: "bar",
            data: {
                labels: datosAPI.map(item => item.producto),
                datasets: [{
                    label: "Unidades vendidas",
                    data: datosAPI.map(item => item.cantidad),
                    backgroundColor: "#198754"
                }]
            },
            options: {
                indexAxis: "y",
                plugins: {
                    title: {
                        display: true,
                        text: "Top 5 Productos más vendidos"
                    }
                }
            }
        }
    );
}

function crearGraficoCategorias() {

    const categorias = {};

    cache.productos.forEach(producto => {

        const nombre =

            producto.categoria.nombre;

        if (!categorias[nombre]) {

            categorias[nombre] = 0;

        }

        categorias[nombre]++;

    });

    new Chart(

        document.getElementById("graficoCategorias"),

        {

            type: "doughnut",

            data: {

                labels:

                    Object.keys(categorias),

                datasets: [{

                    data:

                        Object.values(categorias),

                    backgroundColor: [

                        "#198754",

                        "#ffc107",

                        "#0d6efd",

                        "#dc3545",

                        "#6610f2",

                        "#20c997",

                        "#fd7e14",

                        "#6f42c1"

                    ]

                }]

            },

            options: {

                responsive: true,

                plugins: {

                    title: {

                        display: true,

                        text: "Productos por Categoría"

                    }

                }

            }

        }

    );

}

function crearGraficoPromociones(){

    let porcentaje = 0;

    let monto = 0;

    let dosxuno = 0;

    cache.promociones.forEach(p=>{

        switch(p.tipo){

            case "PORCENTAJE":

                porcentaje++;

                break;

            case "MONTO":

                monto++;

                break;

            case "DOSXUNO":

                dosxuno++;

                break;

        }

    });

    new Chart(

        document.getElementById(
            "graficoPromociones"
        ),

        {

            type:"pie",

            data:{

                labels:[

                    "Porcentaje",

                    "Monto",

                    "2x1"

                ],

                datasets:[{

                    data:[

                        porcentaje,

                        monto,

                        dosxuno

                    ],

                    backgroundColor:[

                        "#198754",

                        "#ffc107",

                        "#0d6efd"

                    ]

                }]

            },

            options:{

                plugins:{

                    title:{

                        display:true,

                        text:"Tipos de promociones"

                    }

                }

            }

        }

    );

}