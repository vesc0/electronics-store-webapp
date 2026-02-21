"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaSpinner } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
}

interface ProductCardProps extends Product {
  hideImage?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  _id,
  name,
  category,
  price,
  imageUrl,
  hideImage = false,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({ _id, name, price, quantity: 1, image: imageUrl });
    setIsAdding(false);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  const navigateToDetails = () => {
    router.push(`/product-details?id=${_id}`);
  };

  return (
    <div className="flex flex-col items-center p-3 sm:p-4 border dark:border-gray-700 rounded-lg shadow-md hover:shadow-lg hover:border-gray-400 dark:hover:border-gray-500 dark:bg-gray-800/50 transition-all duration-200 h-full">
      {!hideImage && (
        <img
          src={imageUrl}
          alt={name}
          className="w-24 h-24 sm:w-32 sm:h-32 object-contain mb-2 cursor-pointer hover:scale-105 transition-transform duration-200"
          onClick={navigateToDetails}
        />
      )}
      <h2
        className="text-base sm:text-lg font-bold mb-1 truncate text-center cursor-pointer w-full hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        onClick={navigateToDetails}
      >
        {name}
      </h2>
      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-1 text-center">{category}</p>
      <p className="text-sm sm:text-base text-black-600 font-bold mb-2 sm:mb-3 text-center">${price}</p>
      <button
        onClick={handleAddToCart}
        disabled={isAdding || isAdded}
        className={`bg-gray-800 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg flex items-center justify-center hover:bg-gray-600 transition-all duration-200 text-sm sm:text-base mt-auto ${(isAdding || isAdded) && 'opacity-50 cursor-not-allowed'
          }`}
      >
        {isAdding ? (
          <FaSpinner className="animate-spin" />
        ) : isAdded ? (
          'Added!'
        ) : (
          'Add to Cart'
        )}
      </button>
    </div>
  );
};

export default ProductCard;