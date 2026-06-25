async function login(event) {

    event.preventDefault();
  const correo = document.getElementById("correoLogin").value;
  const password = document.getElementById("passwordLogin").value;
  const mensaje = document.getElementById("mensaje");

  try {
    const respuesta = await fetch("http://localhost:8080/api/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, password }),
    });

    const usuario = await respuesta.json();

    if (!usuario) {
      mensaje.textContent = "Usuario no encontrado";
      return;
    }

    localStorage.setItem("usuario", JSON.stringify(usuario));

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

        showToast("Bienvenido " + usuario.nombre);
      }
    }, 800);
  } catch (error) {
    console.error(error);
    mensaje.textContent = "Correo o Contraseña incorrecta";
  }
}

async function registrar(event) {
  // Evita que el formulario recargue la página al hacer submit
  event.preventDefault();

  const nombre = document.getElementById("nombreRegistro").value;
  const correo = document.getElementById("correoRegistro").value;
  const password = document.getElementById("passwordRegistro").value;
  const mensaje = document.getElementById("mensajeRegistro");

  try {
    const respuesta = await fetch(
      "http://localhost:8080/api/usuarios/registro",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, correo, password }),
      },
    );

    if (!respuesta.ok) {
      mensaje.textContent = "Error al registrar (correo ya existe)";
      return;
    }

    const usuario = await respuesta.json();

    localStorage.setItem("usuario", JSON.stringify(usuario));

    cerrarRegistro();

    showToast("Registro exitoso. Bienvenido " + usuario.nombre);

    if (typeof renderAuth === "function") {
      renderAuth();
    }
  } catch (error) {
    console.error(error);
    mensaje.textContent = "Error de conexión";
  }
}

window.login = login;
window.registrar = registrar;
