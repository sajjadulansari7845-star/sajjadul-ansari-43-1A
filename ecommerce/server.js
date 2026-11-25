const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initial Sample Products
let products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 2499,
    description: 'Noise cancelling over-ear headphones',
    image: 'https://unsplash.com'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 3999,
    description: 'Fitness tracker with AMOLED display',
    image: 'https://unsplash.com'
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 1899,
    description: 'Lightweight breathable sports shoes',
    image: 'https://unsplash.com'
  }
];
let nextProductId = 4;

let orders = [];
let nextOrderId = 101;

// --- PRODUCT APIs ---
// GET all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// POST add product (Seller)
app.post('/api/products', (req, res) => {
  const { name, price, description, image } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ message: 'Name and price are required' });
  }
  const newProduct = {
    id: nextProductId++,
    name,
    price: Number(price),
    description: description || 'Quality product',
    image: image || 'https://unsplash.com'
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update product (Seller)
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const { name, price, description, image } = req.body;
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = Number(price);
  if (description !== undefined) product.description = description;
  if (image !== undefined) product.image = image;

  res.json(product);
});

// DELETE product (Seller)
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Product not found' });

  products.splice(index, 1);
  res.json({ message: 'Product deleted' });
});

// --- ORDER APIs ---
// GET all orders
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// POST create order (Pay Now)
app.post('/api/orders', (req, res) => {
  const { items, totalAmount, paymentMethod } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }
  const newOrder = {
    orderId: nextOrderId++,
    items,
    totalAmount,
    paymentMethod: paymentMethod || 'Card / UPI',
    status: 'Paid & Confirmed',
    date: new Date().toLocaleString()
  };
  orders.unshift(newOrder);
  res.status(201).json(newOrder);
});

app.listen(PORT, () => {
  console.log(`E-Commerce Server running at http://localhost:${PORT}`);
  console.log(`Seller Panel running at http://localhost:${PORT}/seller.html`);
});