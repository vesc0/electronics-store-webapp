"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaCloudUploadAlt, FaSpinner } from "react-icons/fa";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
}

const Products = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const itemsPerPage = 8;

  useEffect(() => {
    axios
      .get(`${API_URL}/api/products`)
      .then((response) => setProducts(response.data.products || response.data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  const handleProductDelete = (productId: string) => {
    axios
      .delete(`${API_URL}/api/products/${productId}`, { withCredentials: true })
      .then(() => {
        setProducts(products.filter((p) => p._id !== productId));
      })
      .catch((error) => console.error("Error deleting product:", error));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload

    // Input validation
    if (name.length > 24) {
      setError("Name should not exceed 24 characters.");
      return;
    }
    if (category.length > 15) {
      setError("Category should not exceed 15 characters.");
      return;
    }
    if (typeof price !== "number" || price < 0 || price > 9999) {
      setError("Price should be a number between 0 and 9999.");
      return;
    }

    // Create product
    const productData = { name, category, price, imageUrl };

    // Clear any previous error messages
    setError("");

    // If the product is being edited make a PUT, if not make a POST request
    const apiCall = editingProduct
      ? axios.put(
        `${API_URL}/api/products/${editingProduct._id}`,
        productData,
        { withCredentials: true },
      )
      : axios.post(`${API_URL}/api/products`, productData,
        { withCredentials: true });

    // If editing, update product, if not add a new one to the array
    apiCall
      .then((response) => {
        if (editingProduct) {
          setProducts(
            products.map((p) => (p._id === editingProduct._id ? response.data : p))
          );
        } else {
          setProducts([...products, response.data]);
        }
        closePopup();
      })
      .catch((error) => console.error("Error saving product:", error));
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setEditingProduct(null);
    setName("");
    setCategory("");
    setPrice("");
    setImageUrl("");
  };

  const openPopup = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setName(product.name);
      setCategory(product.category);
      setPrice(product.price);
      setImageUrl(product.imageUrl);
    }
    setIsPopupOpen(true);
  };

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleImageUpload = async (file: File) => {
    try {
      setIsUploading(true);
      const response = await axios.get(
        `${API_URL}/api/products/cloudinary-signature`,
        { withCredentials: true },
      );

      const { signature, timestamp, apiKey } = response.data;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "product_images");
      formData.append("timestamp", timestamp);
      formData.append("signature", signature);
      formData.append("api_key", apiKey);

      const uploadResponse = await axios.post(
        "https://api.cloudinary.com/v1_1/di1iro2u2/image/upload",
        formData
      );

      setImageUrl(uploadResponse.data.secure_url);
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to upload image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
        <input
          type="text"
          id="admin-product-search"
          name="admin-product-search"
          autoComplete="off"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for products"
          className="border dark:border-gray-600 rounded-md px-4 py-2 w-full sm:w-1/2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 text-sm sm:text-base"
        />
        <button
          onClick={() => openPopup()}
          className="bg-gray-800 text-white hover:bg-gray-600 transition-colors px-4 py-2 rounded-md text-sm sm:text-base w-full sm:w-auto"
        >
          Add Product
        </button>
      </div>

      {currentProducts.length === 0 ? (
        <p className="text-center">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {currentProducts.map((product) => (
            <div key={product._id} className="border dark:border-gray-700 rounded-lg p-3 sm:p-4 text-center dark:bg-gray-800/50 hover:shadow-md transition-shadow">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-24 sm:h-32 object-contain mb-2"
              />
              <h3 className="font-bold text-sm sm:text-base truncate">{product.name}</h3>
              <p className="text-sm">{product.category}</p>
              <p className="text-sm sm:text-base">${product.price.toFixed(2)}</p>
              <div className="flex justify-center gap-2 mt-2">
                <button
                  onClick={() => openPopup(product)}
                  className="bg-gray-800 text-white hover:bg-gray-600 transition-colors px-2 py-1 rounded text-xs sm:text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleProductDelete(product._id)}
                  className="bg-red-600 text-white hover:bg-red-400 transition-colors px-2 py-1 rounded text-xs sm:text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center items-center mt-4 gap-2">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 sm:px-4 py-2 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 rounded text-sm sm:text-base hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
        >
          Previous
        </button>
        <p className="text-sm sm:text-base">
          Page {currentPage} of {totalPages}
        </p>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 sm:px-4 py-2 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 rounded text-sm sm:text-base hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-11/12 max-w-md">
            <button
              onClick={closePopup}
              className="text-red-500 text-right w-full mb-3"
            >
              Close
            </button>
            <form onSubmit={handleSubmit} className="space-y-4 text-center">
              {error && <div className="text-red-500 text-center">{error}</div>}
              <input
                type="text"
                id="product-name"
                name="product-name"
                autoComplete="off"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={24}
                placeholder="Product name"
                className="block w-full border dark:border-gray-600 rounded-md px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
              <input
                type="text"
                id="product-category"
                name="product-category"
                autoComplete="off"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                maxLength={15}
                placeholder="Product category"
                className="block w-full border dark:border-gray-600 rounded-md px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
              <input
                type="number"
                id="product-price"
                name="product-price"
                autoComplete="off"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                min="0"
                max="9999"
                placeholder="Product price"
                className="block w-full border dark:border-gray-600 rounded-md px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
              <div
                className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${isDragOver
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                    : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                  }`}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragOver(false);
                  const file = e.dataTransfer.files[0];
                  if (file && file.type.startsWith("image/")) handleImageUpload(file);
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  id="product-image"
                  name="product-image"
                  accept="image/*"
                  onChange={(e) => e.target.files && handleImageUpload(e.target.files[0])}
                  className="hidden"
                />
                {isUploading ? (
                  <div className="flex flex-col items-center gap-2">
                    <FaSpinner className="text-3xl text-gray-400 animate-spin" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">Uploading...</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <FaCloudUploadAlt className="text-3xl text-gray-400 dark:text-gray-500" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">PNG, JPG, WEBP up to 10MB</p>
                  </div>
                )}
              </div>

              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="Uploaded"
                  className="w-full h-32 object-contain my-2"
                />
              )}
              <button
                type="submit"
                className="bg-gray-800 text-white hover:bg-gray-500 transition-colors px-4 py-2 rounded-md w-1/2"
              >
                {editingProduct ? "Update Product" : "Add Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;