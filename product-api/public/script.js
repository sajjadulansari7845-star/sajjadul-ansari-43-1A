const productList = document.getElementById('product-list');
const productForm = document.getElementById('product-form');

// API से प्रोडक्ट्स लाकर स्क्रीन पर दिखाना (Client-Side Rendering)
async function fetchProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();

  productList.innerHTML = '';
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p><strong>ID:</strong> #${product.id}</p>
      <p><strong>Price:</strong> ₹${product.price}</p>
      <p><strong>Rating:</strong> ⭐ ${product.rating} / 5</p>
    `;
    productList.appendChild(card);
  });
}

// फॉर्म सबमिट करने पर नया प्रोडक्ट API को भेजना
productForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const price = document.getElementById('price').value;
  const rating = document.getElementById('rating').value;

  await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price, rating })
  });

  productForm.reset();
  fetchProducts();
});

// पेज लोड होते ही प्रोडक्ट्स दिखाएं
fetchProducts();