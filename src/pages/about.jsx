import React from 'react';
import { useNavigate } from 'react-router-dom';
import googlePlay from '../assets/google-play.png';
import appStore from '../assets/app-store.png';
import logo from '../assets/bazar-logo.svg';
import Navigation from '../components/navigation';
import "../App.css";

export const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white font-sans">
        <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-10">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm font-medium mb-12 hover:text-green-500 transition-colors"
          >
            <span>←</span> Back
          </button>

          <div className="text-center mb-16">
            <h1 className="text-3xl font-serif text-[#4CAF50] mb-4">About Us</h1>
            <p className="text-gray-500 max-w-lg mx-auto">
              A journey for making successful online marketplace with the best services
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            </div>

            <div className="space-y-6 text-gray-600 leading-relaxed text-sm">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer feugiat urna id leo euismod rhoncus. Aliquam erat volutpat. Nulla id aliquam neque, at dignissim quam. Praesent et lacus accumsan, consequat nisl a, mattis sapien.
              </p>
              <p>
                Nam sodales ullamcorper aliquet. Phasellus ut pretium libero, vitae imperdiet purus. Sed sed tincidunt velit. Aliquam vitae ipsum molestie, vehicula nisi quis, finibus leo.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer feugiat urna id leo euismod rhoncus. Aliquam erat volutpat. Nulla id aliquam neque, at dignissim quam. Praesent et lacus accumsan, consequat nisl a, mattis sapien.
              </p>
              <p>
                Nam sodales ullamcorper aliquet. Phasellus ut pretium libero, vitae imperdiet purus. Sed sed tincidunt velit. Aliquam vitae ipsum molestie, vehicula nisi quis, finibus leo.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer feugiat urna id leo euismod rhoncus. Aliquam erat volutpat. Nulla id aliquam neque, at dignissim quam. Praesent et lacus accumsan, consequat nisl a, mattis sapien.
              </p>
              
              <div className="pt-8">
                <button className="text-[#4CAF50] font-bold text-xs tracking-widest uppercase flex items-center gap-4 group">
                  MORE ABOUT US
                  <span className="h-[1px] w-12 bg-[#4CAF50] transition-all group-hover:w-20"></span>
                </button>
              </div>
            </div>
        </section>

        <footer className="border-t border-gray-100 pt-16">
          <div className="max-w-[1440px] mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-10 pb-16">
            <div>
              <img src={logo} alt="Karawan" className="h-8 mb-6" />
            </div>

            <div>
              <h4 className="font-bold text-[#4b5563] mb-6">Market</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="cursor-pointer hover:text-green-500 transition-colors">About Us</li>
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
              <h2 className="text-4xl font-serif text-[#4b5563] mb-10">Bazar Market</h2>
              <div className="space-y-4 text-right">
                <p className="text-xs font-bold text-gray-500 uppercase">Mobile Apps</p>
                <div className="flex gap-3 justify-end">
                  <img src={googlePlay} alt="Google Play" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" />
                  <img src={appStore} alt="App Store" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#4CAF50] py-4 text-center">
            <p className="text-[10px] text-white font-medium uppercase tracking-widest">
              © 2025 All rights reserved | created by zeta.it.lab
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};