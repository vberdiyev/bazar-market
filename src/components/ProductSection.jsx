import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductCard, CollectionBannerCard } from './ProductCard';
import products from '../data/products';
import "../App.css";
import mangoLogo from "../assets/mango.png";
import defacto from "../assets/defacto.png";
import pullbear from "../assets/pullbear.png";
import berska from "../assets/bershka.png";
import bianco from "../assets/bianco.png";
import stradivarius from "../assets/stardivarius.png";
import madmext from "../assets/madmext.png";
import hm from "../assets/hm.png";
import happiness from "../assets/happiness.png";
import bannerImg from "../assets/banner1.png"
import banimg1 from "../assets/banimg1.png"
import banimg2 from "../assets/banimg2.png"
import banimg3 from "../assets/banimg3.png"
import logo from "../assets/bazar-logo.svg";
import googlePlay from '../assets/google-play.png'; 
import appStore from '../assets/app-store.png'; 
import sneakers from '../assets/sneakers.jpg'; 
import nikeLogo from '../assets/nike-logo.png';
import sneakLogo from '../assets/sneak-logo.png';
import airpods from '../assets/airpods.png';
import bigNike1 from '../assets/nikePink.png';
import bigNike2 from '../assets/nikeGreen.png';
import bigNike3 from '../assets/nikeWhite.png';
import chef1 from '../assets/chef1.png';
import chef2 from '../assets/chef2.png';
import chef3 from '../assets/chef3.png';
import webBanner2 from '../assets/web-banner2.png';
import webBanner3 from '../assets/web-banner3.png';

const sneakerVariants = [
  { id: 1, bigSrc: bigNike1, thumbSrc: bigNike1, alt: 'Pink' },
  { id: 2, bigSrc: bigNike2, thumbSrc: bigNike2, alt: 'Green' },
  { id: 3, bigSrc: bigNike3, thumbSrc: bigNike3, alt: 'Grey' },
];

