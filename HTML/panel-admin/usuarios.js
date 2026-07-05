async function cargarUsuariosCache() {

    if (cache.usuarios != null) return;

    const respuesta = await fetch(
        "http://localhost:8080/api/usuarios"
    );

    cache.usuarios = await respuesta.json();

}

async function mostrarUsuarios() {
  try {
    await cargarUsuariosCache();

    const usuarios = cache.usuarios;

    // Estructura contenedora idéntica al panel de promociones
    let html = `
    <div class="gestion-seccion">
      <h2>Panel de Usuarios</h2>
      
      <div class="tabla-contenedor">
        <table class="tabla-admin">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
    `;

    usuarios.forEach((usuario) => {
      // Definimos un estilo de badge según el rol del usuario
      const esAdmin = usuario.rol === "ADMIN";
      const badgeRol = esAdmin 
        ? `<span class="badge badge-activo" style="background-color: #e0cffc; color: #6610f2; font-weight: bold;">ADMIN</span>` 
        : `<span class="badge badge-inactivo" style="background-color: #e2e3e5; color: #41464b;">${usuario.rol}</span>`;

      html += `
            <tr>
              <td><strong>#${usuario.id}</strong></td>
              <td>${usuario.nombre}</td>
              <td>${usuario.correo}</td>
              <td>${badgeRol}</td>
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
    Notificaciones.error("Error al cargar usuarios");
  }
}
