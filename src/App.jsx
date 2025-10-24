import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Outlet, useParams, useNavigate, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import ProductDetailPage from './pages/ProductDetailPage';
import RutaProtegida from './components/auth/RutaProtegida';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage from './pages/NotFoundPage'
import CartPage from './components/cart/CartPage'

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const API_URL = 'https://fakestoreapi.com/products';
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (productToAdd) => {
    setCart(prevCart => [...prevCart, productToAdd]);
    console.log("Producto agregado:", productToAdd.title);
  };
  
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          
          <Route 
            index 
            element={
              <HomePage 
                products={products}
                loading={loading}
                error={error}
                onAddToCart={handleAddToCart}
              />
            } 
          />
          <Route 
            path="productos" 
            element={
              <HomePage 
                products={products}
                loading={loading}
                error={error}
                onAddToCart={handleAddToCart}
              />
            } 
          />
          <Route path="contacto" element={<ContactPage />} />
          <Route 
            path="login" 
            element={<LoginPage onLogin={handleLogin} />} 
          />
          <Route 
            path="producto/:id" 
            element={
              <ProductDetailPage 
                products={products} 
                onAddToCart={handleAddToCart} 
              />
            } 
          />
          <Route 
            path="carrito"
            element={<CartPage cartItems={cart} />}
          />
          
          <Route element={<RutaProtegida isLoggedIn={isLoggedIn} />}>
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;