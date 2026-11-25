const sellerForm = document.getElementById('seller-form');
const listContainer = document.getElementById('seller-products-list');

async function loadSellerProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();

  listContainer.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div>
        <strong>#${p.id} - ${p.name}</strong> (₹${p.price})<br>
        <small>${p.description}</small>
      </div>
      <div>
        <button class="btn" onclick='editProduct(${JSON.stringify(p)})'>Edit</button>
        <button class="btn btn-danger" onclick="deleteProduct(${p.id})">Delete</button>
      </div>
    `;
    listContainer.appendChild(div);
  });
}

// Add (POST) or Update (PUT) Product
sellerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('edit-id').value;
  const payload = {
    name: document.getElementById('prod-name').value,
    price: document.getElementById('prod-price').value,
    description: document.getElementById('prod-desc').value,
    image: document.getElementById('prod-image').value
  };

  if (id) {
    await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } else {
    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }

  resetForm();
  loadSellerProducts();
});

function editProduct(product) {
  document.getElementById('form-title').innerText = `Edit Product #${product.id}`;
  document.getElementById('edit-id').value = product.id;
  document.getElementById('prod-name').value = product.name;
  document.getElementById('prod-price').value = product.price;
  document.getElementById('prod-desc').value = product.description;
  document.getElementById('prod-image').value = product.image;
  document.getElementById('submit-btn').innerText = 'Update Product';
  document.getElementById('cancel-btn').classList.remove('hidden');
}

function resetForm() {
  sellerForm.reset();
  document.getElementById('edit-id').value = '';
  document.getElementById('form-title').innerText = 'Add New Product';
  document.getElementById('submit-btn').innerText = 'Add Product';
  document.getElementById('cancel-btn').classList.add('hidden');
}

// Delete Product (DELETE)
async function deleteProduct(id) {
  await fetch(`/api/products/${id}`, { method: 'DELETE' });
  loadSellerProducts();
}

loadSellerProducts();