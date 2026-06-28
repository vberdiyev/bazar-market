import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/navigation';
import { CartContext } from '../components/CartContext';
import waterImg from '../assets/water.png'; 

export const CartPage = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useContext(CartContext);

  const deliveryFee = 10.00;
  const subtotal = getCartTotal();
  const total = subtotal + (cart.length > 0 ? deliveryFee : 0);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      <main className="grow max-w-[1440px] mx-auto w-full px-4 md:px-10 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-6">
          <span>← My Cart</span>
        </button>

        <div className="flex flex-col lg:row gap-8">
          <div className="grow space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="grid grid-cols-12 items-center p-6 border rounded-[32px]">
                <div className="col-span-6 flex items-center gap-4">
                  <img src={item.image || waterImg} className="w-20 h-20 object-cover rounded-lg" alt={item.title} />
                  <h3 className="font-bold">{item.title}</h3>
                </div>
                <div className="col-span-2 flex justify-center">
                  <div className="flex items-center bg-gray-100 rounded-full p-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 bg-white rounded-full">-</button>
                    <span className="px-4">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 bg-green-500 text-white rounded-full">+</button>
                  </div>
                </div>
                <div className="col-span-2 text-center font-bold">TMT {item.price}</div>
                <div className="col-span-2 text-right">
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500">🗑</button>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full lg:w-[350px]">
            <div className="border rounded-[32px] p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-6">My Cart:</h2>
              <div className="flex justify-between mb-2 text-gray-500">
                <span>Price:</span><span>{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4 text-gray-500">
                <span>Delivery:</span><span>{deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-4">
                <span>Total:</span><span>{total.toFixed(2)}</span>
              </div>
              <button className="w-full mt-6 py-4 bg-green-500 text-white rounded-2xl font-bold">
                Place Order
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};