function showToast(msg) {
  let container = document.getElementById("toast-container");

  if (!container) return;

  const toast = document.createElement("div");
  toast.textContent = msg;

  toast.style.position = "fixed";
  toast.style.top = "20px";
  toast.style.right = "20px";
  toast.style.background = "green";
  toast.style.color = "white";
  toast.style.padding = "10px";
  toast.style.zIndex = "99999";
  toast.style.borderRadius = "8px";

  container.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);
}

function showCheckout(usuario, metodo, envio, total) {
  const overlay = document.getElementById("checkout-overlay");

  overlay.innerHTML = `
    <div class="checkout-box">
      <div class="check-icon"></div>

      <h2>Compra Aprobada</h2>

      <p><strong>Usuario:</strong> ${usuario?.nombre || "Invitado"}</p>
      <p><strong>Método:</strong> ${metodo}</p>
      <p><strong>Envío:</strong> ${envio}</p>
      <p><strong>Total:</strong> S/ ${total}</p>

      <button onclick="cerrarCheckout()" class="btn btn-success mt-3">
        Aceptar
      </button>
    </div>
  `;

  overlay.style.display = "flex";
}
function cerrarCheckout() {
  const overlay = document.getElementById("checkout-overlay");
  const box = overlay.querySelector(".checkout-box");

  if (box) {
    box.classList.add("fade-out");

    setTimeout(() => {
      overlay.style.display = "none";
    }, 300);
  } else {
    overlay.style.display = "none";
  }
}
window.showCheckout = showCheckout;
window.cerrarCheckout = cerrarCheckout;
function mostrarLoginRequerido() {
  document.getElementById("login-required-overlay").style.display = "flex";
}

function cerrarLoginRequerido() {
  document.getElementById("login-required-overlay").style.display = "none";
}

window.mostrarLoginRequerido = mostrarLoginRequerido;

window.cerrarLoginRequerido = cerrarLoginRequerido;
