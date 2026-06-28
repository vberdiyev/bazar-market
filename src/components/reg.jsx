import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/navigation';

export const AuthPage = () => {
  const navigate = useNavigate();
  const [showError, setShowError] = useState(false);
  const [formData, setFormData] = useState({
    phone: '+99361 439252',
    name: 'Aman',
    otp: ['', '', '', '', '', '']
  });

  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;
    const newOtp = [...formData.otp];
    newOtp[index] = value.substring(value.length - 1);
    setFormData({ ...formData, otp: newOtp });

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleAuth = () => {
    const isOtpEmpty = formData.otp.some(digit => digit === '');
    if (isOtpEmpty) {
      setShowError(true);
    } else {
      setShowError(false);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navigation />
      
      <div className="grow flex items-center justify-center p-4">
        <div className="bg-white rounded-4xl p-8 md:p-12 w-full max-w-125 shadow-sm border border-gray-100">
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-800">
            Welcome!
          </h1>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-500 text-sm ml-1">
                <span>Phone Number</span>
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full h-14 px-6 rounded-2xl border border-gray-200 outline-none focus:border-[#4CAF50] transition-colors text-gray-700 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-gray-500 text-sm ml-1">
                <span>Your Name</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full h-14 px-6 rounded-2xl border border-gray-200 outline-none focus:border-[#4CAF50] transition-colors text-gray-700 font-medium"
              />
            </div>

            <div className="space-y-4 pt-2">
              <p className="text-gray-500 text-sm text-center">
                Enter the code sent via SMS!
              </p>
              <div className="flex justify-between gap-2">
                {formData.otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, index)}
                    className="w-full aspect-square max-w-15 text-center text-xl font-bold rounded-xl border border-gray-200 outline-none focus:border-[#4CAF50]"
                  />
                ))}
              </div>
              
              <div className={`h-5 transition-opacity duration-300 ${showError ? 'opacity-100' : 'opacity-0'}`}>
                <p className="text-red-500 text-xs text-center font-medium">
                  Please enter the verification code!
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleAuth}
                className="w-full h-14 bg-[#4CAF50] text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all active:scale-[0.98]"
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full h-14 bg-white text-[#4CAF50] border border-[#4CAF50] rounded-2xl font-bold text-lg hover:bg-green-50 transition-all active:scale-[0.98]"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;