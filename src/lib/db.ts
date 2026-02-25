import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.resolve('database.sqlite');
const db = new Database(dbPath);

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT DEFAULT 'client',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    icon TEXT,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    category_id TEXT,
    image TEXT,
    specs TEXT, -- JSON string
    stock INTEGER DEFAULT 0,
    rating REAL DEFAULT 0,
    reviews INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT 0,
    is_promo BOOLEAN DEFAULT 0,
    old_price REAL,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    livreur_id INTEGER,
    total_amount REAL NOT NULL,
    status TEXT DEFAULT 'pending', -- pending, processing, shipped, delivered, cancelled
    client_confirmed BOOLEAN DEFAULT 0,
    livreur_confirmed BOOLEAN DEFAULT 0,
    shipping_address TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (livreur_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS product_reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT NOT NULL,
    user_id INTEGER NOT NULL,
    order_id INTEGER NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (order_id) REFERENCES orders(id)
  );
`);

// Seed initial categories if empty
const categoryCount = db.prepare('SELECT count(*) as count FROM categories').get() as { count: number };
if (categoryCount.count === 0) {
  const insertCategory = db.prepare('INSERT INTO categories (id, name, icon, image) VALUES (?, ?, ?, ?)');
  const categories = [
    { id: 'claviers', name: 'Claviers', icon: 'Keyboard', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800' },
    { id: 'souris', name: 'Souris', icon: 'MousePointer2', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800' },
    { id: 'reseau', name: 'Fibre & Réseau', icon: 'Wifi', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800' },
    { id: 'gaming', name: 'Accessoires Gaming', icon: 'Gamepad2', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800' },
    { id: 'ecrans', name: 'Écrans', icon: 'Monitor', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800' },
    { id: 'cables', name: 'Câbles & Connectiques', icon: 'Cable', image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800' },
    { id: 'composants', name: 'Composants PC', icon: 'Cpu', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
  ];
  categories.forEach(cat => insertCategory.run(cat.id, cat.name, cat.icon, cat.image));
}

// Seed initial products if empty
const productCount = db.prepare('SELECT count(*) as count FROM products').get() as { count: number };
if (productCount.count === 0) {
  const insertProduct = db.prepare(`
    INSERT INTO products (id, name, price, description, category_id, image, specs, stock, rating, reviews, is_featured, is_promo, old_price)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  const products = [
    {
      id: '1',
      name: 'Clavier Mécanique RGB Pro',
      price: 85000,
      description: 'Un clavier mécanique haute performance avec switchs tactiles et rétroéclairage RGB personnalisable.',
      category: 'claviers',
      image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
      specs: JSON.stringify({ 'Switchs': 'Cherry MX Brown', 'Format': '100%', 'Connexion': 'USB-C' }),
      stock: 15,
      rating: 4.8,
      reviews: 124,
      isFeatured: 1,
      isPromo: 0,
      oldPrice: null
    },
    {
      id: '2',
      name: 'Souris Gaming Sans Fil 25K',
      price: 58500,
      description: 'Souris ultra-légère avec capteur optique haute précision pour une réactivité extrême.',
      category: 'souris',
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800',
      specs: JSON.stringify({ 'DPI': '25600', 'Poids': '63g', 'Autonomie': '70h' }),
      stock: 22,
      rating: 4.9,
      reviews: 89,
      isFeatured: 1,
      isPromo: 1,
      oldPrice: 71500
    },
    {
      id: '3',
      name: 'Routeur WiFi 6 Mesh Dual-Band',
      price: 97000,
      description: 'Couverture WiFi étendue et débits ultra-rapides pour toute la maison.',
      category: 'reseau',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
      specs: JSON.stringify({ 'Standard': 'WiFi 6', 'Ports': '4x GbE', 'Couverture': '150m²' }),
      stock: 8,
      rating: 4.5,
      reviews: 45,
      isFeatured: 0,
      isPromo: 0,
      oldPrice: null
    },
    {
      id: '4',
      name: 'Écran 27" 1440p 165Hz IPS',
      price: 227500,
      description: 'Qualité d\'image exceptionnelle et fluidité parfaite pour le gaming et le travail.',
      category: 'ecrans',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
      specs: JSON.stringify({ 'Résolution': '2560x1440', 'Dalle': 'IPS', 'Fréquence': '165Hz' }),
      stock: 5,
      rating: 4.7,
      reviews: 67,
      isFeatured: 1,
      isPromo: 0,
      oldPrice: null
    },
    {
      id: '5',
      name: 'Casque Gaming Surround 7.1',
      price: 52000,
      description: 'Immersion totale avec un son spatialisé et un micro à réduction de bruit.',
      category: 'gaming',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      specs: JSON.stringify({ 'Audio': '7.1 Virtuel', 'Micro': 'Détachable', 'Compatibilité': 'PC, PS5, Xbox' }),
      stock: 30,
      rating: 4.6,
      reviews: 210,
      isFeatured: 0,
      isPromo: 0,
      oldPrice: null
    },
    {
      id: '6',
      name: 'Câble HDMI 2.1 Ultra High Speed',
      price: 13000,
      description: 'Supporte la 8K@60Hz et 4K@120Hz pour une expérience visuelle ultime.',
      category: 'cables',
      image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800',
      specs: JSON.stringify({ 'Longueur': '2m', 'Version': '2.1', 'Bande passante': '48Gbps' }),
      stock: 100,
      rating: 4.8,
      reviews: 340,
      isFeatured: 0,
      isPromo: 0,
      oldPrice: null
    },
    {
      id: '7',
      name: 'Carte Graphique RTX 4070 Ti',
      price: 552000,
      description: 'Puissance de calcul phénoménale pour le ray tracing et le DLSS 3.',
      category: 'composants',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      specs: JSON.stringify({ 'VRAM': '12GB GDDR6X', 'Interface': 'PCIe 4.0', 'TDP': '285W' }),
      stock: 3,
      rating: 4.9,
      reviews: 28,
      isFeatured: 1,
      isPromo: 0,
      oldPrice: null
    }
  ];

  products.forEach(p => {
    insertProduct.run(
      p.id, p.name, p.price, p.description, p.category, p.image, p.specs,
      p.stock, p.rating, p.reviews, p.isFeatured, p.isPromo, p.oldPrice
    );
  });
}

export default db;
