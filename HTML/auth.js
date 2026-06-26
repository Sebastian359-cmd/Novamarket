window.abrirLogin = function () {
  document.getElementById("modalLogin").style.display = "flex";
};

window.cerrarLogin = function () {
  document.getElementById("modalLogin").style.display = "none";
};

window.abrirRegistro = function () {
  document.getElementById("modalRegistro").style.display = "flex";
};

window.cerrarRegistro = function () {
  document.getElementById("modalRegistro").style.display = "none";
};

function getUsuario() {
  return JSON.parse(localStorage.getItem("usuario"));
}

function renderAuth() {
  const contenedor = document.getElementById("authButtons");
  if (!contenedor) return;

  const usuario = getUsuario();

  if (usuario) {
    contenedor.innerHTML = `
      <span>Hola, ${usuario.nombre}</span>
      <button onclick="logout()">Cerrar sesión</button>
    `;
  } else {
    contenedor.innerHTML = `
      <button onclick="abrirLogin()">Iniciar sesión</button>
      <button onclick="abrirRegistro()">Registrarse</button>
    `;
  }
}

function logout() {
  localStorage.removeItem("usuario");
  renderAuth();
}

document.addEventListener("DOMContentLoaded", renderAuth);

window.login = login;
window.registrar = registrar;