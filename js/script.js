// Botón scroll to top
const scrollToTopBtn = document.getElementById("scrollToTopBtn")

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.classList.add("visible")
  } else {
    scrollToTopBtn.classList.remove("visible")
  }
})

let cart = []

function addToCart(name, price) {
  const item = {
    id: Date.now(),
    name: name,
    price: price,
  }

  cart.push(item)
  updateCart()

  // Abrir el carrito automáticamente
  document.getElementById("cartPanel").classList.add("open")


  // Mostrar notificación
  showNotification(`${name} agregada al carrito`)
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id)
  updateCart()
}

function updateCart() {
  const cartCount = document.getElementById("cartCount")
  const cartItems = document.getElementById("cartItems")
  const cartTotal = document.getElementById("cartTotal")

  // Actualizar contador
  cartCount.textContent = cart.length

  // Actualizar items
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>'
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
    `,
      )
      .join("")
  }

  // Actualizar total
  const total = cart.reduce((sum, item) => sum + item.price, 0)
  cartTotal.textContent = `$${total.toLocaleString("es-AR")}`
}

function toggleCart() {
  const cartPanel = document.getElementById("cartPanel")
  cartPanel.classList.toggle("open")
}

function checkout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío")
    return
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)
  const items = cart.map((item) => item.name).join(", ")

  alert(
    `Procesando reserva:\n\nHabitaciones: ${items}\n\nTotal: $${total.toLocaleString("es-AR")}\n\n¡Gracias por tu reserva! Te contactaremos pronto.`,
  )

  // Limpiar carrito
  cart = []
  updateCart()
  toggleCart()
}

function showNotification(message) {
  // Crear notificación temporal
  const notification = document.createElement("div")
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
  `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => notification.remove(), 300)
  }, 2000)
}

// Cerrar carrito al hacer clic fuera
document.addEventListener("click", (e) => {
  const cartPanel = document.getElementById("cartPanel")
  const btnCart = document.querySelector(".btn-cart")

  if (cartPanel.classList.contains("open") && !cartPanel.contains(e.target) && !btnCart.contains(e.target)) {
    cartPanel.classList.remove("open")
  }
})

// Smooth scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Animaciones CSS para notificaciones
const style = document.createElement("style")
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`
document.head.appendChild(style)
