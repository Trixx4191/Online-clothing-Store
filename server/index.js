import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use(express.json());

// Mock data storage (in production, use a database)
const db = {
  users: [],
  products: [],
  orders: [],
  messages: [],
};

// Auth routes
app.post('/api/auth/register', (req, res) => {
  const { email, password, firstName, lastName } = req.body;
  
  // Check if user exists
  if (db.users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'User already exists' });
  }
  
  const user = {
    id: Date.now().toString(),
    email,
    firstName,
    lastName,
    role: 'user',
    createdAt: new Date().toISOString(),
  };
  
  db.users.push(user);
  res.json({ user, token: 'demo-token-' + user.id });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Demo credentials
  if (email === 'admin@rifaslux.com' && password === 'admin123') {
    return res.json({
      user: {
        id: '1',
        email: 'admin@rifaslux.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
      },
      token: 'demo-token-admin',
    });
  }
  
  res.status(401).json({ error: 'Invalid credentials' });
});

// Product routes
app.get('/api/products', (req, res) => {
  res.json(db.products);
});

app.post('/api/products', (req, res) => {
  const product = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  db.products.push(product);
  res.json(product);
});

app.put('/api/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  db.products[index] = { ...db.products[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json(db.products[index]);
});

app.delete('/api/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  db.products.splice(index, 1);
  res.json({ message: 'Product deleted' });
});

// Order routes
app.post('/api/orders', (req, res) => {
  const order = {
    id: 'ORD-' + Date.now(),
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  db.orders.push(order);
  res.json(order);
});

app.get('/api/orders', (req, res) => {
  res.json(db.orders);
});

// Payment simulation
app.post('/api/payment/momo', (req, res) => {
  const { phone, amount, provider } = req.body;
  
  // Simulate payment processing
  setTimeout(() => {
    res.json({
      success: true,
      reference: 'MOMO-' + Date.now(),
      message: 'Payment request sent to ' + phone,
    });
  }, 2000);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
