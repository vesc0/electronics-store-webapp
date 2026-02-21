"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import { FaSearch } from "react-icons/fa";
import Footer from "../components/Footer";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const PRODUCTS_PER_PAGE = 12;

interface Product {
    _id: string;
    name: string;
    category: string;
    price: number;
    imageUrl: string;
}

const ProductsPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [sortOrder, setSortOrder] = useState<string>("price-asc");
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [totalProducts, setTotalProducts] = useState<number>(0);

    // Debounce search
    const [debouncedSearch, setDebouncedSearch] = useState<string>("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery);
            setCurrentPage(1); // Reset to page 1 on new search
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Fetch categories once
    useEffect(() => {
        axios
            .get<string[]>(`${API_URL}/api/products/categories`)
            .then((response) => setCategories(response.data))
            .catch((error) => console.error("Error fetching categories:", error));
    }, []);

    // Fetch products with server-side pagination, filtering, sorting
    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            const params: Record<string, string | number> = {
                page: currentPage,
                limit: PRODUCTS_PER_PAGE,
                sort: sortOrder,
            };

            if (selectedCategory) {
                params.category = selectedCategory;
            }
            if (debouncedSearch) {
                params.search = debouncedSearch;
            }

            const response = await axios.get(`${API_URL}/api/products`, { params });
            const data = response.data;

            setProducts(data.products);
            setTotalPages(data.totalPages);
            setTotalProducts(data.total);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
        }
    }, [currentPage, selectedCategory, sortOrder, debouncedSearch]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, sortOrder]);

    return (

        <div>
            <Navbar />

            <div className="mb-2 mt-14 sm:mt-16 p-4 flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:gap-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                <div className="flex-1">
                    <div className="relative">
                        <input
                            type="text"
                            id="product-search"
                            name="product-search"
                            autoComplete="off"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for products..."
                            className="block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-gray-700 focus:border-gray-700 text-base sm:text-lg pl-10 pr-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                        />
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 dark:text-gray-400">
                            <FaSearch className="w-4 h-4 sm:w-5 sm:h-5" />
                        </span>
                    </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                    <select
                        id="category-filter"
                        name="category"
                        autoComplete="off"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="flex-1 md:flex-none md:w-44 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 text-sm sm:text-base p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    >
                        <option value="">All Categories</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>

                    <select
                        id="sort-order"
                        name="sort"
                        autoComplete="off"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="flex-1 md:flex-none md:w-48 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-gray-500 focus:border-gray-500 text-sm sm:text-base p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    >
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-10">
                    {Array(8)
                        .fill(0)
                        .map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse p-3 sm:p-4 border rounded-md shadow-sm bg-gray-200 dark:bg-gray-800"
                            >
                                <div className="h-28 sm:h-40 bg-gray-300 dark:bg-gray-700 rounded-md mb-3 sm:mb-4"></div>
                                <div className="h-5 sm:h-6 bg-gray-300 dark:bg-gray-700 rounded-md mb-2"></div>
                                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded-md mb-2"></div>
                                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded-md w-1/2"></div>
                            </div>
                        ))}
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-4">
                        {products.map((product) => (
                            <ProductCard
                                key={product._id}
                                _id={product._id}
                                name={product.name}
                                category={product.category}
                                price={product.price}
                                imageUrl={product.imageUrl}
                            />
                        ))}
                    </div>

                    {products.length === 0 && (
                        <p className="text-center text-gray-500 mb-10">No products found.</p>
                    )}

                    {totalPages > 1 && (
                        <div className="flex flex-wrap justify-center items-center gap-2 mb-10 px-4">
                            <button
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-gray-200 dark:bg-gray-700 dark:text-gray-100 rounded disabled:opacity-50 transition-colors hover:bg-gray-300 dark:hover:bg-gray-600"
                            >
                                Previous
                            </button>
                            {Array.from({ length: totalPages }, (_, index) => (
                                <button
                                    key={index}
                                    className={`px-3 py-1 rounded text-sm sm:text-base transition-colors ${currentPage === index + 1
                                        ? "bg-gray-800 text-white"
                                        : "bg-gray-200 dark:bg-gray-700 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600"
                                        }`}
                                    onClick={() => setCurrentPage(index + 1)}
                                >
                                    {index + 1}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-gray-200 dark:bg-gray-700 dark:text-gray-100 rounded disabled:opacity-50 transition-colors hover:bg-gray-300 dark:hover:bg-gray-600"
                            >
                                Next
                            </button>
                            <span className="text-sm text-gray-500 ml-2">
                                {totalProducts} product{totalProducts !== 1 ? 's' : ''}
                            </span>
                        </div>
                    )}
                </>
            )}
            <Footer />
        </div>
    );

};

export default ProductsPage;