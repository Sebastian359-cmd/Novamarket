async function cargarComprasCache(){

    if(cache.compras != null)
        return;

    const respuesta =
        await fetch(
            "http://localhost:8080/api/compras"
        );

    cache.compras =
        await respuesta.json();

}

async function mostrarCompras() {
try {
    await cargarComprasCache();
    const compras = cache.compras;

    
    let html = `
    <div class="gestion-seccion">
      <h2>Control de Pedidos y Compras</h2>
      
      <div class="tabla-contenedor">
        <table class="tabla-admin">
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

    compras.forEach((compra) => {
      let badgeEstado = "";

      switch (compra.estado) {
        case 1:
          badgeEstado = `<span class="badge" style="background-color: #fff3cd; color: #856404;">Pagado</span>`;
          break;
        case 2:
          badgeEstado = `<span class="badge" style="background-color: #cff4fc; color: #055160;">Enviado</span>`;
          break;
        case 3:
          badgeEstado = `<span class="badge badge-activo">Recibido</span>`;
          break;
        default:
          badgeEstado = `<span class="badge badge-inactivo">Desconocido</span>`;
      }

     
      let botonAccion = "";
      if (compra.estado === 1) {
        botonAccion = `<button class="btn-guardar" style="padding: 6px 12px; font-size: 12px;" onclick="marcarEnviado(${compra.id})">Despachar / Enviar</button>`;
      } else if (compra.estado === 2) {
        botonAccion = `<button class="btn-accion-secundario" style="padding: 6px 12px; font-size: 12px; border-color: #198754; color: #198754;" onclick="marcarRecibido(${compra.id})">Confirmar Entrega</button>`;
      } else {
        botonAccion = `<span style="color: #6c757d; font-size: 12px; font-style: italic;">Sin acciones</span>`;
      }

      html += `
        <tr>
          <td><strong>#${compra.id}</strong></td>
          <td>${compra.usuario.nombre}</td>
          <td><strong>S/ ${compra.total.toFixed(2)}</strong></td>
          <td>${badgeEstado}</td>
          <td style="color: #6c757d; font-size: 13px;">${new Date(compra.fecha).toLocaleString()}</td>
          <td>${botonAccion}</td>
        </tr>
      `;
    });

    html += `
          </tbody>
        </table>
      </div>
    </div>
    `;

    document.getElementById("contenido").innerHTML = html;
  } catch (error) {
    console.error(error);
    Notificaciones.error("Error al cargar compras");
  }
}