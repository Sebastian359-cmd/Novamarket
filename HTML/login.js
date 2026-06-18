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

async function login() {

    const correo =
        document.getElementById("correoLogin").value;

    const password =
        document.getElementById("passwordLogin").value;

    const mensaje =
        document.getElementById("mensaje");

    try {

        const respuesta = await fetch(
            "http://localhost:8080/api/usuarios/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    correo,
                    password
                })
            }
        );

        const usuario =
            await respuesta.json();

        if (!usuario) {

            mensaje.textContent =
                "Usuario no encontrado";

            return;
        }

        localStorage.setItem(
            "usuario",
            JSON.stringify(usuario)
        );

        mensaje.textContent =
            "Bienvenido " + usuario.nombre;

        setTimeout(() => {

            if (
                usuario.rol === "ADMIN"
            ) {

                window.location.href =
                    "admin.html";

            } else {

                window.location.href =
                    "index.html";

            }

        }, 1000);

    } catch (error) {

        console.error(error);

        mensaje.textContent =
            "Error de conexión";

    }
}

async function registrar() {

    const nombre =
        document.getElementById("nombreRegistro").value;

    const correo =
        document.getElementById("correoRegistro").value;

    const password =
        document.getElementById("passwordRegistro").value;

    const mensaje =
        document.getElementById("mensajeRegistro");

    try {

        const respuesta = await fetch(
            "http://localhost:8080/api/usuarios/registro",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    nombre,
                    correo,
                    password
                })
            }
        );

        if (respuesta.ok) {

            mensaje.textContent =
                "Usuario registrado correctamente";

        } else {

            mensaje.textContent =
                "Error al registrar";

        }

    } catch (error) {

        console.error(error);

        mensaje.textContent =
            "Error de conexión";
    }
}

window.login = login;
window.registrar = registrar;