export const PromoGridSection = () => {
  const [selectedId, setSelectedId] = useState(1);
  const selectedSneaker = sneakerVariants.find(s => s.id === selectedId);

  return (
    <section className="max-w-[1440px] mx-auto p-4 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div
            className="relative w-full aspect-[21/9] rounded-[20px] overflow-hidden bg-center bg-cover flex items-center p-8 shadow-sm"
            style={{ backgroundImage: `url(${sneakers})` }}
          >
            <div className="relative z-10 text-white max-w-[220px]">
              <h2 className="text-2xl md:text-3xl font-black uppercase leading-[1.1] tracking-tight">
                FRESH <br /> ARRIVALS
              </h2>
            </div>
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute top-6 right-8 z-10 text-right text-white">
              <p className="text-[10px] md:text-[11px] uppercase leading-tight max-w-[130px] mb-3 opacity-90 tracking-wide">
                PREMIUM QUALITY PRODUCTS DELIVERED DAILY
              </p>
              <button className="text-[10px] uppercase px-4 py-1.5 border border-white/60 rounded-sm font-bold hover:bg-white hover:text-black transition-all">
                SHOP NOW
              </button>
            </div>
          </div>

          <div className="relative w-full aspect-[21/9] rounded-[20px] overflow-hidden bg-gradient-to-br from-[#4CAF50] to-[#45a049] flex items-center justify-between px-10 py-6 shadow-sm text-white">
            <div className="flex items-center gap-6 z-10 flex-1 justify-center pr-4">
              <span className="font-bold text-2xl md:text-3xl">Fresh</span>
              <img src={airpods} alt="Products" className="h-28 md:h-36 object-contain drop-shadow-[0_10px_20px_rgba(255,255,255,0.1)]" />
              <span className="font-bold text-2xl md:text-3xl">Daily</span>
            </div>
            <div className="text-right space-y-3 z-10 pr-2">
              <div className="flex flex-col">
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-xl font-bold">100%</span>
                  <span className="text-[10px] text-white/80">fresh</span>
                </div>
                <p className="text-[8px] text-white/70 leading-[1] text-right">quality guaranteed <br/>products</p>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline justify-end gap-1">
                  <span className="text-xl font-bold">24/7</span>
                  <span className="text-[10px] text-white/80">open</span>
                </div>
                <p className="text-[8px] text-white/70 leading-[1] text-right">always here <br/>for you</p>
              </div>
              <button className="text-[11px] border-b border-white/60 pb-0.5 font-bold mt-2 hover:border-white transition-all uppercase tracking-wider">
                order now →
              </button>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 h-full">
          <div className="bg-[#f8f8f8] rounded-[20px] h-full flex flex-col p-8 md:p-10 relative overflow-hidden shadow-sm">
            <img src={nikeLogo} alt="Logo" className="absolute top-8 left-8 h-5 w-auto z-10 opacity-30" />
            <div className="flex flex-col md:flex-row items-center h-full gap-2">
              <div className="flex-1 flex justify-center items-center w-full px-4">
                <img
                  key={selectedId}
                  src={selectedSneaker.bigSrc}
                  alt={selectedSneaker.alt}
                  className="w-full max-w-[420px] h-auto object-contain transition-all duration-500"
                />
              </div>
              <div className="hidden md:block w-px bg-gray-300 h-[320px] mx-4 opacity-50" />
              <div className="flex-1 flex flex-col justify-center h-full">
                <div className="mb-6">
                  <h2 className="text-3xl md:text-[42px] font-bold uppercase text-[#4CAF50] leading-[1] mb-3 tracking-tight">
                    PREMIUM <br /> SELECTION
                  </h2>
                  <p className="text-gray-500 text-[11px] leading-relaxed max-w-[280px]">
                    Discover our carefully curated collection of premium products, selected with care for quality and freshness.
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-x-2 gap-y-4 max-w-[380px]">
                  {sneakerVariants.map((variant) => (
                    <div key={`row1-${variant.id}`} className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedId(variant.id)}
                        className={`w-20 h-14 bg-white rounded-md p-2 border transition-all flex items-center justify-center
                        ${selectedId === variant.id ? 'border-[#4CAF50] ring-1 ring-[#4CAF50] shadow-sm' : 'border-gray-200 opacity-80'}`}
                      >
                        <img src={variant.thumbSrc} alt="" className="w-full h-full object-contain" />
                      </button>
                      <div className="w-px h-10 bg-gray-200" />
                    </div>
                  ))}
                  <div className="flex items-center">
                    <div className="w-20 h-14 flex items-center justify-center rounded-md bg-white border border-gray-200 text-gray-400 text-[9px] uppercase font-bold text-center leading-[1]">
                      more items
                    </div>
                  </div>
                  {sneakerVariants.map((variant) => (
                    <div key={`row2-${variant.id}`} className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedId(variant.id)}
                        className={`w-20 h-14 bg-white rounded-md p-2 border transition-all flex items-center justify-center
                        ${selectedId === variant.id ? 'border-[#4CAF50] ring-1 ring-[#4CAF50] shadow-sm' : 'border-gray-200 opacity-80'}`}
                      >
                        <img src={variant.thumbSrc} alt="" className="w-full h-full object-contain" />
                      </button>
                      <div className="w-px h-10 bg-gray-200" />
                    </div>
                  ))}
                  <div className="flex items-center">
                    <div className="w-20 h-14 flex items-center justify-center rounded-md bg-white border border-gray-200 text-gray-400 text-[9px] uppercase font-bold text-center leading-[1]">
                      more items
                    </div>
                  </div>
                </div>
                <div className="mt-10 flex justify-end">
                  <button className="flex items-center gap-3 bg-[#4CAF50] hover:bg-[#45a049] text-white px-8 py-2 rounded-full transition-all uppercase tracking-widest text-[11px] font-bold shadow-sm">
                    shop now
                    <span className="text-lg leading-none">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const generateProducts = (count, prefix) => {
  const productPool = products.slice(0, Math.min(count, products.length));
  return productPool.map((p, i) => ({
    id: `${prefix}-${p.id}-${i}`,
    title: p.name,
    price: p.price,
    description: p.description,
    rating: p.rating.toString(),
    image: p.image
  }));
};

const defaultProducts = generateProducts(6, 'default');
const secondRowProducts = generateProducts(6, 'second').map((p, i) => ({
  ...products[i + 6] ? {
    id: `second-${products[i + 6].id}-${i}`,
    title: products[i + 6].name,
    price: products[i + 6].price,
    description: products[i + 6].description,
    rating: products[i + 6].rating.toString(),
    image: products[i + 6].image
  } : p
}));

