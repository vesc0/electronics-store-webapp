const express = require('express');
const router = express.Router();
const authAdmin = require('../middlewares/authAdminMiddleware');
const productService = require('../services/productService');

// Protected route with authAdmin — Cloudinary signature
router.get('/cloudinary-signature', authAdmin, (req, res, next) => {
  try {
    const result = productService.generateCloudinarySignature();
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Public routes

// GET /api/products — supports pagination, filtering, sorting, search
// Query params: page, limit, category, search, sort (price-asc, price-desc, name-asc, name-desc)
router.get('/', async (req, res, next) => {
  try {
    const { page, limit, category, search, sort } = req.query;
    const result = await productService.getProducts({ page, limit, category, search, sort });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// GET /api/products/categories — get all distinct categories
router.get('/categories', async (req, res, next) => {
  try {
    const categories = await productService.getCategories();
    res.json(categories);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
});

router.get('/category/:category', async (req, res, next) => {
  try {
    const products = await productService.getProductsByCategory(req.params.category);
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// Protected routes with authAdmin
router.post('/', authAdmin, async (req, res, next) => {
  try {
    const newProduct = await productService.createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authAdmin, async (req, res, next) => {
  try {
    const updatedProduct = await productService.updateProduct(req.params.id, req.body);
    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authAdmin, async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
