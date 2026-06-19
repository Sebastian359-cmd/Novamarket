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

  if (!overlay) {
    console.error("No existe checkout-overlay en el HTML");
    return;
  }

  overlay.innerHTML = `
    <div class="checkout-box">
      <h2>🎉 Compra Exitosa</h2>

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
  if (overlay) overlay.style.display = "none";
}

window.showCheckout = showCheckout;
window.cerrarCheckout = cerrarCheckout;