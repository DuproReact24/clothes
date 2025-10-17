import React from 'react';
import ProductGrid from '../components/ProductGrid';
import type { Product } from '../types';

interface MenPageProps {
  products: Product[];
}

const MenPage: React.FC<MenPageProps> = ({ products }) => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Sản Phẩm Nam</h1>
      <ProductGrid title="" products={products} />
    </div>
  );
};

export default MenPage;
