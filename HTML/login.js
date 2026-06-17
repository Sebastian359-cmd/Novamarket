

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

window.login = login;
window.registrar = registrar;

async function login() {

    const correo = document.getElementById("correoLogin").value;
    const password = document.getElementById("passwordLogin").value;
    const mensaje = document.getElementById("mensaje");

    const { data, error } = await window.supabaseClient
        .from("usuarios")
        .select("*")
        .eq("correo", correo)
        .eq("password", password)
        .single();

    if (error || !data) {
        mensaje.textContent = "Correo o contraseña incorrectos";
        return;
    }

    localStorage.setItem(
        "usuario",
        JSON.stringify(data)
    );

    mensaje.textContent = "Bienvenido " + data.nombre;
}

async function registrar() {

    const nombre = document.getElementById("nombreRegistro").value;
    const correo = document.getElementById("correoRegistro").value;
    const password = document.getElementById("passwordRegistro").value;
    const mensaje = document.getElementById("mensajeRegistro");

    const { error } = await supabase
        .from("usuarios")
        .insert({
            nombre,
            correo,
            password,
            rol: "cliente"
        });

    if (error) {

        mensaje.textContent =
            "Error al registrar";

        console.error(error);

        return;
    }

    mensaje.textContent =
        "Usuario registrado correctamente";
}

const usuario = JSON.parse(
    localStorage.getItem("usuario")
);

if (usuario) {

    document.querySelector(".botones-auth")
        .innerHTML = `
            <span>Hola, ${usuario.nombre}</span>

            <button onclick="cerrarSesion()">
                Salir
            </button>
        `;
}

window.cerrarSesion = function () {

    localStorage.removeItem("usuario");

    window.location.reload();
};
