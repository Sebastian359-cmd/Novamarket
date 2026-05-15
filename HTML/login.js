// =========================
// VERIFICAR SESION
// =========================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const usuario =
            JSON.parse(
                localStorage.getItem(
                    "usuario"
                )
            );

        // SI EXISTE SESION
        if(usuario){

            console.log(
                "Usuario logueado:",
                usuario
            );

            mostrarUsuario(usuario);
        }
    }
);

// =========================
// MOSTRAR USUARIO
// =========================

function mostrarUsuario(usuario){

    const contenedor =
        document.querySelector(
            ".botones-auth"
        );

    contenedor.innerHTML = `

        <span class="usuario-logueado">
            👤 ${usuario.nombre}
        </span>

        <button class="btn-logout"
                onclick="cerrarSesion()">

            Cerrar sesión

        </button>
    `;
}

// =========================
// CERRAR SESION
// =========================

function cerrarSesion(){

    localStorage.removeItem(
        "usuario"
    );

    location.reload();
}
// =========================
// ABRIR MODAL
// =========================

function abrirLogin(){

    document.getElementById(
        "modalLogin"
    ).style.display = "flex";
}

// =========================
// CERRAR MODAL
// =========================

function cerrarLogin(){

    document.getElementById(
        "modalLogin"
    ).style.display = "none";
}

// =========================
// LOGIN
// =========================

async function login(){

    const mensaje =
        document.getElementById(
            "mensaje"
        );

    mensaje.innerHTML =
        "Procesando...";

    const correo =
        document.getElementById(
            "correoLogin"
        ).value;

    const password =
        document.getElementById(
            "passwordLogin"
        ).value;

    try{

        const respuesta = await fetch(

            "http://localhost:8080/api/auth/login",

            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body: JSON.stringify({

                    correo: correo,
                    password: password
                })
            }
        );

        // =========================
        // LOGIN CORRECTO
        // =========================

        if(respuesta.ok){

            const usuario =
                await respuesta.json();

            localStorage.setItem(

                "usuario",

                JSON.stringify(usuario)
            );

            mensaje.innerHTML =
                "✅ Login correcto";

            mensaje.style.color =
                "green";

            console.log(usuario);

            setTimeout(() => {

                cerrarLogin();

                window.location.href =
                    "index.html";

            }, 1500);

        }else{

            // =========================
            // ERROR LOGIN
            // =========================

            const error =
                await respuesta.text();

            mensaje.innerHTML =
                "❌ " + error;

            mensaje.style.color =
                "red";

            console.log(error);
        }

    }catch(error){

        // =========================
        // ERROR SERVIDOR
        // =========================

        mensaje.innerHTML =
            "⚠ No se pudo conectar al servidor";

        mensaje.style.color =
            "orange";

        console.log(error);
    }
}

// =========================
// ABRIR MODAL REGISTRO
// =========================

function abrirRegistro(){

    document.getElementById(
        "modalRegistro"
    ).style.display = "flex";
}

// =========================
// CERRAR MODAL REGISTRO
// =========================

function cerrarRegistro(){

    document.getElementById(
        "modalRegistro"
    ).style.display = "none";
}

// =========================
// REGISTRAR USUARIO
// =========================

async function registrar(){

    const mensaje =
        document.getElementById(
            "mensajeRegistro"
        );

    mensaje.innerHTML =
        "Procesando...";

    const nombre =
        document.getElementById(
            "nombreRegistro"
        ).value;

    const correo =
        document.getElementById(
            "correoRegistro"
        ).value;

    const password =
        document.getElementById(
            "passwordRegistro"
        ).value;

    try{

        const respuesta = await fetch(

            "http://localhost:8080/api/auth/register",

            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body: JSON.stringify({

                    nombre: nombre,
                    correo: correo,
                    password: password
                })
            }
        );

        // =========================
        // REGISTRO EXITOSO
        // =========================

        if(respuesta.ok){

            mensaje.innerHTML =
                "✅ Usuario registrado correctamente";

            mensaje.style.color =
                "green";

            setTimeout(() => {

                cerrarRegistro();

            }, 1500);

        }else{

            const error =
                await respuesta.text();

            mensaje.innerHTML =
                "❌ " + error;

            mensaje.style.color =
                "red";
        }

    }catch(error){

        mensaje.innerHTML =
            "⚠ Error del servidor";

        mensaje.style.color =
            "orange";

        console.log(error);
    }
}