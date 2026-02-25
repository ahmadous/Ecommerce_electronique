export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  specs: Record<string, string>;
  stock: number;
  rating: number;
  reviews: number;
  isFeatured?: boolean;
  isPromo?: boolean;
  oldPrice?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export const CATEGORIES: Category[] = [
  { id: 'claviers', name: 'Claviers', icon: 'Keyboard', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800' },
  { id: 'souris', name: 'Souris', icon: 'MousePointer2', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800' },
  { id: 'reseau', name: 'Fibre & Réseau', icon: 'Wifi', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800' },
  { id: 'gaming', name: 'Accessoires Gaming', icon: 'Gamepad2', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800' },
  { id: 'ecrans', name: 'Écrans', icon: 'Monitor', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800' },
  { id: 'cables', name: 'Câbles & Connectiques', icon: 'Cable', image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800' },
  { id: 'composants', name: 'Composants PC', icon: 'Cpu', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Clavier Mécanique RGB Pro',
    price: 85000,
    description: 'Un clavier mécanique haute performance avec switchs tactiles et rétroéclairage RGB personnalisable.',
    category: 'claviers',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
    specs: { 'Switchs': 'Cherry MX Brown', 'Format': '100%', 'Connexion': 'USB-C' },
    stock: 15,
    rating: 4.8,
    reviews: 124,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Souris Gaming Sans Fil 25K',
    price: 58500,
    description: 'Souris ultra-légère avec capteur optique haute précision pour une réactivité extrême.',
    category: 'souris',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800',
    specs: { 'DPI': '25600', 'Poids': '63g', 'Autonomie': '70h' },
    stock: 22,
    rating: 4.9,
    reviews: 89,
    isFeatured: true,
    isPromo: true,
    oldPrice: 71500
  },
  {
    id: '3',
    name: 'Routeur WiFi 6 Mesh Dual-Band',
    price: 97000,
    description: 'Couverture WiFi étendue et débits ultra-rapides pour toute la maison.',
    category: 'reseau',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    specs: { 'Standard': 'WiFi 6', 'Ports': '4x GbE', 'Couverture': '150m²' },
    stock: 8,
    rating: 4.5,
    reviews: 45
  },
  {
    id: '4',
    name: 'Écran 27" 1440p 165Hz IPS',
    price: 227500,
    description: 'Qualité d\'image exceptionnelle et fluidité parfaite pour le gaming et le travail.',
    category: 'ecrans',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800',
    specs: { 'Résolution': '2560x1440', 'Dalle': 'IPS', 'Fréquence': '165Hz' },
    stock: 5,
    rating: 4.7,
    reviews: 67,
    isFeatured: true
  },
  {
    id: '5',
    name: 'Casque Gaming Surround 7.1',
    price: 52000,
    description: 'Immersion totale avec un son spatialisé et un micro à réduction de bruit.',
    category: 'gaming',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    specs: { 'Audio': '7.1 Virtuel', 'Micro': 'Détachable', 'Compatibilité': 'PC, PS5, Xbox' },
    stock: 30,
    rating: 4.6,
    reviews: 210
  },
  {
    id: '6',
    name: 'Câble HDMI 2.1 Ultra High Speed',
    price: 13000,
    description: 'Supporte la 8K@60Hz et 4K@120Hz pour une expérience visuelle ultime.',
    category: 'cables',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800',
    specs: { 'Longueur': '2m', 'Version': '2.1', 'Bande passante': '48Gbps' },
    stock: 100,
    rating: 4.8,
    reviews: 340
  },
  {
    id: '7',
    name: 'Carte Graphique RTX 4070 Ti',
    price: 552000,
    description: 'Puissance de calcul phénoménale pour le ray tracing et le DLSS 3.',
    category: 'composants',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    specs: { 'VRAM': '12GB GDDR6X', 'Interface': 'PCIe 4.0', 'TDP': '285W' },
    stock: 3,
    rating: 4.9,
    reviews: 28,
    isFeatured: true
  }
];