export const NewCollectionsSection = ({
  title = "New Arrivals",
  subtitle = "Explore what's popular this week with our fresh collections."
}) => {
  return (
    <section className="max-w-[1440px] mx-auto py-10 px-4 md:px-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#1f2937] tracking-tight mb-1">
          {title}
        </h2>
        <p className="text-gray-400 text-sm">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array(9).fill(null).map((_, index) => (
          <CollectionBannerCard key={index} index={index} />
        ))}
      </div>
    </section>
  );
};
export const DoubleRow = ({
  title = "Discounts & Promotions",
  subtitle = "Great deals for family shopping and everyday essentials."
}) => {
  return (
    <section className="max-w-[1440px] mx-auto py-10 px-4 md:px-10 overflow-hidden">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#1f2937] tracking-tight mb-1">
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-500 text-sm italic">
            {subtitle}
          </p>
        )}
      </div>
      
      <div className="space-y-10">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {defaultProducts.map((item, index) => (
            <div key={`row1-${item.id}-${index}`} className="flex-shrink-0 w-[240px] md:w-[280px] snap-start">
              <ProductCard {...item} />
            </div>
          ))}
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {secondRowProducts.map((item, index) => (
            <div key={`row2-${item.id}-${index}`} className="flex-shrink-0 w-[240px] md:w-[280px] snap-start">
              <ProductCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export const Partners = ({
    title = "Top Brands",
    subtitle = "Shop from the most trusted and popular brands."
}) => {
    const logos = [mangoLogo, stradivarius, defacto, berska, pullbear, hm, happiness, madmext, bianco];

    return (
        <section className="max-w-[1440px] mx-auto my-8 px-4 md:px-10">
            <div className="bg-[#fdf5f3] rounded-xl p-8">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-[#2d3142]">{title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-4">
                    {logos.map((logo, i) => (
                        <div
                            key={i}
                            className="aspect-square bg-white rounded-2xl shadow-sm flex items-center justify-center p-4 hover:shadow-md transition-shadow duration-300 cursor-pointer"
                        >
                            <img
                                src={logo?.src || logo}
                                alt={`brand-${i}`}
                                className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export const BannerSec = ({
  title = "Non-Alcoholic Beverages",
  subtitle = "Perfect refreshments for family gatherings and celebrations."
}) => {
  const sideProducts = generateProducts(2, 'side');

  return (
    <section className="products-container my-10 px-4 md:px-10">
      <div className="section-header mb-6">
        <h2 className="text-2xl font-bold text-[#2D3142]">{title}</h2>
        <p className="text-gray-500 text-sm">{subtitle}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-5 items-stretch">
        <div className="flex flex-row gap-5 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
          {sideProducts.map((item, index) => (
            <div key={index} className="flex-shrink-0 w-[280px] md:w-[320px]">
              <ProductCard {...item} />
            </div>
          ))}
        </div>

        <div className="flex-grow">
          <div className="h-full min-h-[300px] lg:min-h-full w-full rounded-[20px] overflow-hidden">
            <img 
              src={bannerImg} 
              alt="Promotion Banner" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export const PromoBanners = () => {
  return (
    <section className="max-w-[1440px] mx-auto my-8 px-4 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="md:col-span-2 relative h-[300px] md:h-[450px] rounded-2xl overflow-hidden group">
          <img 
            src={banimg1} 
            alt="Erkek sagatlar" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-start p-8 md:p-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-2">
              Men's Watches
            </h2>
            <p className="text-white text-lg md:text-xl mb-8 opacity-90">
              30-40% discount
            </p>
            <button className="px-8 py-2 border border-white text-white rounded-full hover:bg-white hover:text-black transition-colors duration-300 text-sm font-medium">
              buy now
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 h-[300px] md:h-[450px]">
          
     
          <div className="flex-1 rounded-2xl overflow-hidden relative group">
            <img 
              src={banimg2} 
              alt="Promotion 2" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="flex-1 rounded-2xl overflow-hidden relative group">
            <img 
              src={banimg3} 
              alt="Promotion 3" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

        </div>

      </div>
    </section>
  );
};


export const DiscountSection = ({
  title = "Discounts & Promotions",
  subtitle = "Great deals for family shopping and everyday essentials."
}) => {

  const products = generateProducts(8, 'discount');

  return (
    <section className="py-8 px-4 md:px-8 max-w-[1440px] mx-auto overflow-hidden">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x">
        {products.map((item, index) => (
          <div key={index} className="flex-shrink-0 snap-start w-[280px]">
            <ProductCard {...item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export const RecommendedLinks = ({
  title = "You might also like",
  subtitle = "Handpicked recommendations based on popular choices."
}) => {
  const links = [
    "iPhone 14", "Samsung Galaxy S23", "iPad Pro", "MacBook Air",
    "AirPods Pro", "Apple Watch", "Sony Headphones", "Canon Camera",
    "Nintendo Switch", "PS5 Console", "Xbox Series X", "Kindle",
    "GoPro Hero", "DJI Drone", "Smart TV 4K", "Ring Doorbell",
    "Nest Thermostat", "Echo Dot", "Google Pixel", "Surface Pro",
    "Dell Monitor", "Logitech Mouse", "Mechanical Keyboard", "Gaming Chair"
  ];

  return (
    <section className="max-w-[1440px] mx-auto my-10 px-4 md:px-10">

      <div className="section-header mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        {links.map((text, index) => (
          <button 
            key={index}
            className="w-full py-3 px-4 bg-[#F5F5F5] hover:bg-[#EAEAEA] text-[#4F4F4F] text-sm md:text-base rounded-full transition-colors duration-200 text-center truncate"
          >
            {text}
          </button>
        ))}
      </div>
    </section>
  );
};

export const CategoryFooterGrid = () => {
  const navigate = useNavigate();

  const categories = [
    "Recommended",
    "Gift Items",
    "Discounts",
    "Fresh Produce",
    "Meat, Poultry & Fish",
    "Dairy Products",
    "Food & Culinary",
    "Non-Alcoholic Drinks",
    "Healthy Eating",
    "Personal Care & Cosmetics",
    "Cleaning Supplies",
    "Household & Appliances",
    "Baby Products",
    "School & Office Supplies",
    "Pet Supplies"
  ];

  return (
    <section className="max-w-[1440px] mx-auto my-12 px-4 md:px-10 border-t border-gray-100 pt-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">

        {Array(6).fill(null).map((_, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-3">
            {categories.map((item, index) => (
              <button
                key={index}
                onClick={() => navigate(`/catalog?category=${item}`)}
                className="text-[#7E7E7E] text-[13px] hover:text-green-500 transition-colors duration-200 leading-tight text-left"
              >
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};


export const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-white pt-16">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          <div>
            <img src={logo} alt="Karawan Logo" className="h-12 w-auto mb-4" />
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-700 mb-6">Market</h4>
            <ul className="space-y-4">
              <li><button onClick={() => navigate('/about')} className="text-slate-500 hover:text-green-500 transition-colors">About Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-700 mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li>Phone: <span className="text-slate-400">+99362636363</span></li>
              <li>Imo: <span className="text-slate-400">+99362636363</span></li>
              <li>Email: <span className="text-slate-400">info@bazar.com</span></li>
            </ul>
          </div>

          <div className="flex flex-col items-start lg:items-end">
            <h2 className="text-3xl font-serif italic text-slate-500 mb-8">Bazar Market</h2>

            <div className="w-full lg:w-auto">
              <p className="text-slate-700 font-bold mb-4">Mobile Apps</p>
              <div className="flex gap-3">
                <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <img src={googlePlay} alt="Google Play" className="h-10" />
                </a>
                <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <img src={appStore} alt="App Store" className="h-10" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="bg-[#2d3142] py-4">
        <p className="text-center text-white text-sm font-medium">
          © 2025 All rights reserved | created by zeta.it.lab
        </p>
      </div>
    </footer>
  );
};

export const ChefSection = () => {
  return (
    <section className="max-w-[1440px] mx-auto py-10 px-4 md:px-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#1f2937] tracking-tight mb-1">
          Featured Chefs
        </h2>
        <p className="text-gray-400 text-sm">
          Discover culinary excellence from our featured chefs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative rounded-[20px] overflow-hidden group">
          <img
            src={chef1}
            alt="Chef 1"
            className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <div className="text-white">
              <h3 className="text-xl font-bold mb-1">Master Chef</h3>
              <p className="text-sm opacity-90">Italian Cuisine Specialist</p>
            </div>
          </div>
        </div>

        <div className="relative rounded-[20px] overflow-hidden group">
          <img
            src={chef2}
            alt="Chef 2"
            className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <div className="text-white">
              <h3 className="text-xl font-bold mb-1">Executive Chef</h3>
              <p className="text-sm opacity-90">French Cuisine Expert</p>
            </div>
          </div>
        </div>

        <div className="relative rounded-[20px] overflow-hidden group">
          <img
            src={chef3}
            alt="Chef 3"
            className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <div className="text-white">
              <h3 className="text-xl font-bold mb-1">Pastry Chef</h3>
              <p className="text-sm opacity-90">Dessert Specialist</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ExtraBanners = () => {
  return (
    <section className="max-w-[1440px] mx-auto py-10 px-4 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative rounded-[20px] overflow-hidden group h-[300px]">
          <img
            src={webBanner2}
            alt="Special Offer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="relative rounded-[20px] overflow-hidden group h-[300px]">
          <img
            src={webBanner3}
            alt="New Arrivals"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};