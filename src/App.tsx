import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { CategoryPage } from './pages/Category';
import { ProductPage } from './pages/Product';
import { CartPage } from './pages/Cart';
import { AccountPage } from './pages/Account';
import { CheckoutPage } from './pages/Checkout';
import { AuthPage } from './pages/Auth';
import { AdminDashboard } from './pages/Admin';
import { LivreurPage } from './pages/Livreur';
import { NewsletterPopup } from './components/NewsletterPopup';
import { useAppStore } from './store';

export default function App() {
  const setUser = useAppStore((state) => state.setUser);

  React.useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.ok ? res.json() : null)
      .then(user => setUser(user))
      .catch(() => setUser(null));
  }, [setUser]);

  return (
    <Router>
      <div className="min-h-screen bg-[#111111] text-white flex flex-col selection:bg-[#0A84FF] selection:text-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/login" element={<AuthPage type="login" />} />
            <Route path="/register" element={<AuthPage type="register" />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/livreur" element={<LivreurPage />} />
          </Routes>
        </main>
        <Footer />
        <NewsletterPopup />
      </div>
    </Router>
  );
}
