function showCheckout(usuario, metodo, envio, total) {
  const overlay = document.getElementById("checkout-overlay");
  if (!overlay) return;

  overlay.innerHTML = `
    <div class="checkout-box">
      <div class="check-icon"></div>

      <h2>Compra Aprobada</h2>

      <p><strong>Usuario:</strong> ${usuario?.nombre || "Invitado"}</p>
      <p><strong>Método:</strong> ${metodo}</p>
      <p><strong>Envío:</strong> ${envio}</p>
      <p><strong>Total:</strong> S/ ${parseFloat(total).toFixed(2)}</p>

      <button onclick="cerrarCheckout()" class="btn btn-success mt-3">
        Aceptar
      </button>
    </div>
  `;

  overlay.style.display = "flex";
}

function cerrarCheckout() {
  const overlay = document.getElementById("checkout-overlay");
  if (!overlay) return;
  
  const box = overlay.querySelector(".checkout-box");

  if (box) {
    box.classList.add("fade-out");

    setTimeout(() => {
      overlay.style.display = "none";
      overlay.innerHTML = ""; // Limpiamos el HTML interno al cerrar
    }, 300);
  } else {
    overlay.style.display = "none";
  }
}

window.showCheckout = showCheckout;
window.cerrarCheckout = cerrarCheckout;

const Notificaciones = {

    exitoCorto: (mensaje) => {
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer);
                toast.addEventListener('mouseleave', Swal.resumeTimer);
            }
        });
        Toast.fire({
            icon: 'success',
            title: mensaje
        });
    },

    exitoLargo: (titulo, mensaje) => {
        Swal.fire({
            icon: 'success',
            title: titulo,
            text: mensaje,
            confirmButtonColor: '#198754'
        });
    },

    error: (titulo, mensaje) => {
        Swal.fire({
            icon: 'error',
            title: titulo,
            text: mensaje,
            confirmButtonColor: '#dc3545'
        });
    },

    advertencia: (titulo, mensaje) => {
        Swal.fire({
            icon: 'warning',
            title: titulo,
            text: mensaje,
            confirmButtonColor: '#ffc107'
        });
    },

    confirmarAccion: async (titulo, texto, textoBotonConfirmar = "Sí, cambiar") => {
        const resultado = await Swal.fire({
            title: titulo,
            text: texto,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#198754',
            cancelButtonColor: '#6c757d',
            confirmButtonText: textoBotonConfirmar,
            cancelButtonText: 'Cancelar'
        });
        return resultado.isConfirmed; 
    },

    mostrarCargando: (titulo, mensaje) => {
        Swal.fire({
            title: titulo,
            text: mensaje,
            allowOutsideClick: false,
            allowEscapeKey: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });
    },

    cerrar: () => {
        Swal.close();
    }
};

window.Notificaciones = Notificaciones;

const Loader = {
  mostrar: function() {
    const contenedor = document.getElementById("contenido");
    if (!contenedor) return;

    contenedor.innerHTML = `
      <div id="loadingOverlay" class="loading-overlay">
        <div class="spinner"></div>
        <p>Sincronizando con el servidor...</p>
      </div>
    `;
  },
  
  ocultar: function() {
    const overlay = document.getElementById("loadingOverlay");
    if (overlay) {
      overlay.remove(); 
    }
  }
};

function mostrarLoginRequerido() {
  if (typeof Notificaciones !== "undefined") {
    Notificaciones.advertencia(
      "Inicio de Sesión Requerido", 
      "Debes ingresar a tu cuenta para poder añadir productos al carrito de compras."
    );
  } else {
    alert("Por favor, inicia sesión para añadir productos al carrito.");
  }
}
window.Loader = Loader;

function cerrarLoginRequerido() {
  document.getElementById("login-required-overlay").style.display = "none";
}

window.mostrarLoginRequerido = mostrarLoginRequerido;

window.cerrarLoginRequerido = cerrarLoginRequerido;
