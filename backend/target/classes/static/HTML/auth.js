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

    const usuario = getUsuario();

    if(usuario){

        contenedor.innerHTML = `

        <div class="usuario-dropdown" id="dropdownUsuario">

            <button class="usuario-btn" onclick="toggleDropdown()">

                <i class="fa-solid fa-user"></i>

                Hola, ${usuario.nombre}

                <i class="fa-solid fa-chevron-down"></i>

            </button>

            <div class="usuario-menu">

                <a href="pedidos.html">

                    <i class="fa-solid fa-box"></i>

                    Mis pedidos

                </a>

                <button onclick="logout()">

                    <i class="fa-solid fa-right-from-bracket"></i>

                    Cerrar sesión

                </button>

            </div>

        </div>

        `;

    }else{

        contenedor.innerHTML=`
            <button class="btn-login" onclick="abrirLogin()">
                Iniciar sesión
            </button>

            <button class="btn-registro" onclick="abrirRegistro()">
                Registrarse
            </button>
        `;

    }

}

function toggleDropdown(){

    document
        .getElementById("dropdownUsuario")
        .classList.toggle("activo");

}

document.addEventListener("click",function(e){

    const dropdown=document.getElementById("dropdownUsuario");

    if(!dropdown) return;

    if(!dropdown.contains(e.target)){

        dropdown.classList.remove("activo");

    }

});

function logout() {
  localStorage.removeItem("usuario");
  renderAuth();
}

document.addEventListener("DOMContentLoaded", renderAuth);
