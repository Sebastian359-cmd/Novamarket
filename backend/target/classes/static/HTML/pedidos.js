document.addEventListener("DOMContentLoaded", cargarPedidos);

async function cargarPedidos() {
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
        window.location.href = "tienda.html";
        return;
    }

    try {
        const res = await fetch(`http://localhost:8080/api/compras/usuario/${usuario.id}`);
        const compras = await res.json();

        const contenedor = document.getElementById("listaPedidos");

        if (compras.length === 0) {
            contenedor.innerHTML = `
                <div class="sin-pedidos">
                    <h3>No tienes pedidos registrados</h3>
                    <a href="tienda.html" class="btn-volver">
                        Ir a comprar
                    </a>
                </div>
            `;
            return;
        }

        contenedor.innerHTML = "";

        compras.forEach(compra => {

            let estado = "";
            let claseEstado = "";

            switch (compra.estado) {
                case 1:
                    estado = "Pagado";
                    claseEstado = "estado-pagado";
                    break;

                case 2:
                    estado = "Enviado";
                    claseEstado = "estado-enviado";
                    break;

                case 3:
                    estado = "Entregado";
                    claseEstado = "estado-entregado";
                    break;

                default:
                    estado = "Desconocido";
                    claseEstado = "";
            }

            const productos = compra.detalles.map(detalle => `
                <div class="producto-pedido">

                    <img src="${detalle.imagen}">

                    <div>

                        <h5>${detalle.producto}</h5>

                        <p>Cantidad: ${detalle.cantidad}</p>

                        <p>Precio: S/ ${detalle.precioUnitario.toFixed(2)}</p>

                    </div>

                </div>
            `).join("");

            contenedor.innerHTML += `
                <div class="pedido-card">

                    <div class="pedido-header">

                        <div>

                            <h3>Pedido #${compra.id}</h3>

                            <small>
                                ${new Date(compra.fecha).toLocaleString()}
                            </small>

                        </div>

                        <span class="${claseEstado}">
                            ${estado}
                        </span>

                    </div>

                    <div class="pedido-productos">
                        ${productos}
                    </div>

                    <div class="pedido-footer">

                        <strong>
                            Total:
                        </strong>

                        <strong>
                            S/ ${compra.total.toFixed(2)}
                        </strong>

                    </div>

                </div>
            `;
        });

    } catch (e) {
        console.error(e);
    }
}