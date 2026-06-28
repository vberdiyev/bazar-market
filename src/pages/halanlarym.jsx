import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import Navigation from '../components/navigation';
import { useFavorites } from '../components/FavoritesContext';
import googlePlay from '../assets/google-play.png';
import appStore from '../assets/app-store.png';
import logo from '../assets/bazar-logo.svg';

export const FavoritesPage = () => {
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      
      <main className="flex-grow max-w-[1440px] mx-auto w-full px-4 md:px-10 py-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium mb-8 hover:text-green-500 transition-colors"
        >
          <span>←</span> My Favorites
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {favorites.length > 0 ? (
            favorites.map((id) => (
              <ProductCard
                key={id}
                id={id}
                title="Organic Bananas"
                price={3.99}
                rating="4.6"
                description="Fresh organic bananas, perfect for smoothies"
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-400">
              No favorites yet.
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-gray-100 pt-16 mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-10 pb-16">
          <div>
            <img src={logo} alt="Karawan" className="h-8 mb-6" />
          </div>

          <div>
            <h4 className="font-bold text-[#4b5563] mb-6 text-lg">Market</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li
                className="cursor-pointer hover:text-green-500 transition-colors"
                onClick={() => navigate('/about')}
              >
                About Us
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#4b5563] mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Phone: +99362636363</li>
              <li>Imo: +99362636363</li>
              <li>Email: info@bazar.com</li>
            </ul>
          </div>

          <div className="flex flex-col items-end">
            <h2 className="text-4xl font-serif text-[#4b5563] mb-10">Bazar Market</h2>
            <div className="space-y-4 text-right">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Mobile Apps</p>
              <div className="flex gap-3 justify-end">
                <img src={googlePlay} alt="Google Play" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" />
                <img src={appStore} alt="App Store" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#4CAF50] py-4 text-center">
          <p className="text-[11px] text-white font-medium uppercase tracking-widest">
            © 2025 All rights reserved | created by zeta.it.lab
          </p>
        </div>
      </footer>
    </div>
  );
};