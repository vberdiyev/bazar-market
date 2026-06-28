
import nikeLogo from '../assets/nike-logo.png';
import airpods from '../assets/airpods.png';
import sneakers from '../assets/sneakers.jpg';
import sneakLogo from '../assets/sneak-logo.png';
import "../App.css";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import bigNike1 from '../assets/nikePink.png';
import bigNike2 from '../assets/nikeGreen.png';
import bigNike3 from '../assets/nikeWhite.png';

const sneakerVariants = [
  { id: 1, bigSrc: bigNike1, thumbSrc: bigNike1, alt: 'Pink' },
  { id: 2, bigSrc: bigNike2, thumbSrc: bigNike2, alt: 'Green' },
  { id: 3, bigSrc: bigNike3, thumbSrc: bigNike3, alt: 'Grey' },
];

export const NikeFuturaCard = () => {
  const [selectedId, setSelectedId] = useState(1);
  const navigate = useNavigate();
  const selectedSneaker = sneakerVariants.find(s => s.id === selectedId);

  return (
    <section className="bg-slate-50 p-6 md:p-12 min-h-screen flex items-center">
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="bg-white rounded-[32px] shadow-sm p-8 md:p-16 flex flex-col md:flex-row items-center gap-16 relative overflow-hidden">
          
          <img src={nikeLogo} alt="Nike" className="absolute top-10 left-10 h-6 w-auto z-10" />

          <div className="flex-1 flex justify-center items-center w-full h-[300px] md:h-[500px]">
            <img 
              key={selectedId} 
              src={selectedSneaker.bigSrc} 
              alt={selectedSneaker.alt} 
              className="w-full h-full object-contain transition-all duration-500 transform scale-110 hover:rotate-[-5deg]"
            />
          </div>

          <div className="hidden md:block w-[1px] bg-slate-200 h-[450px]" />

          <div className="flex-1 flex flex-col justify-center w-full">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold uppercase text-[#c4a494] leading-[1.1]">
                Nike Air Max <br /> 90 Futura
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-[450px]">
                The Nike Air Max 90 Futura re-imagines the icon of Air through your eyes—from design to testing to styling.
              </p>
            </div>

            <div className="mt-12 space-y-10">
              <div className="flex flex-wrap gap-4 items-center">
                {sneakerVariants.map((variant) => (
                  <button 
                    key={variant.id}
                    onClick={() => setSelectedId(variant.id)}
                    className={`h-20 w-28 bg-[#f8f8f8] rounded-2xl overflow-hidden border-2 transition-all duration-300
                      ${selectedId === variant.id ? 'border-[#c4a494] shadow-md scale-105' : 'border-transparent hover:border-slate-200'}`}
                  >
                    <img src={variant.thumbSrc} alt={variant.alt} className="w-full h-full object-contain p-2" />
                  </button>
                ))}
                <div className="h-20 px-6 flex items-center justify-center rounded-2xl bg-[#f8f8f8] text-slate-400 text-sm border-2 border-transparent border-dashed">
                  your design
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button className="group flex items-center gap-4 bg-[#c4a494] hover:bg-[#b39383] text-white px-12 py-5 rounded-lg transition-all uppercase tracking-[0.2em] text-xs font-bold">
                  learn more
                  <span className="text-xl transition-transform group-hover:translate-x-2">→</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


export const FallCollectionBanner = () => {
  return (
    <div className="w-full bg-white p-6 md:p-10">
      <div className="max-w-[1440px] mx-auto space-y-6 md:space-y-10">
        <div 
          className="relative w-full h-[250px] md:h-[420px] rounded-[24px] overflow-hidden bg-center bg-cover flex items-center p-8 md:p-16"
          style={{ backgroundImage: `url(${sneakers})` }}
        >
          <div className="relative z-10 w-full max-w-[400px] text-white">
            <h1 className="text-3xl md:text-5xl font-extrabold uppercase leading-tight tracking-tight">
              NEW FALL COLLECTION
            </h1>
          </div>
          <div className="absolute inset-0 bg-black/30 z-0"></div>
          <div className="absolute top-8 right-8 z-10 text-right text-white max-w-[200px]">
            <p className="text-[11px] md:text-[13px] uppercase leading-snug">
              SNEAKERS MADE OF WATER-REPELLENT FABRIC
            </p>
            <button className="mt-2 text-[11px] md:text-[13px] uppercase px-4 py-1.5 border border-white rounded font-medium hover:bg-white hover:text-black transition-colors">
              LEARN MORE
            </button>
          </div>
          <img 
            src={sneakLogo} 
            alt="SNEAKERS FU" 
            className="absolute bottom-6 right-8 h-4 w-auto z-10 opacity-70"
          />
        </div>
        <div className="relative w-full rounded-[24px] overflow-hidden bg-black flex flex-col md:flex-row items-center justify-between p-8 md:p-16 text-white min-h-[350px]">
          <svg className="absolute top-8 left-10 h-6 w-auto opacity-70" fill="currentColor" viewBox="0 0 170 170">
            <path d="M150.37,130.25c-2.45,3.66-10,13.23-10,13.23c-13,13-18.49,15.65-35.33,16h-1.42c-12.06,0-17.76-4.43-31.78-4.43c-12.65,0-19.38,4.31-30.82,4.31l-0.34,0c-15.39,0-26.6-14.73-35.13-27.14C3.89,129.5,0,107.41,0,88.42c0-18.15,3.46-32.93,12-42.3c6.12-6.73,15.74-12.33,28-12.33c0.34,0,0.67,0,1,0.01c10.12,0.18,17.43,5.64,28,5.64c10.94,0,16.51-5.64,28-5.64h0.62c11.36,0,21.07,4.86,28,11.51c11.06,10.63,16,29,16,42.13C170,105,163.78,121.78,150.37,130.25Z"></path>
            <path d="M123.63,0c0,15.01-6,28.29-16.12,38.1c-10,9.7-22.61,15.54-36.51,15.54l-0.34,0v-0.5c0-14.1,6.13-27.24,15.89-36.81C96.25,6.72,109,1,123.12,1H123.63Z"></path>
          </svg>
          <div className="flex-1 flex justify-center items-center h-full relative z-10 py-6 md:py-0">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">AirPods</h1>
            <img 
              src={airpods} 
              alt="AirPods Pro" 
              className="w-full max-w-[280px] h-auto object-contain mx-6 md:mx-10 scale-110" 
            />
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">Pro</h1>
          </div>
          <div className="w-full md:max-w-[320px] text-right space-y-5 md:space-y-6 flex-shrink-0 relative z-10 pt-6 md:pt-0">
            <div className="flex items-start justify-end gap-2 text-[10px] md:text-xs">
              <span className="text-[9px] md:text-[11px] text-slate-300 max-w-[140px] leading-tight pt-1">of listening time with multiple additional charges in the case</span>
              <div className="font-semibold text-white whitespace-nowrap"><span className="text-xl md:text-2xl font-bold">24</span> hrs</div>
            </div>
            <div className="flex items-start justify-end gap-2 text-[10px] md:text-xs">
              <span className="text-[9px] md:text-[11px] text-slate-300 max-w-[140px] leading-tight pt-1">of listening time on one charge</span>
              <div className="font-semibold text-white whitespace-nowrap"><span className="text-xl md:text-2xl font-bold">4.5</span> hrs</div>
            </div>
            <div className="flex items-start justify-end gap-2 text-[10px] md:text-xs">
              <span className="text-[9px] md:text-[11px] text-slate-300 max-w-[140px] leading-tight pt-1">of listening time on only 5 minutes of charging</span>
              <div className="font-semibold text-white whitespace-nowrap"><span className="text-xl md:text-2xl font-bold">1</span> hrs</div>
            </div>
            <div className="flex justify-end pt-4">
              <button onClick={() => navigate('/catalog')} className="flex items-center gap-2 text-white border-b-2 border-white pb-1 font-semibold text-[13px] md:text-[15px] group">
                buy now <span className="text-lg transition-transform group-hover:translate-x-1.5">→</span>
              </button>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/10 to-transparent z-0 pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};







{/*}
export default function HeroBanner() {
  const shoeVariants = [
    { color: "green", img: nikeGreen, selected: false },
    { color: "white", img: nikeWhite, selected: false },
    { color: "pink2", img: nikePink2, selected: true }, 
  ];

  return (
    <section className="hero-container">
      <div className="hero-grid">      
        <div className="hero-left-column">
          <div className="hero-banner-mini fall-collection" style={{ backgroundImage: `url(${sneakers})` }}>
            <div className="banner-overlay">
              <h2 className="banner-title">NEW<br/>FALL<br/>COLLECTION</h2>
              
              <button className="banner-btn">LEARN MORE</button>

              <div className="fall-right-content">
                <p className="banner-desc-mini">Sneakers made of water-repellent fabric</p>
                <img src={sneakLogo} className="banner-brand-logo-mini" alt="brand logo" />
              </div>
            </div>
          </div>

          <div className="hero-banner-mini airpods-pro">
            <div className="banner-overlay-dark airpods-layout">
              <span className="apple-icon"></span>
              
              <div className="airpods-main-content">
                <div className="airpods-brand-text">
                  <h3 className="brand-name">AirPods</h3>
                </div>
                
                <div className="airpods-image-container">
                  <img src={airpods} alt="AirPods Pro" className="airpods-img" />
                </div>

                <div className="airpods-brand-text">
                  <h3 className="brand-name">Pro</h3>
                </div>
              </div>

              <div className="airpods-sidebar">
                <div className="spec-item">
                  <div className="spec-row">
                    <span className="spec-val">24</span>
                    <span className="spec-unit">hrs</span>
                  </div>
                  <p className="spec-desc">of listening time with multiple additional charges in the case</p>
                </div>

                <div className="spec-item">
                  <div className="spec-row">
                    <span className="spec-val">4.5</span>
                    <span className="spec-unit">hrs</span>
                  </div>
                  <p className="spec-desc">of listening time on one charge</p>
                </div>

                <div className="spec-item">
                  <div className="spec-row">
                    <span className="spec-val">1</span>
                    <span className="spec-unit">hours</span>
                  </div>
                  <p className="spec-desc">of listening time on only 5 minutes of charging</p>
                </div>

                <a href="#" className="buy-now-link">buy now →</a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-right-column">
          <div className="hero-card-product">
            <img src={nikeLogo} alt="Nike" className="product-brand-logo" />
            
            <div className="product-layout">
              <div className="product-main-view">
                <img src={nikePink} alt="Main Sneaker" className="product-main-img" />
              </div>
              
              <div className="product-divider"></div>
              
              <div className="product-details">
                <h1 className="product-title">NIKE AIR MAX 90 FUTURA</h1>
                <p className="product-desc">
                  he nike air max 90 futura re-imagines the icon of air through your eyes — from design to testing to styling.
                </p>
                
                <div className="product-customizer">
                  <div className="variant-grid">
                    {[...shoeVariants, ...shoeVariants].map((item, index) => (
                      <div key={index} className={`variant-thumb ${index === 2 ? 'selected' : ''}`}>
                        <img src={item.img} alt={item.color} />
                      </div>
                    ))}
                  </div>
                  <div className="design-labels">
                    <span className="add-design-text">your design</span>
                    <span className="add-design-text">your design</span>
                  </div>
                </div>
                
                <button className="product-btn-action">learn more →</button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
} {*/}