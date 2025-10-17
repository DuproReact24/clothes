import React from 'react';
import ProductGrid from '../components/ProductGrid';
import type { Product } from '../types';

interface WomenPageProps {
  products: Product[];
}

const WomenPage: React.FC<WomenPageProps> = ({ products }) => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Sản Phẩm Nữ</h1>
      <ProductGrid title="" products={products} />
    </div>
  );
};

export default WomenPage;
