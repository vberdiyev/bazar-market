import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navigation from '../components/navigation';
import { ProductCard } from '../components/ProductCard';
import products from '../data/products';
import { Footer } from '../components/ProductSection';

export const CatalogPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');

  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All Products');

  const categories = ['All Products', 'Fresh Produce', 'Dairy', 'Meat', 'Beverages', 'Bakery', 'Seafood'];

  let filteredProducts = selectedCategory === 'All Products'
    ? products
    : products.filter(p => p.category === selectedCategory);

  if (searchParam) {
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(searchParam.toLowerCase())
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-grow max-w-[1440px] mx-auto w-full px-4 md:px-10 py-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium mb-8 hover:text-green-500 transition-colors"
        >
          <span>←</span> Back
        </button>

        <h1 className="text-3xl font-bold mb-8">
          {searchParam ? `Search results for "${searchParam}"` : selectedCategory}
        </h1>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.name}
              price={product.price}
              rating={product.rating.toString()}
              description={product.description}
              image={product.image}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            No products found in this category.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
