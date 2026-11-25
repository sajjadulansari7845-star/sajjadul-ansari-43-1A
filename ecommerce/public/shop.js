let allProducts = [];
let cart = JSON.parse(localStorage.getItem('ecommerce_cart')) || [];

function saveCart() {
  localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-count').innerText = count;
}

function showTab(tabName) {
  ['products', 'cart', 'orders'].forEach(t => {
    document.getElementById(`section-${t}`).classList.add('hidden');
    document.getElementById(`tab-${t}`).classList.remove('active');
  });
  document.getElementById(`section-${tabName}`).classList.remove('hidden');
  document.getElementById(`tab-${tabName}`).classList.add('active');

  if (tabName === 'products') loadProducts();
  if (tabName === 'cart') renderCart();
  if (tabName === 'orders') loadOrders();
}

// 1. Display All Products (GET /api/products)
async function loadProducts() {
  const res = await fetch('/api/products');
  allProducts = await res.json();

  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';

  allProducts.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
      </div>
      <div>
        <div class="price">₹${p.price}</div>
        <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// 2. Cart Functions (localStorage)
function addToCart(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  }
  saveCart();
  alert(`${product.name} added to cart!`);
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeItem(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const checkoutBox = document.getElementById('checkout-box');
  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p>Your cart is empty.</p>';
    checkoutBox.classList.add('hidden');
    return;
  }

  let total = 0;
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div>
        <strong>${item.name}</strong> — ₹${item.price} x ${item.quantity} = <strong>₹${itemTotal}</strong>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQty(${item.id}, 1)">+</button>
        <button class="btn btn-danger" onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
    container.appendChild(div);
  });

  document.getElementById('cart-total').innerText = total;
  checkoutBox.classList.remove('hidden');
}

// 3. Payment System (POST /api/orders)
async function payNow() {
  const totalAmount = Number(document.getElementById('cart-total').innerText);
  const paymentMethod = document.getElementById('payment-method').value;

  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: cart, totalAmount, paymentMethod })
  });

  if (res.ok) {
    cart = [];
    saveCart();
    alert('Payment Successful! Your order has been placed.');
    showTab('orders');
  }
}

// 4. Successful Orders Section (GET /api/orders)
async function loadOrders() {
  const res = await fetch('/api/orders');
  const orders = await res.json();

  const list = document.getElementById('orders-list');
  list.innerHTML = '';

  if (orders.length === 0) {
    list.innerHTML = '<p>No orders placed yet.</p>';
    return;
  }

  orders.forEach(order => {
    const itemsText = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
    const div = document.createElement('div');
    div.className = 'order-card';
    div.innerHTML = `
      <h3>Order #${order.orderId} — <span style="color:#16a34a;">${order.status}</span></h3>
      <p><strong>Items:</strong> ${itemsText}</p>
      <p><strong>Total Paid:</strong> ₹${order.totalAmount} (${order.paymentMethod})</p>
      <p><small>Date: ${order.date}</small></p>
    `;
    list.appendChild(div);
  });
}

updateCartBadge();
loadProducts();