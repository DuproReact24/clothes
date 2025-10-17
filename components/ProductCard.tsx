import React from 'react';
import type { Product } from '../types';
import HeartIcon from './icons/HeartIcon';
import { useCartStore } from '../store/cartStore';
import PlusIcon from './icons/PlusIcon';
import MinusIcon from './icons/MinusIcon';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useCartStore();
  const cartItem = cart.find(item => item.id === product.id);
  const quantityInCart = cartItem?.quantity ?? 0;

  return (
    <div className="group relative bg-gray-100 overflow-hidden flex flex-col justify-between border border-gray-200 rounded-lg">
      <div>
        <div className="relative pt-[125%]"> {/* 4:5 aspect ratio */}
          <img src={product.imageUrl} alt={product.name} className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        </div>
        {product.isNew && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            NEW
          </div>
        )}
        <button className="absolute top-2 right-2 bg-white rounded-full p-1.5 text-gray-500 hover:text-red-500 transition-colors shadow-md" aria-label="Add to wishlist">
          <HeartIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="p-4 text-center">
        <h3 className="text-sm text-gray-700 mb-1 truncate" title={product.name}>{product.name}</h3>
        <p className="text-sm font-semibold text-gray-900 mb-3">{product.price}</p>
        
        <div className="h-10 flex items-center justify-center">
          {quantityInCart === 0 ? (
            <button 
              onClick={() => addToCart(product)}
              className="w-full bg-gray-800 text-white text-sm py-2 px-4 rounded-md hover:bg-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
            >
              Thêm vào giỏ
            </button>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <button 
                  onClick={() => decreaseQuantity(product.id)}
                  className="p-2 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                  aria-label={`Decrease quantity of ${product.name}`}
              >
                  <MinusIcon className="h-4 w-4" />
              </button>
              <span className="text-lg font-semibold w-8 text-center" aria-live="polite">{quantityInCart}</span>
              <button
                  onClick={() => increaseQuantity(product.id)}
                  className="p-2 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                  aria-label={`Increase quantity of ${product.name}`}
              >
                  <PlusIcon className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;