const express = require('express');
const ctrl = require('../controllers/productController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// public endpoints
router.get('/', ctrl.getAllProducts);
router.get('/:id', ctrl.getProductById);

// admin only
router.post('/', authMiddleware, adminMiddleware, ctrl.createProduct);
router.put('/:id', authMiddleware, adminMiddleware, ctrl.updateProduct);
router.delete('/:id', authMiddleware, adminMiddleware, ctrl.deleteProduct);

module.exports = router;
