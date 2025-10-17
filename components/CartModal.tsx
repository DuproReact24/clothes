import React from 'react';
import { useCartStore } from '../store/cartStore';
import XIcon from './icons/XIcon';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';
import TrashIcon from './icons/TrashIcon';

const CartModal: React.FC = () => {
  const { isCartOpen, closeCart, cart, increaseQuantity, decreaseQuantity, removeFromCart } = useCartStore();

  const parsePrice = (priceString: string): number => {
    return Number(priceString.replace(/[^\d]/g, ''));
  };
  

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };
  
  const subtotal = cart.reduce((total, item) => {
    return total + parsePrice(item.price) * item.quantity;
  }, 0);

  return (
    <div 
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
      role="dialog" 
      aria-modal="true" 
      onClick={closeCart}
    >
      <div 
        className={`w-full max-w-md h-full bg-white shadow-xl flex flex-col absolute right-0 transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Giỏ Hàng</h2>
          <button onClick={closeCart} className="text-gray-500 hover:text-gray-800" aria-label="Close cart">
            <XIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Cart Items */}
        {cart.length > 0 ? (
          <div className="flex-1 overflow-y-auto p-4">
            <ul className="divide-y divide-gray-200">
              {cart.map((item) => (
                <li key={item.id} className="py-4 flex">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover object-center" />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3>{item.name}</h3>
                        <p className="ml-4 whitespace-nowrap">{formatCurrency(parsePrice(item.price) * item.quantity)}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">Giá: {item.price}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center border border-gray-300 rounded">
                        <button onClick={() => decreaseQuantity(item.id)} className="px-2 py-1 text-gray-600 hover:bg-gray-100" aria-label={`Decrease quantity of ${item.name}`}>
                          <MinusIcon className="h-4 w-4" />
                        </button>
                        <p className="px-3" aria-live="polite">{item.quantity}</p>
                        <button onClick={() => increaseQuantity(item.id)} className="px-2 py-1 text-gray-600 hover:bg-gray-100" aria-label={`Increase quantity of ${item.name}`}>
                          <PlusIcon className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex">
                        <button onClick={() => removeFromCart(item.id)} type="button" className="font-medium text-red-600 hover:text-red-500 flex items-center gap-1">
                           <TrashIcon className="h-4 w-4"/> Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-500">Giỏ hàng của bạn đang trống.</p>
          </div>
        )}

        {/* Footer */}
        {cart.length > 0 && (
            <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                    <p>Tổng cộng</p>
                    <p>{formatCurrency(subtotal)}</p>
                </div>
                <p className="mt-0.5 text-sm text-gray-500">Phí vận chuyển sẽ được tính khi thanh toán.</p>
                <div className="mt-6">
                    <a
                        href="#"
                        className="flex items-center justify-center rounded-md border border-transparent bg-gray-800 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-gray-900"
                    >
                        Thanh toán
                    </a>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
