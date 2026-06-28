import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/navigation';
import { DoubleRow } from '../components/ProductSection';
import { ProductCard } from '../components/ProductCard';
import waterBottle from '../assets/water.png';
import banner1 from '../assets/web-banner2.png';
import banner2 from '../assets/web-banner3.png';
import googlePlay from '../assets/google-play.png';
import appStore from '../assets/app-store.png';
import logo from '../assets/bazar-logo.svg';

export const ProductDetailPage = () => {
  const navigate = useNavigate();

  const productData = {
    id: 'product-detail-1',
    title: "Organic Bananas",
    price: 3.99,
    rating: "4.6",
    description: "Fresh organic bananas, perfect for smoothies and snacks"
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navigation />

      <main className="flex-grow max-w-[1440px] mx-auto w-full px-4 md:px-10 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium mb-6 hover:text-green-500 transition-colors"
        >
          <span>←</span> My Cart
        </button>

        <section className="mb-12">
          <div className="text-sm text-gray-500 mb-2 uppercase font-semibold">Beverages</div>
          <h1 className="text-2xl font-bold mb-6 text-gray-800">Discounts & Promotions</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 flex flex-col md:flex-row gap-10 bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="w-full md:w-1/2 aspect-square bg-[#f0f2f5] rounded-2xl overflow-hidden">
                <img src={waterBottle} alt="Mineral Water" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex flex-col justify-between py-2">
                <div>
                  <h2 className="text-4xl font-bold text-gray-800 mb-2">Organic Bananas</h2>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <span className="text-orange-400 text-xl">★</span>
                      <span className="font-bold text-lg">4.6</span>
                    </div>
                    <div className="flex text-orange-400 tracking-tighter">★★★★★</div>
                    <span className="text-orange-400 text-sm">4.6 Reviews</span>
                  </div>

                  <div className="text-3xl font-bold text-[#4CAF50] mb-6">TMT 3.99</div>
                  
                  <div className="flex gap-3 mb-6">
                    {['Small', 'Medium', 'Large', 'Bunch'].map(size => (
                      <button key={size} className="px-4 py-1.5 border border-gray-200 rounded-md text-xs font-bold hover:border-green-500">
                        {size}
                      </button>
                    ))}
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                    Fresh organic bananas sourced from local farms. Rich in potassium and perfect for smoothies, baking, or eating fresh. Each bunch contains 5-7 bananas at peak ripeness.
                  </p>
                </div>

                <div className="flex gap-4 mt-8">
                  <button className="flex-1 h-12 border border-green-500 text-green-500 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-green-50 transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                    Favorite
                  </button>
                  <button className="flex-[1.5] h-12 bg-[#4CAF50] text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors shadow-lg shadow-green-200">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    Buy Now
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <img src={banner1} alt="Promo 1" className="w-full h-1/2 object-cover rounded-3xl shadow-sm" />
              <img src={banner2} alt="Promo 2" className="w-full h-1/2 object-cover rounded-3xl shadow-sm" />
            </div>
          </div>
        </section>

        <div className="mb-12">
          <DoubleRow title="Discounts & Promotions" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
            {[...Array(5)].map((_, i) => (
              <ProductCard key={i} {...productData} />
            ))}
          </div>
        </div>

        
      </main>

      <footer className="border-t border-gray-100 pt-16 mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-10 pb-16">
          <div>
            <img src={logo} alt="Karawan" className="h-8 mb-6" />
          </div>
          <div>
            <h4 className="font-bold text-[#4b5563] mb-6">Market</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="cursor-pointer hover:text-green-500 transition-colors" onClick={() => navigate('/about')}>About Us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[#4b5563] mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Phone: +99362636363</li>
              <li>Imo: +99362636363</li>
              <li>Email: info@bazar.com</li>
            </ul>
          </div>
          <div className="flex flex-col items-end">
            <h2 className="text-4xl font-serif text-[#4b5563] mb-10 text-right leading-tight">Bazar Market</h2>
            <div className="space-y-4 text-right">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Mobile Apps</p>
              <div className="flex gap-3 justify-end">
                <img src={googlePlay} alt="Google Play" className="h-10 cursor-pointer" />
                <img src={appStore} alt="App Store" className="h-10 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#4CAF50] py-4 text-center">
          <p className="text-[10px] text-white font-medium uppercase tracking-[0.2em]">
            © 2025 All rights reserved | created by zeta.it.lab
          </p>
        </div>
      </footer>
    </div>
  );
};