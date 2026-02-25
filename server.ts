import express from 'express';
import { createServer as createViteServer } from 'vite';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from './src/lib/db';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'ibe-super-secret-key';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // --- Auth Middleware ---
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ error: 'Invalid token' });
    }
  };

  const isAdmin = (req: any, res: any, next: any) => {
    if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    next();
  };

  // --- Auth Routes ---
  app.post('/api/auth/register', async (req, res) => {
    const { email, password, name } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const stmt = db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)');
      const result = stmt.run(email, hashedPassword, name);
      
      const user = { id: result.lastInsertRowid, email, name, role: 'client' };
      const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
      res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'none' });
      res.json(user);
    } catch (err: any) {
      res.status(400).json({ error: 'Email already exists' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const userData = { id: user.id, email: user.email, name: user.name, role: user.role };
    const token = jwt.sign(userData, JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'none' });
    res.json(userData);
  });

  app.get('/api/auth/me', authenticate, (req: any, res) => {
    res.json(req.user);
  });

  app.post('/api/auth/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ success: true });
  });

  // --- Product Routes ---
  app.get('/api/products', (req, res) => {
    const products = db.prepare('SELECT * FROM products').all();
    res.json(products.map((p: any) => ({
      ...p,
      specs: JSON.parse(p.specs),
      isFeatured: !!p.is_featured,
      isPromo: !!p.is_promo,
      oldPrice: p.old_price,
      categoryId: p.category_id
    })));
  });

  app.get('/api/categories', (req, res) => {
    const categories = db.prepare('SELECT * FROM categories').all();
    res.json(categories);
  });

  // --- Admin Routes ---
  app.get('/api/admin/users', authenticate, isAdmin, (req, res) => {
    const users = db.prepare('SELECT id, email, name, role, created_at FROM users').all();
    res.json(users.map((u: any) => ({
      ...u,
      createdAt: u.created_at
    })));
  });

  app.patch('/api/admin/users/:id/role', authenticate, isAdmin, (req, res) => {
    const { role } = req.body;
    const { id } = req.params;
    db.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, id);
    res.json({ success: true });
  });

  app.post('/api/admin/products', authenticate, isAdmin, (req, res) => {
    const { id, name, price, description, category_id, image, specs, stock, is_featured, is_promo, old_price } = req.body;
    db.prepare(`
      INSERT INTO products (id, name, price, description, category_id, image, specs, stock, is_featured, is_promo, old_price)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, name, price, description, category_id, image, JSON.stringify(specs), stock, is_featured ? 1 : 0, is_promo ? 1 : 0, old_price);
    res.json({ success: true });
  });

  app.delete('/api/admin/products/:id', authenticate, isAdmin, (req, res) => {
    db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  });

  // --- Orders Routes ---
  app.post('/api/orders', authenticate, (req, res) => {
    const { items, totalAmount, shippingAddress } = req.body;
    const userId = (req as any).user.id;

    const insertOrder = db.prepare(`
      INSERT INTO orders (user_id, total_amount, shipping_address)
      VALUES (?, ?, ?)
    `);

    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES (?, ?, ?, ?)
    `);

    const transaction = db.transaction(() => {
      const result = insertOrder.run(userId, totalAmount, JSON.stringify(shippingAddress));
      const orderId = result.lastInsertRowid;

      for (const item of items) {
        insertOrderItem.run(orderId, item.id, item.quantity, item.price);
        // Update stock
        db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?').run(item.quantity, item.id);
      }
      return orderId;
    });

    try {
      const orderId = transaction();
      res.status(201).json({ orderId });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to create order' });
    }
  });

  app.get('/api/orders', authenticate, (req, res) => {
    const userId = (req as any).user.id;
    const orders = db.prepare(`
      SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC
    `).all(userId);
    res.json(orders);
  });

  app.get('/api/orders/:id', authenticate, (req, res) => {
    const userId = (req as any).user.id;
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id) as any;

    if (!order) return res.status(404).json({ error: 'Order not found' });
    
    const user = (req as any).user;
    if (user.role !== 'admin' && order.user_id !== userId && order.livreur_id !== userId) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const items = db.prepare(`
      SELECT oi.*, p.name, p.image 
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `).all(req.params.id);

    res.json({ ...order, items });
  });

  app.patch('/api/orders/:id/status', authenticate, (req, res) => {
    const { status, livreurId } = req.body;
    const user = (req as any).user;

    if (user.role !== 'admin' && user.role !== 'livreur') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    if (livreurId !== undefined) {
      db.prepare('UPDATE orders SET status = ?, livreur_id = ? WHERE id = ?')
        .run(status, livreurId, req.params.id);
    } else {
      db.prepare('UPDATE orders SET status = ? WHERE id = ?')
        .run(status, req.params.id);
    }

    res.json({ success: true });
  });

  app.patch('/api/orders/:id/confirm', authenticate, (req, res) => {
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id) as any;

    if (!order) return res.status(404).json({ error: 'Order not found' });

    if (userRole === 'livreur' && order.livreur_id === userId) {
      db.prepare('UPDATE orders SET livreur_confirmed = 1 WHERE id = ?').run(req.params.id);
    } else if (order.user_id === userId) {
      db.prepare('UPDATE orders SET client_confirmed = 1 WHERE id = ?').run(req.params.id);
    } else {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const updatedOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id) as any;
    if (updatedOrder.client_confirmed && updatedOrder.livreur_confirmed) {
      db.prepare("UPDATE orders SET status = 'delivered' WHERE id = ?").run(req.params.id);
    }

    res.json({ success: true });
  });

  app.post('/api/products/:id/reviews', authenticate, (req, res) => {
    const { rating, comment, orderId } = req.body;
    const userId = (req as any).user.id;
    const productId = req.params.id;

    const order = db.prepare('SELECT status FROM orders WHERE id = ? AND user_id = ?').get(orderId, userId) as any;
    if (!order || order.status !== 'delivered') {
      return res.status(400).json({ error: 'You can only review delivered products' });
    }

    db.prepare(`
      INSERT INTO product_reviews (product_id, user_id, order_id, rating, comment)
      VALUES (?, ?, ?, ?, ?)
    `).run(productId, userId, orderId, rating, comment);

    const stats = db.prepare('SELECT AVG(rating) as avg, COUNT(*) as count FROM product_reviews WHERE product_id = ?').get(productId) as any;
    db.prepare('UPDATE products SET rating = ?, reviews = ? WHERE id = ?').run(stats.avg, stats.count, productId);

    res.status(201).json({ success: true });
  });

  app.get('/api/admin/orders', authenticate, isAdmin, (req, res) => {
    const orders = db.prepare(`
      SELECT o.*, u.name as client_name, l.name as livreur_name
      FROM orders o
      JOIN users u ON o.user_id = u.id
      LEFT JOIN users l ON o.livreur_id = l.id
      ORDER BY o.created_at DESC
    `).all();
    res.json(orders);
  });

  app.get('/api/livreur/orders', authenticate, (req, res) => {
    const user = (req as any).user;
    if (user.role !== 'livreur') return res.status(403).json({ error: 'Forbidden' });

    const orders = db.prepare(`
      SELECT o.*, u.name as client_name
      FROM orders o
      JOIN users u ON o.user_id = u.id
      WHERE o.livreur_id = ? OR (o.livreur_id IS NULL AND o.status = 'processing')
      ORDER BY o.created_at DESC
    `).all(user.id);
    res.json(orders);
  });

  app.get('/api/admin/livreurs', authenticate, isAdmin, (req, res) => {
    const livreurs = db.prepare("SELECT id, name, email FROM users WHERE role = 'livreur'").all();
    res.json(livreurs);
  });

  app.get('/api/products/:id/reviews', (req, res) => {
    const reviews = db.prepare(`
      SELECT pr.*, u.name as user_name
      FROM product_reviews pr
      JOIN users u ON pr.user_id = u.id
      WHERE pr.product_id = ?
      ORDER BY pr.created_at DESC
    `).all(req.params.id);
    res.json(reviews);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (req, res) => res.sendFile('dist/index.html', { root: '.' }));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
