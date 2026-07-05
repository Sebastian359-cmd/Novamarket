async function login(event) {
  event.preventDefault();
  const correo = document.getElementById("correoLogin").value;
  const password = document.getElementById("passwordLogin").value;

  try {
    const respuesta = await fetch("http://localhost:8080/api/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, password }),
    });

    // 🌟 CORRECCIÓN DE SEGURIDAD: Si las credenciales fallan, Spring Boot suele devolver un error HTTP (401 o 404)
    if (!respuesta.ok) {
      // Usamos las alertas de ui.js para que no dependa directamente de escribir "Swal" aquí
      Notificaciones.error("Acceso Denegado", "Correo o contraseña incorrecta. Inténtalo de nuevo.");
      return;
    }

    const usuario = await respuesta.json();

    if (!usuario) {
      Notificaciones.advertencia("Usuario no encontrado", "Por favor, verifica tus datos de acceso.");
      return;
    }

    localStorage.setItem("usuario", JSON.stringify(usuario));

    // Alerta de bienvenida corta utilizando la interfaz unificada
    Notificaciones.exitoCorto(`¡Bienvenido de nuevo, ${usuario.nombre}!`);

    setTimeout(() => {
      if (usuario.rol === "ADMIN") {
        window.location.href = "panel-admin/admin.html";
      } else {
        if (typeof renderAuth === "function") {
          renderAuth();
        }
        if (typeof cerrarLogin === "function") {
          cerrarLogin();
        }
      }
    }, 1500);

  } catch (error) {
    console.error(error);
    Notificaciones.error("Error de conexión", "No se pudo establecer contacto con el servidor.");
  }
}

async function registrar(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombreRegistro").value;
  const correo = document.getElementById("correoRegistro").value;
  const password = document.getElementById("passwordRegistro").value;

  try {
    const respuesta = await fetch("http://localhost:8080/api/usuarios/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, correo, password }),
    });

    if (!respuesta.ok) {
      Notificaciones.advertencia("No se pudo registrar", "El correo electrónico ingresado ya se encuentra registrado.");
      return;
    }

    const usuario = await respuesta.json();
    localStorage.setItem("usuario", JSON.stringify(usuario));

    if (typeof cerrarRegistro === "function") {
      cerrarRegistro();
    }

    // Usamos la alerta global de éxito
    Notificaciones.exitoCorto(`¡Registro Exitoso! Bienvenido, ${usuario.nombre}.`);

    if (typeof renderAuth === "function") {
      renderAuth();
    }
  } catch (error) {
    console.error(error);
    Notificaciones.error("Error de conexión", "No se pudo conectar con el servidor. Inténtalo más tarde.");
  }
}

window.login = login;
window.registrar = registrar;