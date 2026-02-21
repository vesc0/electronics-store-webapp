"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { cart } = useCart();
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const getLinkClass = (path: string): string =>
    pathname === path
      ? 'border-b-2 border-gray-800 dark:border-gray-200'
      : 'text-gray-900 dark:text-gray-100 hover:text-gray-600 dark:hover:text-gray-300';

  return (
    <nav className="bg-gray-200/90 dark:bg-gray-900/90 backdrop-blur-lg px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center fixed top-0 w-full z-50 shadow-sm">
      {/* Small screens: Hamburger, Store name (centered), Cart */}
      <div className="flex items-center justify-between w-full md:hidden">
        <button
          onClick={toggleMobileMenu}
          className="text-gray-900 dark:text-gray-100 text-2xl p-1 rounded-md hover:bg-gray-300/50 dark:hover:bg-gray-700/50 transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <div className="text-gray-900 dark:text-gray-100 text-lg sm:text-xl font-bold text-center">
          <Link href="/" passHref>
            ELECTRONICS STORE
          </Link>
        </div>
        <div className="relative text-gray-900 dark:text-gray-100 flex items-center">
          <Link href="/cart" passHref>
            <div className="relative flex items-center cursor-pointer p-1">
              <FaShoppingCart className="text-xl sm:text-2xl" />
              {cartItemCount > 0 && (
                <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                </div>
              )}
            </div>
          </Link>
        </div>
      </div>

      {/* Large screens: Store name, Home and Products, Cart */}
      <div className="hidden md:flex items-center justify-between w-full">
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="text-gray-900 dark:text-gray-100 text-xl font-bold">
            <Link href="/">
              ELECTRONICS STORE
            </Link>
          </div>
          <Link href="/" className={`${getLinkClass('/')} transition-colors duration-200`}>
            <div className="text-gray-900 dark:text-gray-100 text-lg lg:text-xl cursor-pointer">Home</div>
          </Link>
          <Link href="/products" className={`${getLinkClass('/products')} transition-colors duration-200`}>
            <div className="text-gray-900 dark:text-gray-100 text-lg lg:text-xl cursor-pointer">Products</div>
          </Link>
        </div>
        <div className="relative text-gray-900 dark:text-gray-100 flex items-center mr-2 lg:mr-4">
          <Link href="/cart" passHref>
            <div className="relative flex items-center cursor-pointer p-1 rounded-md hover:bg-gray-300/50 dark:hover:bg-gray-700/50 transition-colors">
              <FaShoppingCart className="text-2xl" />
              {cartItemCount > 0 && (
                <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                </div>
              )}
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile menu (expanded) with smooth transition */}
      <div
        className={`absolute top-full left-0 w-full bg-gray-200/95 dark:bg-gray-900/95 backdrop-blur-lg flex flex-col items-center py-6 space-y-5 md:hidden shadow-lg transition-all duration-300 ease-in-out ${isMobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
      >
        <Link href="/" className={getLinkClass('/')} onClick={() => setIsMobileMenuOpen(false)}>
          <div className="text-gray-900 dark:text-gray-100 text-xl cursor-pointer">Home</div>
        </Link>
        <Link href="/products" className={getLinkClass('/products')} onClick={() => setIsMobileMenuOpen(false)}>
          <div className="text-gray-900 dark:text-gray-100 text-xl cursor-pointer">Products</div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
