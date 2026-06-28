import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import { CatalogPage } from './pages/catalog';
import { AuthPage } from './components/reg';
import { AboutUs } from './pages/about';
import { FavoritesPage } from './pages/halanlarym';
import { ProductDetailPage } from './pages/producrpg';
import { FavoritesProvider } from './components/FavoritesContext';
import { CartProvider } from './components/CartContext';
import { CartPage } from './pages/CartPage';

function App() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/catalog" element={<CatalogPage/>} />
            <Route path="/reg" element={<AuthPage />} />
            <Route path="/about" element={<AboutUs/>} />
            <Route path="/products" element={<ProductDetailPage/>} />
            <Route path="/halanlarym" element={<FavoritesPage />} />

            <Route path="*" element={<div className="p-20 text-center text-red-500">404: Page not found</div>} />
          </Routes>
        </Router>
      </CartProvider>
    </FavoritesProvider>
  );
}
export default App;