
import React, { useState } from 'react';
import type { Product } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import HomePage from './pages/HomePage';
import MenPage from './pages/MenPage';
import WomenPage from './pages/WomenPage';
import KidsPage from './pages/KidsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

const menProducts: Product[] = [
  { id: 1, name: 'Áo Phông Trắng Basic', price: '199.000đ', imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=764&auto=format&fit=crop' },
  { id: 2, name: 'Áo Len Cổ Tròn Xanh Rêu', price: '499.000đ', imageUrl: 'https://images.unsplash.com/photo-1611312449412-6cefac5dc2d0?q=80&w=687&auto=format&fit=crop' },
  { id: 3, name: 'Áo Sơ Mi Kẻ Caro', price: '399.000đ', imageUrl: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=687&auto=format&fit=crop' },
  { id: 4, name: 'Áo Khoác Da Lộn Nâu', price: '799.000đ', imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=735&auto=format&fit=crop' },
];

const womenProducts: Product[] = [
  { id: 5, name: 'Áo Len Xanh Navy', price: '299.000đ', imageUrl: 'https://images.unsplash.com/photo-1581062323389-aa81fde45722?q=80&w=687&auto=format&fit=crop', isNew: true },
  { id: 6, name: 'Áo Blouse Hồng Pastel', price: '349.000đ', imageUrl: 'https://images.unsplash.com/photo-1598033221639-ADC23970b445?q=80&w=687&auto=format&fit=crop' },
  { id: 7, name: 'Váy Hoa Nhí Vintage', price: '459.000đ', imageUrl: 'https://images.unsplash.com/photo-1595955639913-2868123c588e?q=80&w=687&auto=format&fit=crop' },
  { id: 8, name: 'Áo Khoác Kaki Dáng Dài', price: '849.000đ', imageUrl: 'https://images.unsplash.com/photo-1571551081596-8ac33f3a8b23?q=80&w=687&auto=format&fit=crop' },
];

const kidsProducts: Product[] = [
  { id: 9, name: 'Áo Len Trẻ Em Xám', price: '199.000đ', imageUrl: 'https://images.unsplash.com/photo-1520923642038-b4259bf732f2?q=80&w=687&auto=format&fit=crop' },
  { id: 10, name: 'Áo Sơ Mi Bé Trai', price: '199.000đ', imageUrl: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=80&w=687&auto=format&fit=crop' },
  { id: 11, name: 'Áo Ghi Lê Len', price: '149.000đ', imageUrl: 'https://images.unsplash.com/photo-1619691712210-91c6e1293375?q=80&w=687&auto=format&fit=crop' },
  { id: 12, name: 'Áo Nỉ In Hình Dễ Thương', price: '249.000đ', imageUrl: 'https://images.unsplash.com/photo-1600274153038-f9491a756128?q=80&w=687&auto=format&fit=crop' },
];

export type Page = 'home' | 'men' | 'women' | 'kids' | 'login' | 'register';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'men':
        return <MenPage products={menProducts} />;
      case 'women':
        return <WomenPage products={womenProducts} />;
      case 'kids':
        return <KidsPage products={kidsProducts} />;
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />;
      case 'register':
        return <RegisterPage onNavigate={setCurrentPage} />;
      case 'home':
      default:
        return <HomePage menProducts={menProducts} womenProducts={womenProducts} kidsProducts={kidsProducts} />;
    }
  };

  return (
    <div className="bg-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <CartModal />
      <main>
        {renderPage()}
      </main>
      <Footer />
       <div className="fixed bottom-5 right-5 z-30">
            <button className="bg-red-600 text-white rounded-full p-4 shadow-lg hover:bg-red-700 transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                 </svg>
            </button>
       </div>
    </div>
  );
};

export default App;
