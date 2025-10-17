
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-cover bg-center h-64 md:h-96" style={{ backgroundImage: "url('https://picsum.photos/1200/400?random=1')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center">
        <div className="container mx-auto px-4">
          <div className="bg-red-700 text-white p-8 max-w-sm">
            <h2 className="text-xl font-light tracking-widest">Năm mới</h2>
            <h1 className="text-4xl font-bold leading-tight">Khoác <br/>niềm vui mới</h1>
            <button className="mt-6 bg-gray-800 text-white py-2 px-6 hover:bg-gray-900 transition-colors">
              MUA NGAY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
