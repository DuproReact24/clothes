import React from 'react';
import SearchIcon from './icons/SearchIcon';
import UserIcon from './icons/UserIcon';
import BagIcon from './icons/BagIcon';
import CartIcon from './icons/CartIcon';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { Page } from '../App';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const cartItems = useCartStore((state) => state.cart);
  const openCart = useCartStore((state) => state.openCart);
  const { isAuthenticated, user, logout } = useAuthStore();
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const navLinkClasses = (page: string) => 
    `cursor-pointer hover:text-gray-900 ${currentPage === page ? 'text-gray-900 font-semibold border-b-2 border-gray-800' : 'text-gray-600'}`;
  
  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
             <button onClick={() => onNavigate('home')} className="bg-gray-800 text-white font-bold p-2 text-center w-24">
              YGC FASHION
            </button>
            <button onClick={() => onNavigate('home')} className="hidden md:block text-gray-400 text-sm hover:text-gray-800">Trang Chủ</button>
          </div>
          
          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => onNavigate('home')} className={navLinkClasses('home')}>Home</button>
            <button onClick={() => onNavigate('men')} className={navLinkClasses('men')}>Đồ Nam</button>
            <button onClick={() => onNavigate('women')} className={navLinkClasses('women')}>Đồ Nữ</button>
            <button onClick={() => onNavigate('kids')} className={navLinkClasses('kids')}>Đồ Trẻ Em</button>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="relative w-48 hidden md:block">
              <input 
                type="text" 
                placeholder="Tìm kiếm gì đó..." 
                className="w-full bg-white border border-gray-300 rounded-md py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <div className="flex items-center space-x-4 text-gray-600">
              {isAuthenticated && user ? (
                  <div className="flex items-center space-x-3">
                    <span className="text-sm hidden md:inline">Chào, {user.name}!</span>
                    <button onClick={handleLogout} className="text-sm font-semibold text-red-600 hover:text-red-800">Đăng xuất</button>
                  </div>
                ) : (
                  <button onClick={() => onNavigate('login')} className="hover:text-gray-900" aria-label="Login">
                    <UserIcon className="h-6 w-6" />
                  </button>
              )}
              <button className="hover:text-gray-900" aria-label="Wishlist"><BagIcon className="h-6 w-6" /></button>
              <button onClick={openCart} className="relative hover:text-gray-900" aria-label={`Shopping cart with ${cartItemCount} items`}>
                <CartIcon className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;