const express = require('express');
const productController = require('../controllers/productController');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');
const { validateProduct } = require('../validators/productValidator');

const router = express.Router();

router.get('/', authenticateJWT, productController.getProducts);
router.get('/:id', authenticateJWT, productController.getProductById);
router.post('/', authenticateJWT, authorizeRoles(['admin']), validateProduct, productController.createProduct);
router.put('/:id', authenticateJWT, authorizeRoles(['admin']), validateProduct, productController.updateProduct);
router.delete('/:id', authenticateJWT, authorizeRoles(['admin']), productController.deleteProduct);

module.exports = router;
