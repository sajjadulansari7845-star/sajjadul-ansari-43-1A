const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 55000, description: 'Core i5 16GB RAM' },
  { id: 2, name: 'Mouse', price: 800, description: 'Wireless Optical Mouse' }
];
let nextId = 3;

// 1. Create a new product (POST /products)
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || price === undefined || !description) {
    return res.status(400).json({ message: 'Name, price, and description are required' });
  }
  const newProduct = { id: nextId++, name, price, description };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// 2. Read all products (GET /products)
app.get('/products', (req, res) => {
  res.json(products);
});

// 3. Read one product by ID (GET /products/:id)
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// 4. Update a product by ID (PUT /products/:id)
app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const { name, price, description } = req.body;
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;

  res.json(product);
});

// 5. Delete a product by ID (DELETE /products/:id)
app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Product not found' });

  const deleted = products.splice(index, 1);
  res.json({ message: 'Product deleted', product: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});