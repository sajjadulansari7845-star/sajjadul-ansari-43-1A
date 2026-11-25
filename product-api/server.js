const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  { id: 1, name: 'Wireless Headphones', price: 2500, rating: 4.5 },
  { id: 2, name: 'Smart Watch', price: 4200, rating: 4.7 },
  { id: 3, name: 'Mechanical Keyboard', price: 3100, rating: 4.8 }
];
let nextId = 4;

// GET API: सभी प्रोडक्ट्स भेजने के लिए
app.get('/api/products', (req, res) => {
  res.json(products);
});

// POST API: नया प्रोडक्ट जोड़ने के लिए
app.post('/api/products', (req, res) => {
  const { name, price, rating } = req.body;
  if (!name || price === undefined || rating === undefined) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  const newProduct = {
    id: nextId++,
    name,
    price: Number(price),
    rating: Number(rating)
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});