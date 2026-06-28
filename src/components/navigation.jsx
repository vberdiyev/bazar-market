import React, { useState, useContext } from 'react';
import logo from "../assets/bazar-logo.svg";
import "../App.css";
import { useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';

export default function Navigation() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cart } = useContext(CartContext);

  const categories = [
    "Fresh Produce", "Dairy", "Meat",
    "Beverages", "Bakery", "Seafood"
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="w-full relative">
      <div className="bg-[#4CAF50] px-4 md:px-10 py-2.5 flex items-center justify-between gap-3 md:gap-5">
        <img
          src={logo}
          className="h-8 md:h-10 cursor-pointer object-contain flex-shrink-0"
          alt="Bazar"
          onClick={() => navigate('/')}
        />

        <form onSubmit={handleSearch} className="hidden sm:flex bg-[#F3F4F6] rounded-[30px] flex-1 max-w-[600px] p-1.5 items-center mx-2">
          <div className="hidden lg:flex bg-white rounded-[25px] px-4 py-2 items-center gap-2 text-sm font-semibold whitespace-nowrap shadow-sm cursor-pointer" onClick={() => navigate('/')}>
            <span className="bg-[#4CAF50] w-5 h-5 rounded-full inline-block"></span>
            Bazar Market
          </div>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-none bg-transparent px-4 flex-1 outline-none text-sm w-full"
          />
        </form>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex gap-2.5 text-xs lg:text-sm">
            <button className="h-10 px-4 rounded-full bg-white font-semibold cursor-pointer hover:bg-opacity-90" onClick={() => navigate('/cart')}>
              Orders {cart?.length > 0 && `(${cart.length})`}
            </button>
            <button className="h-10 px-4 rounded-full bg-white font-semibold cursor-pointer hover:bg-opacity-90" onClick={() => navigate('/halanlarym')}>
              Favorites
            </button>
            <button className="h-10 px-4 rounded-full bg-white font-semibold cursor-pointer hover:bg-opacity-90" onClick={() => navigate('/reg')}>
              Sign In
            </button>
          </div>

          <button
            className="md:hidden p-2 text-white outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {isOpen ? <path d="M18 6L6 18M6 6l12 12"/> : <path d="M3 12h18M3 6h18M3 18h18"/>}
            </svg>
          </button>
        </div>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl z-50 transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="p-4 space-y-3">
          <form onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-xl outline-none" 
            />
          </form>
          <div className="grid grid-cols-1 gap-2">
            <button className="w-full p-3 text-left font-semibold border-b" onClick={() => {navigate('/cart'); setIsOpen(false)}}>Orders</button>
            <button className="w-full p-3 text-left font-semibold border-b" onClick={() => {navigate('/halanlarym'); setIsOpen(false)}}>Favorites</button>
            <button className="w-full p-3 text-left font-semibold" onClick={() => {navigate('/reg'); setIsOpen(false)}}>Sign In</button>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-10 py-4 border-b border-gray-200 overflow-x-auto scrollbar-hide bg-white">
        <div className="flex items-center justify-center gap-6 text-sm">
          <strong className="cursor-default text-black font-bold">Categories</strong>
          {categories.map(item => (
            <span
              key={item}
              className="cursor-pointer whitespace-nowrap text-[#444] hover:text-[#4CAF50] transition-colors"
              onClick={() => navigate(`/catalog?category=${item}`)}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
}
