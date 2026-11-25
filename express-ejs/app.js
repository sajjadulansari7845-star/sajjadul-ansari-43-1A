const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const messagesList = [];

// Route 1: Home (GET)
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// Route 2: About (GET)
app.get('/about', (req, res) => {
  res.render('about', { title: 'About Us' });
});

// Route 3: Services (GET)
app.get('/services', (req, res) => {
  const services = ['Web Development', 'API Integration', 'Cloud Hosting'];
  res.render('services', { title: 'Our Services', services });
});

// Route 4: Contact Form (GET)
app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

// Route 5: Handle Form Submission (POST)
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  messagesList.push({ name, email, message });
  res.render('success', { title: 'Submitted', name });
});

// Route 6: View All Messages (GET)
app.get('/messages', (req, res) => {
  res.render('messages', { title: 'Messages', messages: messagesList });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});