import React, { useContext } from 'react';
import "../App.css";
import waterBottle from '../assets/water.png';
import bannerImg from '../assets/background1.png';
import banner1 from '../assets/banner1.png';
import banimg1 from '../assets/banimg1.png';
import banimg2 from '../assets/banimg2.png';
import banimg3 from '../assets/banimg3.png';
import webBanner2 from '../assets/web-banner2.png';
import webBanner3 from '../assets/web-banner3.png';
import { useFavorites } from './FavoritesContext';
import { CartContext } from './CartContext';

const bannerData = [
  { image: bannerImg, title: "Fresh Produce", subtitle: "Farm fresh daily", color: "white" },
  { image: banner1, title: "Dairy Products", subtitle: "Quality guaranteed", color: "white" },
  { image: banimg1, title: "Bakery Items", subtitle: "Freshly baked", color: "white" },
  { image: banimg2, title: "Meat & Seafood", subtitle: "Premium cuts", color: "white" },
  { image: banimg3, title: "Beverages", subtitle: "Stay refreshed", color: "white" },
  { image: webBanner2, title: "Organic Selection", subtitle: "Healthy choice", color: "white" },
  { image: webBanner3, title: "Frozen Foods", subtitle: "Always ready", color: "white" },
  { image: bannerImg, title: "Pantry Staples", subtitle: "Kitchen essentials", color: "white" },
  { image: banner1, title: "Snacks & More", subtitle: "Quick bites", color: "white" }
];

export const CollectionBannerCard = ({ index = 0 }) => {
  const banner = bannerData[index % bannerData.length];

  return (
    <div className="relative h-[220px] md:h-[240px] rounded-[20px] overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${banner.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <h3 className={`text-${banner.color} font-bold text-xl leading-tight mb-2`}>
          {banner.title}
        </h3>
        <p className="text-white/90 text-sm mb-4">{banner.subtitle}</p>
        <button className="w-fit px-6 py-2 bg-[#4CAF50] text-white text-sm font-semibold rounded-full hover:bg-[#45a049] transition-colors shadow-md">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export const ProductCard = ({ id, title, price, description, rating, image }) => {
  const { isFavorite, toggleFavorite } = useFavorites();

  const { addToCart } = useContext(CartContext);

  const active = isFavorite(id);

  const [imgSrc, setImgSrc] = React.useState(image || waterBottle);
  const [imgError, setImgError] = React.useState(false);

  const handleImageError = () => {
    if (!imgError) {
      setImgError(true);
      setImgSrc(waterBottle);
    }
  };

  return (
    <div className="bg-white rounded-[24px] p-4 border border-gray-100 flex flex-col h-full group w-full max-w-[300px]">
      <div className="relative aspect-square mb-4 bg-[#f0f2f5] rounded-[20px] overflow-hidden flex items-center justify-center">
        <img
          src={imgSrc}
          alt={title}
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <button
          onClick={() => toggleFavorite(id)}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors"
        >
          <svg
            width="20" height="20" viewBox="0 0 24 24"
            fill={active ? "#4CAF50" : "none"}
            stroke={active ? "#4CAF50" : "#d1d5db"}
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col flex-grow px-1">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="font-bold text-[#4b5563] text-lg leading-tight line-clamp-1">
            {title}
          </h3>
          <span className="text-[#4CAF50] font-bold text-lg whitespace-nowrap">
            TMT {price}
          </span>
        </div>

        <p className="text-[#6b7280] text-sm mb-4 line-clamp-2 leading-snug">
          {description}
        </p>

        <div className="mt-auto flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <span className="text-[#4CAF50] text-xl">★</span>
            <span className="text-[#111827] font-bold text-lg">{rating}</span>
          </div>

          <button
            onClick={() => addToCart({ id, title, price, rating, description, image })}
            className="h-10 w-20 flex items-center justify-center bg-[#4CAF50] text-white rounded-full hover:bg-[#45a049] transition-colors shadow-sm active:scale-95"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};