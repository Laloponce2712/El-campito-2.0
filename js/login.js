
function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    showMessage("Iniciando sesión...", "success");
    setTimeout(() => {
      localStorage.setItem("userEmail", email);
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "inicio.html"; // Redirige a tu página principal
    }, 1500);
  } else {
    showMessage("Por favor completa todos los campos", "error");
  }
}
let cart = [];

function addToCart(name, price) {
  const item = {
    id: Date.now(),
    name: name,
    price: price,
  };
  cart.push(item);
  updateCart();
  document.getElementById("cartPanel").classList.add("open");
  showNotification(`${name} agregada al carrito`);
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">$${item.price.toLocaleString("es-AR")}</div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
      </div>
    `
      )
      .join("");
  }

  // Actualizar total
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `$${total.toLocaleString("es-AR")}`;
}

function toggleCart() {
  const cartPanel = document.getElementById("cartPanel");
  cartPanel.classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const items = cart.map((item) => item.name).join(", ");

  alert(
    `Procesando reserva:\n\nHabitaciones: ${items}\n\nTotal: $${total.toLocaleString(
      "es-AR"
    )}\n\n¡Gracias por tu reserva! Te contactaremos pronto.`
  );

  cart = [];
  updateCart();
  toggleCart();
}

// Notificación temporal (opcional)
function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 30px;
    background: #4a7c59;
    color: white;
    padding: 15px 25px;
    border-radius: 10px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}


// ANIMACIONES CSS
const style = document.createElement("style");
style.textContent = `
  @keyframes slideDown {
    from { transform: translateX(-50%) translateY(-100px); opacity: 0; }
    to   { transform: translateX(-50%) translateY(0);       opacity: 1; }
  }
  @keyframes slideUp {
    from { transform: translateX(-50%) translateY(0);       opacity: 1; }
    to   { transform: translateX(-50%) translateY(-100px); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Verificar SI YA ESTÁ LOGUEADO para evitar repetir login
window.addEventListener("DOMContentLoaded", () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (isLoggedIn === "true") {
    showMessage("Ya tienes una sesión activa", "success");
    setTimeout(() => {
      window.location.href = "inicio.html";
    }, 1500);
  }
});
const userEmail = localStorage.getItem("userEmail");
if (isLoggedIn && userEmail) {
  btnLogout.textContent = `Cerrar Sesión (${userEmail})`;
} else {
  btnLogout.textContent = "Cerrar Sesión";
}
