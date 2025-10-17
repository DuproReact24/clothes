import React from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import type { Product } from '../types';

interface HomePageProps {
    menProducts: Product[];
    womenProducts: Product[];
    kidsProducts: Product[];
}

const HomePage: React.FC<HomePageProps> = ({ menProducts, womenProducts, kidsProducts }) => {
    return (
        <>
            <Hero />
            <div className="container mx-auto px-4 py-12">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">Danh Mục Sản Phẩm</h1>
                    <button className="bg-red-600 text-white px-3 py-2 rounded-md text-sm hidden md:block">
                        Bộ lọc
                    </button>
                </div>

                <ProductGrid title="Đồ Nam" products={menProducts} />
                <ProductGrid title="Đồ Nữ" products={womenProducts} />
                <ProductGrid title="Đồ Trẻ Em" products={kidsProducts} />

                <div className="text-center mt-12 mb-8">
                    <button className="border-2 border-gray-800 text-gray-800 font-semibold py-3 px-16 hover:bg-gray-800 hover:text-white transition-colors">
                        Xem Thêm
                    </button>
                </div>
            </div>
        </>
    );
};

export default HomePage;
