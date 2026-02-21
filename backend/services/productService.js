const Product = require('../models/ProductModel');
const crypto = require('crypto');

const ALLOWED_PRODUCT_FIELDS = ['name', 'category', 'price', 'imageUrl'];

// Get products with optional pagination, filtering, sorting, and search.
const getProducts = async ({ page, limit, category, search, sort } = {}) => {
  const filter = {};

  if (category) {
    filter.category = category;
  }

  if (search) {
    filter.name = { $regex: search, $options: 'i' };
  }

  // Default sort: price ascending
  let sortOption = { price: 1 };
  if (sort === 'price-desc') {
    sortOption = { price: -1 };
  } else if (sort === 'price-asc') {
    sortOption = { price: 1 };
  } else if (sort === 'name-asc') {
    sortOption = { name: 1 };
  } else if (sort === 'name-desc') {
    sortOption = { name: -1 };
  }

  // If no pagination params, return all (for backwards compatibility)
  if (!page && !limit) {
    const products = await Product.find(filter).sort(sortOption).lean();
    return { products, total: products.length, page: 1, totalPages: 1 };
  }

  const pageNum = Math.max(parseInt(page) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit) || 12, 1), 100);
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sortOption).skip(skip).limit(limitNum).lean(),
    Product.countDocuments(filter),
  ]);

  return {
    products,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  };
};

// Get a single product by ID.
const getProductById = async (id) => {
  const product = await Product.findById(id).lean();
  return product;
};

// Get products by category.
const getProductsByCategory = async (category) => {
  const products = await Product.find({ category }).lean();
  return products;
};

// Get all distinct categories.
const getCategories = async () => {
  const categories = await Product.distinct('category');
  return categories;
};

// Create a new product (with field whitelisting).
const createProduct = async (data) => {
  const filtered = {};
  for (const key of ALLOWED_PRODUCT_FIELDS) {
    if (data[key] !== undefined) {
      filtered[key] = data[key];
    }
  }

  // Validation
  if (!filtered.name || typeof filtered.name !== 'string' || filtered.name.length < 1 || filtered.name.length > 24) {
    throw { status: 400, message: 'Name is required and must be 1-24 characters.' };
  }
  if (!filtered.category || typeof filtered.category !== 'string' || filtered.category.length < 1 || filtered.category.length > 15) {
    throw { status: 400, message: 'Category is required and must be 1-15 characters.' };
  }
  if (filtered.price === undefined || typeof filtered.price !== 'number' || filtered.price < 0 || filtered.price > 9999) {
    throw { status: 400, message: 'Price must be a number between 0 and 9999.' };
  }
  if (!filtered.imageUrl || typeof filtered.imageUrl !== 'string') {
    throw { status: 400, message: 'Image URL is required.' };
  }

  const newProduct = new Product(filtered);
  await newProduct.save();
  return newProduct;
};

// Update an existing product (with field whitelisting).
const updateProduct = async (id, data) => {
  const filtered = {};
  for (const key of ALLOWED_PRODUCT_FIELDS) {
    if (data[key] !== undefined) {
      filtered[key] = data[key];
    }
  }

  if (Object.keys(filtered).length === 0) {
    throw { status: 400, message: 'No valid fields to update.' };
  }

  const updatedProduct = await Product.findByIdAndUpdate(id, filtered, { new: true });
  if (!updatedProduct) {
    throw { status: 404, message: 'Product not found.' };
  }
  return updatedProduct;
};

// Delete a product by ID.
const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw { status: 404, message: 'Product not found.' };
  }
  return product;
};

// Generate a Cloudinary upload signature.
const generateCloudinarySignature = () => {
  const timestamp = Math.round(new Date().getTime() / 1000);
  const paramsToSign = {
    timestamp,
    upload_preset: 'product_images',
  };

  const signature = crypto
    .createHash('sha1')
    .update(
      Object.entries(paramsToSign)
        .sort()
        .map(([key, value]) => `${key}=${value}`)
        .join('&') + process.env.CLOUDINARY_API_SECRET
    )
    .digest('hex');

  return { signature, timestamp, apiKey: process.env.CLOUDINARY_API_KEY };
};

module.exports = {
  getProducts,
  getProductById,
  getProductsByCategory,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
  generateCloudinarySignature,
};
